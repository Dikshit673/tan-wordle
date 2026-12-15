export type GameStatistics = {
  gamesPlayed: number;
  wins: number;
  guessDistribution: number[];
};

const STORAGE_KEY = 'wordle-game-statistics';
const EMPTY_STATISTICS: GameStatistics = {
  gamesPlayed: 0,
  wins: 0,
  guessDistribution: [0, 0, 0, 0, 0, 0],
};

export function readStatistics(): GameStatistics {
  const savedStatistics = window.localStorage.getItem(STORAGE_KEY);
  if (!savedStatistics) return EMPTY_STATISTICS;

  const parsed: unknown = JSON.parse(savedStatistics);
  if (!isGameStatistics(parsed)) {
    throw new Error('Saved game statistics are invalid.');
  }
  return parsed;
}

export function recordGameResult(
  status: 'won' | 'lost',
  guessesUsed: number
): void {
  const statistics = readStatistics();
  const nextStatistics = {
    ...statistics,
    gamesPlayed: statistics.gamesPlayed + 1,
    wins: statistics.wins + Number(status === 'won'),
    guessDistribution: [...statistics.guessDistribution],
  };

  if (status === 'won' && guessesUsed >= 1 && guessesUsed <= 6) {
    nextStatistics.guessDistribution[guessesUsed - 1] += 1;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextStatistics));
}

function isGameStatistics(value: unknown): value is GameStatistics {
  if (typeof value !== 'object' || value === null) return false;
  const statistics = value as Record<string, unknown>;

  return (
    Number.isInteger(statistics.gamesPlayed) &&
    Number(statistics.gamesPlayed) >= 0 &&
    Number.isInteger(statistics.wins) &&
    Number(statistics.wins) >= 0 &&
    Array.isArray(statistics.guessDistribution) &&
    statistics.guessDistribution.length === 6 &&
    statistics.guessDistribution.every(
      (count) => Number.isInteger(count) && count >= 0
    )
  );
}
