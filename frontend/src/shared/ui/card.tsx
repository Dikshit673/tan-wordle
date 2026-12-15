import { cn } from 'cn';
import type { HTMLAttributes } from 'react';

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'border-border bg-card text-card-foreground rounded-2xl border shadow-sm',
        className
      )}
      {...props}
    />
  );
}
