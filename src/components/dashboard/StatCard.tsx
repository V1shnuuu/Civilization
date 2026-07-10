'use client';

import { motion } from 'framer-motion';
import { type LucideIcon } from 'lucide-react';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';

interface StatCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  color: string;
  suffix?: string;
  delay?: number;
}

export function StatCard({ label, value, icon: Icon, color, suffix = '', delay = 0 }: StatCardProps) {
  return (
    <motion.div
      className="glass-card px-4 py-3 flex items-center gap-3 min-w-[140px]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{
        borderColor: `${color}33`,
        boxShadow: `0 0 20px ${color}11`,
      }}
    >
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{
          background: `${color}15`,
          border: `1px solid ${color}25`,
        }}
      >
        <Icon className="w-4 h-4" style={{ color }} />
      </div>
      <div>
        <p className="text-[10px] text-white/40 uppercase tracking-wider">{label}</p>
        <p className="text-lg font-bold text-white/90 leading-tight">
          <AnimatedCounter value={value} suffix={suffix} />
        </p>
      </div>
    </motion.div>
  );
}
