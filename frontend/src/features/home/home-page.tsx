import { Link } from '@tanstack/react-router';

import { buttonStyles } from '@/shared/ui/button.styles';
import { Card } from '@/shared/ui/card';

const WORD_LENGTHS = [3, 4, 5, 6, 7, 8];

export function HomePage() {
  return (
    <div className='mx-auto grid max-w-4xl gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center'>
      <div>
        <p className='text-primary font-semibold tracking-[0.2em] uppercase'>
          The word game
        </p>
        <h1 className='mt-4 text-5xl leading-tight font-black tracking-tight sm:text-6xl'>
          A little word
          <span className='text-primary block'>goes a long way.</span>
        </h1>
        <p className='text-muted-foreground mt-5 max-w-lg text-lg leading-relaxed'>
          Decode the hidden word, one guess at a time. Six tries, useful clues,
          and a new challenge whenever you are ready.
        </p>
        <div className='mt-8 flex flex-wrap gap-3'>
          <Link
            to='/game'
            search={{ length: 5 }}
            className={buttonStyles({ size: 'lg' })}
          >
            Play a 5-letter game
          </Link>
          <Link
            to='/how-to-play'
            className={buttonStyles({ variant: 'outline', size: 'lg' })}
          >
            How to play
          </Link>
        </div>
      </div>

      <Card className='p-6 sm:p-8'>
        <h2 className='text-xl font-bold'>Choose your challenge</h2>
        <p className='text-muted-foreground mt-1 text-sm'>
          Pick a word length to begin.
        </p>
        <div className='mt-5 grid grid-cols-3 gap-3'>
          {WORD_LENGTHS.map((length) => (
            <Link
              key={length}
              to='/game'
              search={{ length }}
              className={buttonStyles({
                variant: 'secondary',
                className: 'h-14 text-lg font-bold',
              })}
            >
              {length}
              <span className='ml-1 text-xs font-normal'>letters</span>
            </Link>
          ))}
        </div>
        <Link
          to='/stats'
          className='text-primary mt-6 inline-flex text-sm font-semibold hover:underline'
        >
          View your statistics →
        </Link>
      </Card>
    </div>
  );
}
