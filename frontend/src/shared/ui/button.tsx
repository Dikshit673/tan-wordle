import type { ComponentProps } from 'react';

import { buttonStyles } from '@/shared/ui/button.styles';

type ButtonProps = ComponentProps<'button'> & {
  variant?: 'default' | 'ghost' | 'outline' | 'secondary';
  size?: 'default' | 'lg';
};

export function Button({
  className,
  size = 'default',
  variant = 'default',
  ...props
}: ButtonProps) {
  return (
    <button className={buttonStyles({ className, size, variant })} {...props} />
  );
}
