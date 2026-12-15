import { Outlet } from '@tanstack/react-router';

import SiteFooter from '@/shared/components/SiteFooter';
import SiteNavigation from '@/shared/components/SiteNavigation';
import { ThemeProvider } from '@/shared/providers/theme-provider';

export function RootLayout() {
  return (
    <ThemeProvider>
      <div className='bg-background text-foreground min-h-screen transition-colors'>
        <SiteNavigation />
        <main className='mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12'>
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </ThemeProvider>
  );
}
