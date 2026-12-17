import React from 'react';
import { cn } from '@/lib/utils';

export function Logo({
  className,
  size = 'md',
  dark = false,
}: {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  dark?: boolean;
}) {
  const iconSize = size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-10 w-10' : 'h-8 w-8';
  const textSize = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-xl' : 'text-[16px]';

  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <div
        className={cn(
          'relative flex items-center justify-center rounded-[10px] ai-gradient text-white shadow-soft',
          iconSize
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-[58%] w-[58%]"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3L19 10L12 21L5 10L12 3Z" />
          <path d="M5 10H19" />
          <circle cx="12" cy="10" r="1.6" fill="currentColor" stroke="none" />
        </svg>
      </div>
      <span
        className={cn(
          'font-semibold tracking-[-0.025em]',
          textSize,
          dark ? 'text-white' : 'text-foreground'
        )}
      >
        UZSHOP{' '}
        <span className="ai-gradient-text font-semibold">AI</span>
      </span>
    </div>
  );
}
