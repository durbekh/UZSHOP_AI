import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-[#F2F0EA] text-foreground border border-border',
        primary: 'bg-primary-soft text-primary border border-[#DED8FF]',
        ai: 'ai-gradient text-white shadow-sm',
        accent: 'bg-[#E6F8F6] text-[#0D8A7C] border border-[#BBECE7]',
        warning: 'bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A]',
        danger: 'bg-[#FEECEC] text-[#C8282D] border border-[#FBCACA]',
        info: 'bg-[#EEF2FF] text-[#3B5BDB] border border-[#D4DCFF]',
        neutral: 'bg-surface text-muted border border-border',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
