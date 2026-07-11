'use client';

import { useState, useEffect, useCallback, useContext } from 'react';
import type { Organism } from '@/types';
import { CivilizationContext } from '@/context/CivilizationContext';

export function useSimulation() {
  const context = useContext(CivilizationContext);
  
  if (!context) {
    throw new Error('useSimulation must be used within a CivilizationProvider');
  }

  const { state, isPaused, togglePause } = context;
  
  const [selectedOrganism, setSelectedOrganism] = useState<Organism | null>(null);
  const [connections, setConnections] = useState<{ id: string; source: string; target: string }[]>([]);

  // Keep selected organism updated when its data changes in global state
  useEffect(() => {
    if (selectedOrganism) {
      const updated = state.organisms.find(o => o.id === selectedOrganism.id);
      if (updated) {
        setSelectedOrganism({ ...updated });
      }
    }
  }, [state.organisms]);

  // Compute connections from parentId/childrenIds
  useEffect(() => {
    const newConnections: { id: string; source: string; target: string }[] = [];
    state.organisms.forEach(org => {
      org.childrenIds.forEach(childId => {
        newConnections.push({
          id: `${org.id}-${childId}`,
          source: org.id,
          target: childId
        });
      });
      if (org.parentId) {
        newConnections.push({
          id: `${org.parentId}-${org.id}`,
          source: org.parentId,
          target: org.id
        });
      }
    });
    
    // Deduplicate connections
    const unique = Array.from(new Map(newConnections.map(item => [item.id, item])).values());
    setConnections(unique);
  }, [state.organisms]);

  const selectOrganism = useCallback((id: string) => {
    const found = state.organisms.find(o => o.id === id);
    if (found) setSelectedOrganism({ ...found });
  }, [state.organisms]);

  return {
    organisms: state.organisms,
    colonies: state.colonies,
    connections,
    events: state.timelineEvents,
    stats: state.statistics,
    mission: state.mission,
    selectedOrganism,
    isPaused,
    isConnected: true, // Mocked to true since it's local
    selectOrganism,
    togglePause,
  };
}
