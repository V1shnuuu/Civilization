'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TopNav } from '@/components/dashboard/TopNav';
import { LeftPanel } from '@/components/dashboard/LeftPanel';
import { CivilizationGraph } from '@/components/dashboard/CivilizationGraph';
import { OrganismInspector } from '@/components/dashboard/OrganismInspector';
import { StatsBar } from '@/components/dashboard/StatsBar';
import { EventLog } from '@/components/dashboard/EventLog';
import { useSimulation } from '@/hooks/useSimulation';
import { simulateMission } from '@/lib/simulation/missionSimulator';

export default function DashboardPage() {
  const {
    organisms,
    colonies,
    connections,
    events,
    stats,
    mission,
    selectedOrganism,
    isPaused,
    selectOrganism,
    togglePause,
  } = useSimulation();

  useEffect(() => {
    if (typeof window !== 'undefined' && mission.status === 'initializing') {
      const stored = sessionStorage.getItem('genesis-mission') || 'Design a climate-resilient smart city';
      simulateMission(stored);
    }
  }, [mission.status]);

  return (
    <motion.div
      className="h-screen flex flex-col bg-[#050505] overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Top Nav */}
      <TopNav
        population={stats.population}
        generation={mission.generation}
        isPaused={isPaused}
        onTogglePause={togglePause}
      />

      {/* Main Content */}
      <div className="flex-1 flex min-h-0">
        {/* Left Panel */}
        <div className="hidden lg:block w-72 xl:w-80 border-r border-white/[0.06] overflow-y-auto">
          <LeftPanel mission={mission} events={events} />
        </div>

        {/* Center — Civilization Graph */}
        <div className="flex-1 min-w-0 relative">
          <CivilizationGraph
            organisms={organisms}
            colonies={colonies}
            connections={connections}
            onSelectOrganism={selectOrganism}
          />
        </div>

        {/* Right Panel — Inspector */}
        <div className="hidden lg:block w-72 xl:w-80 border-l border-white/[0.06] overflow-y-auto">
          <OrganismInspector organism={selectedOrganism} />
        </div>
      </div>

      {/* Bottom Stats */}
      <StatsBar stats={stats} />
    </motion.div>
  );
}
