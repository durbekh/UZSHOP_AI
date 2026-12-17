import React from 'react';
import { cn } from '@/lib/utils';

export function IkatPattern({
  className,
  variant = 'brand',
}: {
  className?: string;
  variant?: 'brand' | 'subtle';
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden',
        variant === 'brand' ? 'bg-ikat-pattern' : 'bg-ikat-subtle',
        className
      )}
    />
  );
}
