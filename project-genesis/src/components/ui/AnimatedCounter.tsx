'use client';

import { useCountAnimation } from '@/hooks/useCountAnimation';

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  className?: string;
  suffix?: string;
  prefix?: string;
}

export function AnimatedCounter({
  value,
  duration = 1500,
  className = '',
  suffix = '',
  prefix = '',
}: AnimatedCounterProps) {
  const animated = useCountAnimation(value, duration);

  return (
    <span className={`stat-number ${className}`}>
      {prefix}{animated.toLocaleString()}{suffix}
    </span>
  );
}
