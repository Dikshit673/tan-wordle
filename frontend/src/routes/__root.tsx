import type { QueryClient } from '@tanstack/react-query';
import { createRootRouteWithContext } from '@tanstack/react-router';

import { RootLayout } from '@/app/root-layout';

type RouterContext = {
  queryClient: QueryClient;
};

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
  notFoundComponent: () => (
    <div className='py-16 text-center'>
      <h1 className='text-3xl font-bold'>Page not found</h1>
      <p className='text-muted-foreground mt-2'>That page does not exist.</p>
    </div>
  ),
});
