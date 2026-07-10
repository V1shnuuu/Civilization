'use client';

import { Users, Baby, Skull, Building2, TrendingUp, Star, Target } from 'lucide-react';
import { StatCard } from './StatCard';
import type { CivilizationStats } from '@/types';

interface StatsBarProps {
  stats: CivilizationStats;
}

export function StatsBar({ stats }: StatsBarProps) {
  return (
    <div className="border-t border-white/[0.06] bg-[#050505]/80 backdrop-blur-xl px-6 py-3">
      <div className="flex items-center gap-3 overflow-x-auto scrollbar-thin pb-1">
        <StatCard
          label="Population"
          value={stats.population}
          icon={Users}
          color="#3b82f6"
          delay={0.1}
        />
        <StatCard
          label="Births"
          value={stats.births}
          icon={Baby}
          color="#10b981"
          delay={0.15}
        />
        <StatCard
          label="Deaths"
          value={stats.deaths}
          icon={Skull}
          color="#f43f5e"
          delay={0.2}
        />
        <StatCard
          label="Colonies"
          value={stats.activeColonies}
          icon={Building2}
          color="#8b5cf6"
          delay={0.25}
        />
        <StatCard
          label="Evolution"
          value={stats.evolutionScore}
          icon={TrendingUp}
          color="#06b6d4"
          suffix="%"
          delay={0.3}
        />
        <StatCard
          label="Reputation"
          value={stats.avgReputation}
          icon={Star}
          color="#f59e0b"
          delay={0.35}
        />
        <StatCard
          label="Success"
          value={stats.successRate}
          icon={Target}
          color="#ec4899"
          suffix="%"
          delay={0.4}
        />
      </div>
    </div>
  );
}
