'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { User, Dna, Zap, Star, Brain, Shield, Activity } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { DNABar } from './DNABar';
import { STATUS_COLORS } from '@/lib/constants';
import type { Organism } from '@/types';

interface OrganismInspectorProps {
  organism: Organism | null;
}

export function OrganismInspector({ organism }: OrganismInspectorProps) {
  return (
    <div className="h-full p-4 flex flex-col min-h-0">
      <AnimatePresence mode="wait">
        {organism ? (
          <motion.div
            key={organism.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-4 min-h-0 flex-1"
          >
            {/* Header */}
            <GlassCard className="p-5" animate={false}>
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background: `${STATUS_COLORS[organism.status].bg}22`,
                    border: `1px solid ${STATUS_COLORS[organism.status].bg}44`,
                  }}
                >
                  <User className="w-5 h-5" style={{ color: STATUS_COLORS[organism.status].bg }} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white/90">{organism.name}</h3>
                  <p className="text-xs text-white/40">{organism.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className="text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider"
                  style={{
                    background: `${STATUS_COLORS[organism.status].bg}22`,
                    color: STATUS_COLORS[organism.status].bg,
                    border: `1px solid ${STATUS_COLORS[organism.status].bg}33`,
                  }}
                >
                  {STATUS_COLORS[organism.status].label}
                </span>
                <span className="text-[10px] text-white/30 font-mono">
                  Gen {organism.generation}
                </span>
              </div>
            </GlassCard>

            {/* DNA Stats */}
            <GlassCard className="p-5" animate={false}>
              <div className="flex items-center gap-2 mb-4">
                <Dna className="w-4 h-4 text-purple-400" />
                <h4 className="text-xs font-semibold tracking-wider uppercase text-white/60">
                  DNA Profile
                </h4>
              </div>
              <div className="space-y-3">
                <DNABar label="Curiosity" value={organism.dna.curiosity} color="#3b82f6" delay={0.05} />
                <DNABar label="Creativity" value={organism.dna.creativity} color="#8b5cf6" delay={0.1} />
                <DNABar label="Leadership" value={organism.dna.leadership} color="#f59e0b" delay={0.15} />
                <DNABar label="Memory" value={organism.dna.memory} color="#06b6d4" delay={0.2} />
                <DNABar label="Logic" value={organism.dna.logic} color="#10b981" delay={0.25} />
              </div>
            </GlassCard>

            {/* Vitals */}
            <GlassCard className="p-5" animate={false}>
              <div className="flex items-center gap-2 mb-4">
                <Activity className="w-4 h-4 text-emerald-400" />
                <h4 className="text-xs font-semibold tracking-wider uppercase text-white/60">
                  Vitals
                </h4>
              </div>
              <div className="space-y-3">
                <DNABar label="Energy" value={organism.energy} color="#10b981" delay={0.3} />
                <DNABar label="Reputation" value={organism.reputation} color="#f59e0b" delay={0.35} />
              </div>
            </GlassCard>

            {/* Relations & Task */}
            <GlassCard className="p-5" animate={false}>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Shield className="w-3 h-3 text-white/30" />
                    <span className="text-[11px] text-white/40">Parents</span>
                  </div>
                  <span className="text-[11px] font-mono text-white/50">
                    {organism.parents.length > 0 ? organism.parents.join(', ') : 'None'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Star className="w-3 h-3 text-white/30" />
                    <span className="text-[11px] text-white/40">Children</span>
                  </div>
                  <span className="text-[11px] font-mono text-white/50">
                    {organism.children.length}
                  </span>
                </div>
                <div className="h-px bg-white/[0.04]" />
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <Brain className="w-3 h-3 text-white/30" />
                    <span className="text-[11px] text-white/40">Current Task</span>
                  </div>
                  <p className="text-[11px] text-white/60 pl-5 leading-relaxed">
                    {organism.currentTask}
                  </p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-1 flex items-center justify-center"
          >
            <div className="text-center">
              <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mx-auto mb-3">
                <User className="w-5 h-5 text-white/20" />
              </div>
              <p className="text-xs text-white/30">
                Select an organism<br />to inspect
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
