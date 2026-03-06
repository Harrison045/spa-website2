import { ButtonHTMLAttributes, forwardRef } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-none transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-spa-green disabled:pointer-events-none disabled:opacity-50 uppercase tracking-widest text-xs',
          {
            'bg-spa-green text-white hover:bg-spa-green-light': variant === 'primary',
            'bg-spa-sand text-spa-text hover:bg-spa-beige': variant === 'secondary',
            'border border-spa-text bg-transparent hover:bg-spa-text hover:text-white': variant === 'outline',
            'hover:bg-spa-sand/50': variant === 'ghost',
            'h-9 px-4 py-2': size === 'sm',
            'h-11 px-8 py-2': size === 'md',
            'h-14 px-10 py-3': size === 'lg',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
