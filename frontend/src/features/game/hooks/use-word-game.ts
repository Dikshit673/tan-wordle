import { useCallback, useState } from 'react';

import { evaluateGuess } from '@/features/game/evaluate-guess';
import type {
  GameStatus,
  LetterResult,
  LetterState,
} from '@/features/game/types';

export function useWordGame(answer: string, wordLength: number) {
  const [guesses, setGuesses] = useState<LetterResult[][]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [status, setStatus] = useState<GameStatus>('playing');
  const [keyStates, setKeyStates] = useState<Record<string, LetterState>>({});
  const maxAttempts = 6;

  const submitGuess = useCallback(() => {
    if (currentGuess.length !== wordLength || status !== 'playing') return;

    const result = evaluateGuess(currentGuess, answer);
    const nextGuesses = [...guesses, result];
    setGuesses(nextGuesses);
    setCurrentGuess('');
    setKeyStates((previous) => {
      const next = { ...previous };
      result.forEach(({ letter, state }) => {
        const previousState = next[letter];
        if (previousState === 'correct') return;
        if (previousState === 'present' && state === 'absent') return;
        next[letter] = state;
      });
      return next;
    });

    if (currentGuess === answer) {
      setStatus('won');
    } else if (nextGuesses.length >= maxAttempts) {
      setStatus('lost');
    }
  }, [answer, currentGuess, guesses, status, wordLength]);

  const pressKey = useCallback(
    (key: string) => {
      if (status !== 'playing') return;

      if (key === 'ENTER') {
        submitGuess();
        return;
      }

      if (key === 'BACKSPACE' || key === '⌫') {
        setCurrentGuess((guess) => guess.slice(0, -1));
        return;
      }

      if (/^[A-Z]$/.test(key) && currentGuess.length < wordLength) {
        setCurrentGuess((guess) => guess + key);
      }
    },
    [currentGuess.length, status, submitGuess, wordLength]
  );

  return {
    currentGuess,
    guesses,
    keyStates,
    maxAttempts,
    pressKey,
    status,
  };
}
