import type { LetterResult } from './types';

export function evaluateGuess(guess: string, answer: string): LetterResult[] {
  const result: LetterResult[] = [];
  const answerLetters = answer.toUpperCase().split('');
  const guessLetters = guess.toUpperCase().split('');
  const matched = new Array(answerLetters.length).fill(false);

  guessLetters.forEach((letter, index) => {
    if (letter === answerLetters[index]) {
      result[index] = { letter, state: 'correct' };
      matched[index] = true;
    } else {
      result[index] = { letter, state: 'absent' };
    }
  });

  guessLetters.forEach((letter, index) => {
    if (result[index].state === 'correct') return;

    const matchIndex = answerLetters.findIndex(
      (answerLetter, candidateIndex) =>
        answerLetter === letter && !matched[candidateIndex]
    );
    if (matchIndex === -1) return;

    result[index].state = 'present';
    matched[matchIndex] = true;
  });

  return result;
}
