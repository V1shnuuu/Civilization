'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import type { Organism, TimelineEvent, CivilizationStats, Mission, NodeStatus } from '@/types';
import { generateOrganisms, generateConnections } from '@/data/organisms';
import { generateRandomEvent, generateInitialEvents } from '@/data/events';
import { SIMULATION, ROLES, TASKS } from '@/lib/constants';

const STATUSES: NodeStatus[] = ['idle', 'working', 'leader', 'sleeping', 'learning'];

function rand(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function useSimulation(missionGoal: string) {
  const [organisms, setOrganisms] = useState<Organism[]>([]);
  const [connections, setConnections] = useState<{ id: string; source: string; target: string }[]>([]);
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [stats, setStats] = useState<CivilizationStats>({
    population: 0,
    births: 0,
    deaths: 0,
    activeColonies: 3,
    evolutionScore: 0,
    avgReputation: 0,
    successRate: 72,
  });
  const [mission, setMission] = useState<Mission>({
    goal: missionGoal,
    status: 'initializing',
    generation: 1,
    population: 0,
    evolutionScore: 0,
  });
  const [selectedOrganism, setSelectedOrganism] = useState<Organism | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const birthCount = useRef(0);
  const deathCount = useRef(0);
  const generationRef = useRef(1);

  // Initialize
  useEffect(() => {
    const orgs = generateOrganisms();
    const conns = generateConnections(orgs);
    const initialEvents = generateInitialEvents();

    setOrganisms(orgs);
    setConnections(conns);
    setEvents(initialEvents);
    birthCount.current = orgs.length;

    setStats(prev => ({
      ...prev,
      population: orgs.length,
      births: orgs.length,
      avgReputation: Math.round(orgs.reduce((sum, o) => sum + o.reputation, 0) / orgs.length),
    }));

    setMission(prev => ({
      ...prev,
      population: orgs.length,
      status: 'evolving',
    }));
  }, []);

  // Simulation tick — update organisms
  useEffect(() => {
    if (isPaused || organisms.length === 0) return;

    const interval = setInterval(() => {
      setOrganisms(prev => {
        return prev.map(org => {
          const shouldUpdate = Math.random() < 0.3;
          if (!shouldUpdate) return org;

          const newStatus = Math.random() < 0.15 ? pickRandom(STATUSES) : org.status;
          const energyDelta = rand(-10, 10);
          const repDelta = rand(-3, 5);

          return {
            ...org,
            status: newStatus,
            energy: Math.max(5, Math.min(100, org.energy + energyDelta)),
            reputation: Math.max(0, Math.min(100, org.reputation + repDelta)),
            currentTask: Math.random() < 0.1 ? pickRandom(TASKS) : org.currentTask,
            role: Math.random() < 0.03 ? pickRandom(ROLES) : org.role,
            x: org.x + (Math.random() - 0.5) * SIMULATION.driftAmount,
            y: org.y + (Math.random() - 0.5) * SIMULATION.driftAmount,
          };
        });
      });

      // Update selected organism if it changed
      setSelectedOrganism(prev => {
        if (!prev) return null;
        return null; // Will be re-selected from updated organisms
      });
    }, SIMULATION.updateInterval);

    return () => clearInterval(interval);
  }, [isPaused, organisms.length]);

  // Generate events
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      const newEvent = generateRandomEvent();
      setEvents(prev => [...prev.slice(-50), newEvent]);

      // Occasionally update stats
      if (Math.random() < 0.3) {
        birthCount.current += rand(0, 2);
        deathCount.current += rand(0, 1);

        if (Math.random() < 0.1) {
          generationRef.current += 1;
        }

        setStats(prev => ({
          ...prev,
          births: birthCount.current,
          deaths: deathCount.current,
          population: SIMULATION.nodeCount + birthCount.current - deathCount.current,
          activeColonies: rand(2, 8),
          evolutionScore: Math.min(100, prev.evolutionScore + rand(0, 2)),
          avgReputation: rand(40, 75),
          successRate: rand(65, 95),
        }));

        setMission(prev => ({
          ...prev,
          generation: generationRef.current,
          population: SIMULATION.nodeCount + birthCount.current - deathCount.current,
          evolutionScore: Math.min(100, prev.evolutionScore + rand(0, 2)),
          status: generationRef.current > 5
            ? 'thriving'
            : generationRef.current > 10
              ? 'transcending'
              : 'evolving',
        }));
      }
    }, SIMULATION.eventInterval);

    return () => clearInterval(interval);
  }, [isPaused]);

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
    selectOrganism,
    togglePause,
  };
}
