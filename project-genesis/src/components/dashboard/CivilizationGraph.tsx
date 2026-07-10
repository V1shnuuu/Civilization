'use client';

import { useMemo, useCallback, useEffect, useState, useRef } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  type Node,
  type Edge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { OrganismNode } from './OrganismNode';
import { ParticleField } from '@/components/ui/ParticleField';
import type { Organism } from '@/types';

interface CivilizationGraphProps {
  organisms: Organism[];
  connections: { id: string; source: string; target: string }[];
  onSelectOrganism: (id: string) => void;
}

const nodeTypes = {
  organism: OrganismNode,
// eslint-disable-next-line @typescript-eslint/no-explicit-any
} as any;

export function CivilizationGraph({
  organisms,
  connections,
  onSelectOrganism,
}: CivilizationGraphProps) {
  const [displayNodes, setDisplayNodes] = useState<Node[]>([]);
  const [displayEdges, setDisplayEdges] = useState<Edge[]>([]);
  const initialFitDone = useRef(false);

  // Sync organisms → nodes
  useEffect(() => {
    const nodes: Node[] = organisms.map((org) => ({
      id: org.id,
      type: 'organism',
      position: { x: org.x, y: org.y },
      data: {
        name: org.name,
        status: org.status,
        energy: org.energy,
        reputation: org.reputation,
        role: org.role,
      },
      draggable: true,
    }));
    setDisplayNodes(nodes);
  }, [organisms]);

  // Sync connections → edges
  useEffect(() => {
    const edges: Edge[] = connections.map((conn) => ({
      id: conn.id,
      source: conn.source,
      target: conn.target,
      type: 'default',
      animated: true,
      style: {
        stroke: 'rgba(59, 130, 246, 0.12)',
        strokeWidth: 0.5,
      },
    }));
    setDisplayEdges(edges);
  }, [connections]);

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    onSelectOrganism(node.id);
  }, [onSelectOrganism]);

  const fitViewOptions = useMemo(() => ({ padding: 0.2 }), []);

  return (
    <div className="relative w-full h-full">
      {/* Animated grid background */}
      <div className="absolute inset-0 animated-grid opacity-50" />

      {/* Particle overlay */}
      <ParticleField
        count={25}
        color="139, 92, 246"
        speed={0.12}
        connectDistance={0}
        showConnections={false}
      />

      {/* React Flow */}
      <ReactFlow
        nodes={displayNodes}
        edges={displayEdges}
        nodeTypes={nodeTypes}
        onNodeClick={onNodeClick}
        fitView={!initialFitDone.current}
        fitViewOptions={fitViewOptions}
        onInit={() => { initialFitDone.current = true; }}
        minZoom={0.1}
        maxZoom={3}
        proOptions={{ hideAttribution: true }}
        className="!bg-transparent"
        nodesDraggable
        panOnScroll
        zoomOnPinch
      >
        <Background
          color="rgba(59, 130, 246, 0.03)"
          gap={50}
          size={1}
        />
        <Controls
          showInteractive={false}
          position="bottom-left"
        />
      </ReactFlow>

      {/* Edge vignette */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse at center, transparent 40%, #050505 95%)',
      }} />
    </div>
  );
}
