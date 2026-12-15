import { Card } from '@/shared/ui/card';

const COLORS = [
  {
    name: 'Green',
    className: 'bg-correct',
    description: 'The letter is in the word and in the right place.',
  },
  {
    name: 'Amber',
    className: 'bg-present',
    description: 'The letter is in the word, but in a different place.',
  },
  {
    name: 'Gray',
    className: 'bg-absent',
    description: 'The letter does not appear in the word.',
  },
];

export function HowToPlayPage() {
  return (
    <section className='mx-auto max-w-3xl'>
      <p className='text-primary font-semibold tracking-[0.18em] uppercase'>
        Quick guide
      </p>
      <h1 className='mt-2 text-4xl font-black tracking-tight'>How to play</h1>
      <p className='text-muted-foreground mt-3 text-lg'>
        Guess the hidden word in six attempts. Each guess must use the number of
        letters shown for your game.
      </p>
      <div className='mt-8 grid gap-4'>
        {COLORS.map((color) => (
          <Card key={color.name} className='flex items-center gap-4 p-5'>
            <span
              className={`size-10 shrink-0 rounded-lg ${color.className}`}
            />
            <div>
              <h2 className='font-bold'>{color.name}</h2>
              <p className='text-muted-foreground text-sm'>
                {color.description}
              </p>
            </div>
          </Card>
        ))}
      </div>
      <p className='text-muted-foreground mt-6 text-sm'>
        You can type using your keyboard or tap the on-screen keys. Press Enter
        to submit a guess and Backspace to correct it.
      </p>
    </section>
  );
}
