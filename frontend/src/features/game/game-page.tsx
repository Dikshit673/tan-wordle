import { useQuery } from '@tanstack/react-query';
import { useSearch } from '@tanstack/react-router';
import { useEffect, useRef } from 'react';

import { GameBoard } from '@/features/game/components/game-board';
import { GameKeyboard } from '@/features/game/components/game-keyboard';
import { useWordGame } from '@/features/game/hooks/use-word-game';
import { fetchWordChallenge } from '@/features/game/services/game-api';
import { recordGameResult } from '@/features/stats/stats-storage';
import { Card } from '@/shared/ui/card';

export function GamePage() {
  const { length } = useSearch({ from: '/game' });
  const challenge = useQuery({
    queryKey: ['word-challenge', length],
    queryFn: () => fetchWordChallenge(length),
    refetchOnMount: 'always',
    refetchOnWindowFocus: false,
    staleTime: 0,
  });

  if (challenge.isPending) {
    return (
      <Card className="mx-auto max-w-xl p-8 text-center">
        <p className="text-muted-foreground">Preparing your word…</p>
      </Card>
    );
  }

  if (challenge.isError) {
    return (
      <Card className="mx-auto max-w-xl p-8 text-center">
        <h1 className="text-xl font-bold">Could not start a game</h1>
        <p className="text-muted-foreground mt-2">{challenge.error.message}</p>
      </Card>
    );
  }

  return (
    <ActiveGame
      answer={challenge.data.answer}
      hint={challenge.data.hint}
      wordLength={challenge.data.length}
    />
  );
}

function ActiveGame({
  answer,
  hint,
  wordLength,
}: {
  answer: string;
  hint: string;
  wordLength: number;
}) {
  const game = useWordGame(answer, wordLength);
  const { pressKey } = game;
  const resultRecorded = useRef(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (/^[a-z]$/i.test(event.key)) {
        pressKey(event.key.toUpperCase());
      } else if (event.key === 'Enter') {
        pressKey('ENTER');
      } else if (event.key === 'Backspace') {
        pressKey('BACKSPACE');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pressKey]);

  useEffect(() => {
    if (game.status === 'playing' || resultRecorded.current) return;
    recordGameResult(game.status, game.guesses.length);
    resultRecorded.current = true;
  }, [game.guesses.length, game.status]);

  return (
    <section className="mx-auto flex max-w-xl flex-col items-center gap-6">
      <div className="text-center">
        <p className="text-primary text-sm font-semibold tracking-[0.18em] uppercase">
          Word challenge
        </p>
        <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
          Find the hidden word
        </h1>
        <p className="text-muted-foreground mt-2">
          {wordLength} letters · 6 attempts
        </p>
      </div>

      <Card
        className="w-full p-5 sm:p-7"
        style={{
          maxWidth: `min(100%, ${Math.max(288, wordLength * 54 + 34)}px)`,
        }}
      >
        <GameHint hint={hint} />
        <GameBoard
          currentGuess={game.currentGuess}
          guesses={game.guesses}
          maxAttempts={game.maxAttempts}
          wordLength={wordLength}
        />
        <GameStatusMessage game={game} answer={answer} />
      </Card>
      <GameKeyboard keyStates={game.keyStates} onKeyPress={game.pressKey} />
    </section>
  );
}

type GameHintProps = {
  hint: string;
};

function GameHint({ hint }: GameHintProps) {
  return (
    <div className="text-muted-foreground mb-5 text-center text-sm">
      Hint: <span className="text-foreground font-medium">{hint}</span>
    </div>
  );
}

type GameStatusMessageProps = {
  game: ReturnType<typeof useWordGame>;
  answer: string;
};

function GameStatusMessage({ game, answer }: GameStatusMessageProps) {
  return (
    <div className="mt-6 min-h-12 text-center" aria-live="polite">
      {game.status === 'won' && (
        <p className="text-correct font-bold">
          Brilliant! You found it in {game.guesses.length}{' '}
          {game.guesses.length === 1 ? 'guess' : 'guesses'}.
        </p>
      )}
      {game.status === 'lost' && (
        <p className="text-destructive font-bold">
          The word was {answer.toUpperCase()}. Better luck next time!
        </p>
      )}
      {game.status === 'playing' && (
        <p className="text-muted-foreground text-sm">
          Type a guess or use the on-screen keyboard.
        </p>
      )}
    </div>
  );
}
