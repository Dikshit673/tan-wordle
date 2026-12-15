export type LetterState = 'correct' | 'present' | 'absent';
export type GameStatus = 'playing' | 'won' | 'lost';

export type LetterResult = {
  letter: string;
  state: LetterState;
};

export type WordChallenge = {
  length: number;
  hint: string;
  word: string;
};
