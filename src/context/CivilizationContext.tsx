'use client';

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import type { 
  Civilization, 
  Organism, 
  TimelineEvent, 
  Mission, 
  CivilizationStats,
  NodeStatus
} from '@/types';
import { eventBus } from '@/lib/events/EventBus';
import type { 
  CivilizationEvent, 
  MissionStartedPayload, 
  OrganismStateChangedPayload, 
  LeaderPromotedPayload 
} from '@/lib/events/types';

// Initial dummy state
const initialStats: CivilizationStats = {
  population: 0,
  births: 0,
  deaths: 0,
  activeColonies: 0,
  evolutionScore: 0,
  avgReputation: 0,
  successRate: 0,
};

const initialMission: Mission = {
  goal: 'Initializing...',
  status: 'initializing',
  generation: 1,
  population: 0,
  evolutionScore: 0,
};

const defaultState: Civilization = {
  mission: initialMission,
  generation: 1,
  population: 0,
  leader: null,
  evolutionScore: 0,
  colonies: [],
  organisms: [],
  timelineEvents: [],
  statistics: initialStats,
};

export interface CivilizationContextType {
  state: Civilization;
  isPaused: boolean;
  togglePause: () => void;
}

export const CivilizationContext = createContext<CivilizationContextType | undefined>(undefined);

const ROLES = ['Explorer', 'Builder', 'Healer', 'Strategist', 'Architect', 'Guardian', 'Navigator'];
const TASKS = ['Mapping territory', 'Gathering energy', 'Optimizing pathways', 'Defending colony', 'Analyzing data', 'Restoring nodes', 'Idle'];

const generateRandomOrganism = (index: number, generation: number): Organism => {
  return {
    id: `org-${Date.now()}-${index}`,
    name: `Organism-${String(index + 1).padStart(3, '0')}`,
    generation,
    role: ROLES[Math.floor(Math.random() * ROLES.length)],
    status: 'idle',
    energy: Math.floor(Math.random() * 50) + 50,
    reputation: Math.floor(Math.random() * 50) + 50,
    curiosity: Math.floor(Math.random() * 90) + 10,
    creativity: Math.floor(Math.random() * 90) + 10,
    leadership: Math.floor(Math.random() * 90) + 10,
    logic: Math.floor(Math.random() * 90) + 10,
    memory: Math.floor(Math.random() * 90) + 10,
    currentTask: TASKS[Math.floor(Math.random() * TASKS.length)],
    colonyId: null,
    parentId: undefined,
    childrenIds: [],
    x: (Math.random() - 0.5) * 800,
    y: (Math.random() - 0.5) * 800,
  };
};

