import { createFileRoute } from '@tanstack/react-router';

import { GamePage } from '@/features/game/game-page';

export const Route = createFileRoute('/game')({
  validateSearch: (search: Record<string, unknown>) => {
    const length = Number(search.length);
    return {
      length:
        Number.isInteger(length) && length >= 3 && length <= 8 ? length : 5,
    };
  },
  component: GamePage,
});
