import { cn } from 'cn';

import type { LetterResult } from '@/features/game/types';

type GameBoardProps = {
  currentGuess: string;
  guesses: LetterResult[][];
  maxAttempts: number;
  wordLength: number;
};

const stateClasses: Record<string, string> = {
  absent: 'border-absent bg-absent text-white',
  correct: 'border-correct bg-correct text-white',
  empty: 'border-border bg-card',
  present: 'border-present bg-present text-white',
};

export function GameBoard({
  currentGuess,
  guesses,
  maxAttempts,
  wordLength,
}: GameBoardProps) {
  return (
    <div
      className='mx-auto flex w-full flex-col gap-1.5'
      role='grid'
      aria-label='Word guess board'
      style={{ maxWidth: `${wordLength * 48 + (wordLength - 1) * 6}px` }}
    >
      {Array.from({ length: maxAttempts }, (_, rowIndex) => {
        const result = guesses[rowIndex] ?? [];
        const activeGuess =
          rowIndex === guesses.length && guesses.length < maxAttempts
            ? currentGuess
            : '';

        return (
          <div
            key={rowIndex}
            className='grid gap-1.5'
            role='row'
            style={{
              gridTemplateColumns: `repeat(${wordLength}, minmax(0, 1fr))`,
            }}
          >
            {Array.from({ length: wordLength }, (_, columnIndex) => {
              const evaluatedLetter = result.at(columnIndex);
              const letter =
                evaluatedLetter?.letter ?? activeGuess[columnIndex] ?? '';
              const state = evaluatedLetter?.state;
              const isFilled = letter.length > 0;

              return (
                <div
                  key={columnIndex}
                  role='gridcell'
                  aria-label={letter || 'empty'}
                  className={cn(
                    'grid aspect-square w-full min-w-0 place-items-center rounded-md border-2 text-base font-black uppercase transition-colors sm:rounded-lg sm:text-lg',
                    stateClasses[state ?? 'empty'],
                    isFilled && !state && 'border-foreground/30'
                  )}
                >
                  {letter}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
