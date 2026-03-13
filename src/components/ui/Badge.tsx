import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors duration-200',
  {
    variants: {
      variant: {
        default: 'text-gray-300 bg-white/[0.05] border-white/[0.10]',
        cyan: 'text-cyan-300 bg-cyan-500/10 border-cyan-400/25 hover:bg-cyan-500/20',
        blue: 'text-blue-300 bg-blue-500/10 border-blue-400/25 hover:bg-blue-500/20',
        purple: 'text-purple-300 bg-purple-500/10 border-purple-400/25 hover:bg-purple-500/20',
        success: 'text-green-300 bg-green-500/10 border-green-400/30',
        warning: 'text-amber-300 bg-amber-500/10 border-amber-400/30',
        error: 'text-red-300 bg-red-500/10 border-red-400/30',
        yellow: 'text-yellow-300 bg-yellow-500/10 border-yellow-400/20',
        sky: 'text-sky-300 bg-sky-500/10 border-sky-400/20',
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

import React from 'react';

export function Badge({ className, variant, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {children}
    </span>
  );
}
