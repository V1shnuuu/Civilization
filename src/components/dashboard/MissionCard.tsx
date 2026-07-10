'use client';

import { motion } from 'framer-motion';
import { Target, Zap, Users, Layers, TrendingUp } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import type { Mission } from '@/types';

interface MissionCardProps {
  mission: Mission;
}

const STATUS_COLORS = {
  initializing: 'text-yellow-400',
  evolving: 'text-blue-400',
  thriving: 'text-emerald-400',
  transcending: 'text-purple-400',
};

const STATUS_DOTS = {
  initializing: 'bg-yellow-400',
  evolving: 'bg-blue-400',
  thriving: 'bg-emerald-400',
  transcending: 'bg-purple-400',
};

export function MissionCard({ mission }: MissionCardProps) {
  return (
    <GlassCard className="p-5" delay={0.2}>
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <Target className="w-4 h-4 text-blue-400" />
        <h3 className="text-xs font-semibold tracking-wider uppercase text-white/60">
          Mission
        </h3>
      </div>

      {/* Goal */}
      <p className="text-sm font-medium text-white/80 mb-5 leading-relaxed">
        {mission.goal}
      </p>

      {/* Status */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-white/40">Status</span>
          <div className="flex items-center gap-2">
            <motion.div
              className={`w-1.5 h-1.5 rounded-full ${STATUS_DOTS[mission.status]}`}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className={`text-xs font-semibold capitalize ${STATUS_COLORS[mission.status]}`}>
              {mission.status}
            </span>
          </div>
        </div>

        <div className="h-px bg-white/[0.04]" />

        {/* Metrics */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Layers className="w-3 h-3 text-white/30" />
            <span className="text-xs text-white/40">Generation</span>
          </div>
          <span className="text-sm font-semibold text-white/80">
            <AnimatedCounter value={mission.generation} />
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Users className="w-3 h-3 text-white/30" />
            <span className="text-xs text-white/40">Population</span>
          </div>
          <span className="text-sm font-semibold text-white/80">
            <AnimatedCounter value={mission.population} />
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <TrendingUp className="w-3 h-3 text-white/30" />
            <span className="text-xs text-white/40">Evolution</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-20 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                initial={{ width: '0%' }}
                animate={{ width: `${mission.evolutionScore}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>
            <span className="text-xs font-mono text-blue-400">
              <AnimatedCounter value={mission.evolutionScore} suffix="%" />
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Zap className="w-3 h-3 text-white/30" />
            <span className="text-xs text-white/40">Energy</span>
          </div>
          <motion.div
            className="flex gap-0.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                className={`w-1.5 h-3 rounded-sm ${
                  i < Math.ceil(mission.evolutionScore / 20)
                    ? 'bg-emerald-500'
                    : 'bg-white/[0.06]'
                }`}
                animate={{
                  opacity: i < Math.ceil(mission.evolutionScore / 20) ? [0.6, 1, 0.6] : 0.3,
                }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </GlassCard>
  );
}
