import React from 'react';
import { cn } from '@/lib/utils';

export interface TabOption {
  value: string;
  label: string;
  count?: number;
}

interface TabsProps {
  value: string;
  onValueChange: (val: string) => void;
  options: TabOption[];
  className?: string;
}

export function Tabs({ value, onValueChange, options, className }: TabsProps) {
  return (
    <div
      role="tablist"
      className={cn(
        'inline-flex flex-wrap items-center gap-1 rounded-[12px] border border-border bg-[#F4F3EE] p-1',
        className
      )}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onValueChange(opt.value)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-[9px] px-3 py-1.5 text-xs font-medium transition-all duration-150',
              active
                ? 'bg-surface text-foreground shadow-soft'
                : 'text-muted hover:text-foreground'
            )}
          >
            <span>{opt.label}</span>
            {typeof opt.count === 'number' && (
              <span
                className={cn(
                  'rounded-full px-1.5 py-0.5 text-[11px] tabular-nums leading-none',
                  active ? 'bg-primary-soft text-primary' : 'bg-[#E6E4DC] text-muted'
                )}
              >
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
