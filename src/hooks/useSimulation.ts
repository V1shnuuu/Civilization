'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import type { Organism, TimelineEvent, CivilizationStats, Mission } from '@/types';

// Default initial state while connecting
const DEFAULT_STATS: CivilizationStats = {
  population: 0,
  births: 0,
  deaths: 0,
  activeColonies: 0,
  evolutionScore: 0,
  avgReputation: 0,
  successRate: 0,
};

const DEFAULT_MISSION: Mission = {
  goal: '',
  status: 'initializing',
  generation: 1,
  population: 0,
  evolutionScore: 0,
};

export function useSimulation(missionGoal: string) {
  const [organisms, setOrganisms] = useState<Organism[]>([]);
  const [connections, setConnections] = useState<{ id: string; source: string; target: string }[]>([]);
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [stats, setStats] = useState<CivilizationStats>(DEFAULT_STATS);
  const [mission, setMission] = useState<Mission>({ ...DEFAULT_MISSION, goal: missionGoal });
  const [selectedOrganism, setSelectedOrganism] = useState<Organism | null>(null);
  
  const [isPaused, setIsPaused] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  
  const wsRef = useRef<WebSocket | null>(null);

  // Initialize connection and WebSocket
  useEffect(() => {
    // 1. Send mission start
    fetch('http://localhost:8000/mission/start', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ goal: missionGoal })
    }).catch(err => console.error("Failed to start mission on backend", err));

    // 2. Connect WebSocket
    const ws = new WebSocket('ws://localhost:8000/ws');
    wsRef.current = ws;

    ws.onopen = () => {
      setIsConnected(true);
      console.log('Connected to OpenSwarm Backend');
    };

    ws.onmessage = (event) => {
      // If paused, ignore updates to freeze the UI
      if (isPaused) return;

      try {
        const state = JSON.parse(event.data);
        
        setOrganisms(state.organisms || []);
        setConnections(state.connections || []);
        setEvents(state.events || []);
        if (state.stats) setStats(state.stats);
        if (state.mission) setMission(state.mission);
        
        // Update selected organism to reflect backend changes
        setSelectedOrganism(current => {
          if (!current) return null;
          const updated = state.organisms.find((o: Organism) => o.id === current.id);
          return updated ? { ...updated } : current;
        });
        
      } catch (err) {
        console.error("Failed to parse WebSocket message", err);
      }
    };

    ws.onclose = () => {
      setIsConnected(false);
      console.log('Disconnected from OpenSwarm Backend');
    };

    return () => {
      ws.close();
    };
  }, [missionGoal, isPaused]);

  const selectOrganism = useCallback((id: string) => {
    setOrganisms(current => {
      const found = current.find(o => o.id === id);
      if (found) setSelectedOrganism({ ...found });
      return current;
    });
  }, []);

  const togglePause = useCallback(() => {
    setIsPaused(prev => !prev);
  }, []);

  return {
    organisms,
    connections,
    events,
    stats,
    mission,
    selectedOrganism,
    isPaused,
    isConnected,
    selectOrganism,
    togglePause,
  };
}
