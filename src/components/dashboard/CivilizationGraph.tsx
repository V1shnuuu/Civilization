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
import { ColonyNode } from './ColonyNode';
import { ParticleField } from '@/components/ui/ParticleField';
import type { Organism, Colony } from '@/types';

interface CivilizationGraphProps {
  organisms: Organism[];
  colonies: Colony[];
  connections: { id: string; source: string; target: string }[];
  onSelectOrganism: (id: string) => void;
}

const nodeTypes = {
  organism: OrganismNode,
  colony: ColonyNode,
// eslint-disable-next-line @typescript-eslint/no-explicit-any
} as any;

export function CivilizationGraph({
  organisms,
  colonies,
  connections,
  onSelectOrganism,
}: CivilizationGraphProps) {
  const [displayNodes, setDisplayNodes] = useState<Node[]>([]);
  const [displayEdges, setDisplayEdges] = useState<Edge[]>([]);
  const initialFitDone = useRef(false);

  // Sync organisms + colonies → nodes
  useEffect(() => {
    const colonyNodes: Node[] = colonies.map((c) => ({
      id: c.id,
      type: 'colony',
      position: { x: c.x, y: c.y },
      data: {
        name: c.name,
        type: c.type,
        progress: c.progress,
        confidence: c.confidence,
      },
      draggable: false,
      zIndex: -1, // Render colonies behind organisms
    }));

    const organismNodes: Node[] = organisms.map((org) => ({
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
      zIndex: 10,
    }));
    
    setDisplayNodes([...colonyNodes, ...organismNodes]);
  }, [organisms, colonies]);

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
