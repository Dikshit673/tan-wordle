import { useState } from 'react';

import { readStatistics } from '@/features/stats/stats-storage';
import { Card } from '@/shared/ui/card';

export function StatsPage() {
  const [statistics] = useState(readStatistics);
  const winRate = statistics.gamesPlayed
    ? Math.round((statistics.wins / statistics.gamesPlayed) * 100)
    : 0;

  return (
    <section className='mx-auto max-w-3xl'>
      <p className='text-primary font-semibold tracking-[0.18em] uppercase'>
        Your progress
      </p>
      <h1 className='mt-2 text-4xl font-black tracking-tight'>Statistics</h1>
      <div className='mt-8 grid grid-cols-3 gap-3 sm:gap-5'>
        <StatisticCard label='Games played' value={statistics.gamesPlayed} />
        <StatisticCard label='Win rate' value={`${winRate}%`} />
        <StatisticCard label='Wins' value={statistics.wins} />
      </div>
      <Card className='mt-6 p-6'>
        <h2 className='text-lg font-bold'>Guess distribution</h2>
        <div className='mt-5 grid gap-2'>
          {statistics.guessDistribution.map((count, index) => {
            const max = Math.max(...statistics.guessDistribution, 1);
            const width = count ? Math.max((count / max) * 100, 8) : 0;

            return (
              <div key={index} className='flex items-center gap-3 text-sm'>
                <span className='w-4 font-semibold'>{index + 1}</span>
                <div
                  className='bg-primary text-primary-foreground rounded px-2 py-1 text-right font-bold'
                  style={{ width: `${width}%`, minWidth: count ? '2rem' : 0 }}
                >
                  {count}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </section>
  );
}

function StatisticCard({
  label,
  value,
}: {
  label: string;
  value: number | string;
}) {
  return (
    <Card className='px-3 py-5 text-center sm:px-6'>
      <p className='text-2xl font-black sm:text-3xl'>{value}</p>
      <p className='text-muted-foreground mt-1 text-xs sm:text-sm'>{label}</p>
    </Card>
  );
}
