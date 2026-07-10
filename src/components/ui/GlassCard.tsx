'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  animate?: boolean;
  delay?: number;
}

export function GlassCard({
  children,
  className = '',
  glowColor,
  animate = true,
  delay = 0,
}: GlassCardProps) {
  const content = (
    <div
      className={`glass-card relative overflow-hidden ${className}`}
      style={glowColor ? {
        boxShadow: `0 0 30px ${glowColor}, inset 0 0 30px ${glowColor}`,
      } : undefined}
    >
      {children}
    </div>
  );

  if (!animate) return content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {content}
    </motion.div>
  );
}
