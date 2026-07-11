'use client';

import { memo, useMemo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { STATUS_COLORS } from '@/lib/constants';
import type { NodeStatus } from '@/types';

interface OrganismNodeProps {
  data: Record<string, unknown>;
  selected?: boolean;
}

function OrganismNodeComponent({ data, selected }: OrganismNodeProps) {
  const status = (data.status as NodeStatus) || 'idle';
  const colors = STATUS_COLORS[status];
  const energy = (data.energy as number) || 50;
  const reputation = (data.reputation as number) || 50;
  const name = (data.name as string) || 'Unknown';

  const nodeSize = useMemo(() => {
    const base = 16;
    const repBonus = (reputation / 100) * 12;
    return base + repBonus;
  }, [reputation]);

  const pulseSpeed = useMemo(() => {
    if (status === 'working') return '2s';
    if (status === 'leader') return '1.5s';
    if (status === 'learning') return '2.5s';
    if (status === 'thinking') return '0.8s'; // fast pulse
    if (status === 'collaborating') return '1.2s';
    return '4s';
  }, [status]);

  return (
    <div className="relative group cursor-pointer" style={{ width: nodeSize * 4, height: nodeSize * 4 }}>
      {/* Handles for React Flow edges */}
      <Handle type="target" position={Position.Top} className="!bg-transparent !border-none !w-0 !h-0" />
      <Handle type="source" position={Position.Bottom} className="!bg-transparent !border-none !w-0 !h-0" />

      {/* Outer glow — large atmospheric halo */}
      <div
        className="absolute rounded-full"
        style={{
          width: nodeSize * 4,
          height: nodeSize * 4,
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          background: `radial-gradient(circle, ${colors.glow}, transparent 70%)`,
          opacity: selected ? 0.9 : 0.4,
          animation: `gentle-pulse ${pulseSpeed} ease-in-out infinite`,
        }}
      />

      {/* Mid glow */}
      <div
        className="absolute rounded-full"
        style={{
          width: nodeSize * 2.8,
          height: nodeSize * 2.8,
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          background: `radial-gradient(circle, ${colors.glow}, transparent 60%)`,
          opacity: selected ? 0.7 : 0.3,
        }}
      />

      {/* Core node */}
      <div
        className="absolute rounded-full"
        style={{
          width: nodeSize * 2,
          height: nodeSize * 2,
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          background: `radial-gradient(circle at 35% 35%, ${colors.bg}, ${colors.bg}88)`,
          boxShadow: selected
            ? `0 0 25px ${colors.glow}, 0 0 50px ${colors.glow}`
            : `0 0 15px ${colors.glow}`,
          border: selected ? `2px solid ${colors.bg}` : '1px solid rgba(255,255,255,0.15)',
          opacity: status === 'sleeping' ? 0.5 + (energy / 200) : 0.7 + (energy / 300),
          animation: `breathe ${pulseSpeed} ease-in-out infinite`,
        }}
      />

      {/* Inner bright core */}
      <div
        className="absolute rounded-full"
        style={{
          width: nodeSize * 0.6,
          height: nodeSize * 0.6,
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          background: `radial-gradient(circle, rgba(255,255,255,0.8), ${colors.bg}aa)`,
          opacity: 0.6,
        }}
      />

      {/* Name tooltip on hover */}
      <div className="absolute left-1/2 -translate-x-1/2 -top-8 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
        <div className="px-2.5 py-1 rounded-lg bg-black/90 border border-white/10 text-[10px] text-white/80 font-mono shadow-xl">
          {name}
          <span className="ml-2 text-white/40">({(data.role as string) || 'Unknown'})</span>
        </div>
      </div>

      {/* Selection ring */}
      {selected && (
        <div
          className="absolute rounded-full"
          style={{
            width: nodeSize * 3,
            height: nodeSize * 3,
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            border: `1.5px solid ${colors.bg}88`,
            animation: `gentle-pulse 2s ease-in-out infinite`,
          }}
        />
      )}
    </div>
  );
}

export const OrganismNode = memo(OrganismNodeComponent);
