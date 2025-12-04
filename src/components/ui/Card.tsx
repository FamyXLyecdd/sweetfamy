'use client';

import { ReactNode, CSSProperties } from 'react';
import { clsx } from 'clsx';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  style?: CSSProperties;
}

export default function Card({ children, className, hover = true, glow = false, style, ...props }: CardProps) {
  return (
    <div
      {...props}
      className={clsx(
        'bg-gradient-to-br from-zzz-gray-800/90 to-zzz-gray-900/90',
        'border border-zzz-accent/20 backdrop-blur-sm',
        'transition-all duration-300',
        hover && 'hover:border-zzz-accent/50 hover:shadow-zzz hover:-translate-y-1',
        glow && 'animate-pulse-glow',
        className
      )}
      style={{
        clipPath: 'polygon(0 0, calc(100% - 15px) 0, 100% 15px, 100% 100%, 15px 100%, 0 calc(100% - 15px))',
        ...style
      }}
    >
      {children}
    </div>
  );
}