export const CivilizationProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<Civilization>(defaultState);
  const [isPaused, setIsPaused] = useState(false);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (initialized) return;
    const initialOrganisms = Array.from({ length: 100 }).map((_, i) => generateRandomOrganism(i, 1));
    setState(prev => ({
      ...prev,
      population: 100,
      organisms: initialOrganisms,
      statistics: {
        ...prev.statistics,
        population: 100,
        births: 100,
      }
    }));
    setInitialized(true);
  }, [initialized]);

  useEffect(() => {
    const handleEvent = (event: CivilizationEvent) => {
      setState(prev => {
        let newState = { ...prev };
        
        // Add to timeline
        const timelineEvent: TimelineEvent = {
          id: event.id,
          timestamp: event.timestamp,
          message: event.message,
          type: event.type,
        };
        newState.timelineEvents = [...prev.timelineEvents.slice(-99), timelineEvent];

        switch (event.type) {
          case 'MissionStarted': {
            const p = event.payload as MissionStartedPayload;
            newState.mission = { ...newState.mission, goal: p.goal, status: 'evolving' };
            break;
          }
          case 'OrganismSpawned': {
            const newOrg = generateRandomOrganism(newState.statistics.births, newState.generation);
            newState.organisms = [...newState.organisms, newOrg];
            newState.population = newState.organisms.length;
            newState.statistics.births += 1;
            newState.statistics.population = newState.organisms.length;
            break;
          }
          case 'OrganismRetired': {
            const id = event.payload?.organismId;
            newState.organisms = newState.organisms.filter(o => o.id !== id);
            newState.population = newState.organisms.length;
            newState.statistics.deaths += 1;
            newState.statistics.population = newState.organisms.length;
            break;
          }
          case 'LeaderPromoted': {
            const p = event.payload as any;
            let targetId = p?.organismId;
            if (!targetId && p?.count) {
              const eligibles = newState.organisms.filter(o => o.status !== 'leader');
              if (eligibles.length > 0) {
                targetId = eligibles[Math.floor(Math.random() * eligibles.length)].id;
              }
            }
            if (targetId) {
              newState.leader = targetId;
              newState.organisms = newState.organisms.map(o => 
                o.id === targetId ? { ...o, status: 'leader' as NodeStatus, reputation: Math.min(100, o.reputation + 25) } : o
              );
            }
            break;
          }
          case 'OrganismStateChanged': {
            const p = event.payload as any;
            if (p?.count && p?.status) {
              // Pick 'count' random idle/working organisms
              const eligibles = newState.organisms.filter(o => o.status !== 'leader' && o.status !== 'completed' && o.status !== p.status);
              // Shuffle
              const shuffled = [...eligibles].sort(() => 0.5 - Math.random());
              const selectedIds = shuffled.slice(0, p.count).map(o => o.id);
              
              newState.organisms = newState.organisms.map(o => {
                if (selectedIds.includes(o.id)) {
                  return { ...o, status: p.status, currentTask: p.task || o.currentTask };
                }
                return o;
              });
            } else if (p?.organismIds && p?.status) {
              newState.organisms = newState.organisms.map(o => {
                if (p.organismIds.includes(o.id)) {
                  return { 
                    ...o, 
                    status: p.status, 
                    currentTask: p.task || o.currentTask 
                  };
                }
                return o;
              });
            }
            break;
          }
          case 'ColonyCreated': {
            const p = event.payload as import('@/lib/events/types').ColonyCreatedPayload;
            if (!p) break;
            
            // Calculate position in a circle based on existing colonies
            const angle = (newState.colonies.length * Math.PI * 2) / 6; // Max 6-8 colonies evenly spaced
            const radius = 500; // Distance from center
            
            const newColony: import('@/types').Colony = {
              id: p.colonyId,
              name: p.name,
              type: p.colonyType,
              leaderId: null,
              memberIds: [],
              status: 'active',
              progress: 0,
              confidence: 50,
              x: Math.cos(angle) * radius,
              y: Math.sin(angle) * radius,
            };
            
            newState.colonies = [...newState.colonies, newColony];
            newState.statistics.activeColonies += 1;
            break;
          }
          case 'OrganismsMigrated': {
            const p = event.payload as import('@/lib/events/types').OrganismsMigratedPayload;
            if (!p) break;
            
            const targetColony = newState.colonies.find(c => c.id === p.colonyId);
            if (!targetColony) break;

            const eligibles = newState.organisms.filter(o => o.colonyId !== p.colonyId);
            const shuffled = [...eligibles].sort(() => 0.5 - Math.random());
            const selectedIds = shuffled.slice(0, p.count).map(o => o.id);
            
            newState.organisms = newState.organisms.map(o => {
              if (selectedIds.includes(o.id)) {
                // Migrate to new position around the colony
                const jitterX = (Math.random() - 0.5) * 300;
                const jitterY = (Math.random() - 0.5) * 300;
                return { 
                  ...o, 
                  colonyId: p.colonyId,
                  x: targetColony.x + jitterX,
                  y: targetColony.y + jitterY
                };
              }
              return o;
            });
            break;
          }
          case 'MissionCompleted': {
            newState.mission = { ...newState.mission, status: 'completed' };
            newState.statistics.population = 128;
            newState.statistics.successRate = 97.8;
            newState.population = 128;
            break;
          }
          case 'GenerationAdvanced': {
            newState.generation += 1;
            newState.mission = { ...newState.mission, generation: newState.generation };
            break;
          }
        }
        
        return newState;
      });
    };

    const unsubscribe = eventBus.subscribe('*', handleEvent);
    return () => unsubscribe();
  }, []);

  const togglePause = () => setIsPaused(p => !p);

  return (
    <CivilizationContext.Provider value={{ state, isPaused, togglePause }}>
      {children}
    </CivilizationContext.Provider>
  );
};
