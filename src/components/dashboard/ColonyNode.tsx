'use client';

import { memo } from 'react';
import type { ColonyType } from '@/types';

interface ColonyNodeProps {
  data: {
    name: string;
    type: ColonyType;
    progress: number;
    confidence: number;
  };
}

const COLONY_COLORS: Record<ColonyType, string> = {
  Research: 'rgba(59, 130, 246, 0.4)', // Blue
  Architecture: 'rgba(168, 85, 247, 0.4)', // Purple
  Builder: 'rgba(34, 197, 94, 0.4)', // Green
  Critic: 'rgba(239, 68, 68, 0.4)', // Red
  Evolution: 'rgba(234, 179, 8, 0.4)', // Yellow
  Testing: 'rgba(236, 72, 153, 0.4)', // Pink
  Security: 'rgba(20, 184, 166, 0.4)', // Teal
  Deployment: 'rgba(249, 115, 22, 0.4)', // Orange
};

function ColonyNodeComponent({ data }: ColonyNodeProps) {
  const color = COLONY_COLORS[data.type] || 'rgba(255, 255, 255, 0.2)';
  const radius = 300; // Large background region

  return (
    <div
      className="relative pointer-events-none"
      style={{
        width: radius * 2,
        height: radius * 2,
        transform: 'translate(-50%, -50%)',
      }}
    >
      {/* Huge subtle glowing aura */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 70%)`,
          animation: 'gentle-pulse 6s ease-in-out infinite',
        }}
      />
      
      {/* Label above center */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
        <div className="text-white/80 font-mono text-xl mb-1 tracking-widest uppercase" style={{ textShadow: '0 0 10px rgba(255,255,255,0.5)' }}>
          {data.name}
        </div>
        <div className="flex gap-4 text-xs font-mono text-white/50 justify-center">
          <span>{data.progress}% Done</span>
          <span>{data.confidence}% Conf</span>
        </div>
      </div>
    </div>
  );
}

export const ColonyNode = memo(ColonyNodeComponent);
