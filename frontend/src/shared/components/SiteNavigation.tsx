import { Link } from '@tanstack/react-router';

import { buttonStyles } from '../ui/button.styles';
import { ThemeToggle } from '../ui/theme-toggle';

function SiteNavigation() {
  return (
    <header className="border-border/70 bg-card/80 border-b backdrop-blur sticky top-0 w-full left-0">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-3 font-black tracking-tight"
        >
          <span className="bg-primary text-primary-foreground grid size-9 place-items-center rounded-xl text-lg">
            W
          </span>
          <span className="text-xl">Wordle</span>
        </Link>
        <div className="flex items-center gap-2">
          <Link
            to="/how-to-play"
            className={buttonStyles({
              variant: 'ghost',
              className: 'hidden sm:inline-flex',
            })}
          >
            How to play
          </Link>
          <Link
            to="/stats"
            className={buttonStyles({
              variant: 'ghost',
              className: 'hidden sm:inline-flex',
            })}
          >
            Statistics
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

export default SiteNavigation;
