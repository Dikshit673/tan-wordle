import { useTheme } from '@/shared/hooks/use-theme';
import { Button } from '@/shared/ui/button';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  return (
    <Button
      type='button'
      variant='outline'
      className='size-10 px-0'
      aria-label={`Switch to ${nextTheme} theme`}
      onClick={toggleTheme}
    >
      {theme === 'dark' ? '☀' : '☾'}
    </Button>
  );
}
