import { cn } from 'cn';

import type { LetterState } from '@/features/game/types';

type GameKeyboardProps = {
  keyStates: Record<string, LetterState>;
  onKeyPress: (key: string) => void;
};

const KEY_ROWS = [
  'QWERTYUIOP'.split(''),
  'ASDFGHJKL'.split(''),
  ['ENTER', ...'ZXCVBNM'.split(''), 'BACKSPACE'],
];

const stateClasses: Record<string, string> = {
  absent: 'bg-absent text-white ring-1 ring-border/40',
  correct: 'bg-correct text-white',
  empty: 'bg-key text-foreground ring-1 ring-border hover:brightness-80',
  present: 'bg-present text-white',
};

export function GameKeyboard({ keyStates, onKeyPress }: GameKeyboardProps) {
  return (
    <div
      className="grid w-full max-w-md gap-1.5"
      aria-label="On-screen keyboard"
    >
      {KEY_ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center gap-1">
          {row.map((key) => {
            const state = keyStates[key] ?? 'empty';
            const isWide = key === 'ENTER' || key === 'BACKSPACE';
            const label = key === 'BACKSPACE' ? '⌫' : key;

            return (
              <button
                key={key}
                type="button"
                onClick={() => onKeyPress(key)}
                aria-label={key === 'BACKSPACE' ? 'Backspace' : key}
                className={cn(
                  'focus-visible:ring-ring h-10 flex-1 rounded-md text-xs font-bold uppercase transition-colors focus-visible:ring-2 focus-visible:outline-none sm:h-12 sm:text-sm',
                  isWide && 'max-w-14 px-1.5 sm:max-w-16 sm:px-2',
                  stateClasses[state]
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
