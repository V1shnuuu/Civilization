'use client';

import { motion } from 'framer-motion';
import { Activity, Pause, Play, Settings, Dna } from 'lucide-react';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';

interface TopNavProps {
  population: number;
  generation: number;
  isPaused: boolean;
  onTogglePause: () => void;
}

export function TopNav({ population, generation, isPaused, onTogglePause }: TopNavProps) {
  return (
    <motion.nav
      className="h-14 border-b border-white/[0.06] bg-[#050505]/80 backdrop-blur-xl flex items-center justify-between px-6 z-50 relative"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Left — Logo */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <Dna className="w-5 h-5 text-blue-400" />
          <div className="absolute inset-0 w-5 h-5 bg-blue-400/30 blur-lg" />
        </div>
        <span className="text-sm font-bold tracking-[0.2em] text-white/90 uppercase">
          Project Genesis
        </span>
      </div>

      {/* Center — Stats */}
      <div className="hidden md:flex items-center gap-8">
        {/* Live indicator */}
        <div className="flex items-center gap-2">
          <motion.div
            className="w-2 h-2 rounded-full bg-emerald-500"
            animate={{ opacity: isPaused ? 0.3 : [0.5, 1, 0.5], scale: isPaused ? 1 : [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: isPaused ? 0 : Infinity }}
          />
          <span className="text-xs text-white/40 font-mono">
            {isPaused ? 'PAUSED' : 'LIVE'}
          </span>
        </div>

        {/* Population */}
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-white/30" />
          <span className="text-xs text-white/40">Population</span>
          <span className="text-sm font-semibold text-white/80">
            <AnimatedCounter value={population} />
          </span>
        </div>

        {/* Generation */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-white/40">Gen</span>
          <span className="text-sm font-semibold text-blue-400">
            <AnimatedCounter value={generation} />
          </span>
        </div>
      </div>

      {/* Right — Controls */}
      <div className="flex items-center gap-2">
        <motion.button
          onClick={onTogglePause}
          className="p-2 rounded-xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.08] hover:border-white/[0.12] transition-all cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isPaused ? (
            <Play className="w-4 h-4 text-emerald-400" />
          ) : (
            <Pause className="w-4 h-4 text-white/50" />
          )}
        </motion.button>
        <motion.button
          className="p-2 rounded-xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.08] hover:border-white/[0.12] transition-all cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Settings className="w-4 h-4 text-white/50" />
        </motion.button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center ml-2">
          <span className="text-xs font-bold text-white">G</span>
        </div>
      </div>
    </motion.nav>
  );
}
