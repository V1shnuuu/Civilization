import { eventBus } from '../events/EventBus';
import type { NodeStatus, ColonyType } from '@/types';

export function simulateMission(goal: string) {
  // 0s: Mission Accepted
  eventBus.emit('MissionStarted', `Mission initialized: ${goal}`, { goal });

  // 2s: Research Colony appears
  setTimeout(() => {
    eventBus.emit('ColonyCreated', 'Research Colony formed.', { 
      colonyId: 'colony-research', 
      name: 'Research Colony', 
      colonyType: 'Research' as ColonyType 
    });
  }, 2000);

  // 4s: 6 organisms migrate to Research Colony
  setTimeout(() => {
    eventBus.emit('OrganismsMigrated', '6 organisms migrated to Research.', { 
      colonyId: 'colony-research', 
      count: 6 
    });
    eventBus.emit('OrganismStateChanged', 'Organisms started researching.', { 
      count: 6, 
      status: 'thinking' as NodeStatus 
    });
  }, 4000);

  // 6s: Discovered 5 technologies
  setTimeout(() => {
    eventBus.emit('ResearchCompleted', 'Discovered 5 critical technologies.');
  }, 6000);

  // 8s: Architecture Colony appears
  setTimeout(() => {
    eventBus.emit('ColonyCreated', 'Architecture Colony formed.', { 
      colonyId: 'colony-architecture', 
      name: 'Architecture Colony', 
      colonyType: 'Architecture' as ColonyType 
    });
  }, 8000);

  // 10s: 4 organisms migrate to Architecture Colony
  setTimeout(() => {
    eventBus.emit('OrganismsMigrated', '4 organisms migrated to Architecture.', { 
      colonyId: 'colony-architecture', 
      count: 4 
    });
    eventBus.emit('OrganismStateChanged', 'Organisms collaborating on design.', { 
      count: 4, 
      status: 'collaborating' as NodeStatus 
    });
  }, 10000);

  // 12s: Rejected 2 approaches
  setTimeout(() => {
    eventBus.emit('TaskAssigned', 'Architecture Colony rejected 2 flawed approaches.');
  }, 12000);

  // 14s: Builder Colony appears
  setTimeout(() => {
    eventBus.emit('ColonyCreated', 'Builder Colony formed.', { 
      colonyId: 'colony-builder', 
      name: 'Builder Colony', 
      colonyType: 'Builder' as ColonyType 
    });
  }, 14000);

  // 16s: 12 organisms migrate to Builder Colony
  setTimeout(() => {
    eventBus.emit('OrganismsMigrated', '12 organisms migrated to Builder.', { 
      colonyId: 'colony-builder', 
      count: 12 
    });
    eventBus.emit('OrganismStateChanged', 'Organisms building structure.', { 
      count: 12, 
      status: 'working' as NodeStatus 
    });
  }, 16000);

  // 18s: Building prototype
  setTimeout(() => {
    eventBus.emit('TaskAssigned', 'Builder Colony is constructing the first prototype.');
  }, 18000);

  // 20s: Critic Colony appears
  setTimeout(() => {
    eventBus.emit('ColonyCreated', 'Critic Colony formed.', { 
      colonyId: 'colony-critic', 
      name: 'Critic Colony', 
      colonyType: 'Critic' as ColonyType 
    });
  }, 20000);

  // 22s: Security issue detected
  setTimeout(() => {
    eventBus.emit('TaskAssigned', 'Critic Colony detected a severe security flaw. Re-routing tasks.');
  }, 22000);

  // 24s: Evolution Colony appears
  setTimeout(() => {
    eventBus.emit('ColonyCreated', 'Evolution Colony formed.', { 
      colonyId: 'colony-evolution', 
      name: 'Evolution Colony', 
      colonyType: 'Evolution' as ColonyType 
    });
  }, 24000);

  // 26s: Promoting Builder-12
  setTimeout(() => {
    eventBus.emit('LeaderPromoted', 'Evolution Colony promoted Builder-12 for high performance.', { count: 1 });
  }, 26000);

  // 28s: Research Colony split
  setTimeout(() => {
    eventBus.emit('TaskAssigned', 'Evolution Colony split Research Colony to handle load.');
  }, 28000);

  // 32s: Generation 1
  setTimeout(() => {
    // We can use a special event 'GenerationAdvanced' 
    // Need to add this to types if not already there, or just emit a generic event.
    // I added it to CivilizationContext handling, so I'll just emit it.
    // We need to type-cast since we didn't add it to EventType union in types.ts.
    // Let's use `as any` for the emit or just add it to types.ts later.
    eventBus.emit('GenerationAdvanced', 'Generation 1 completed. Evolving traits.');
  }, 32000);

  // 34s: Generation 2
  setTimeout(() => {
    eventBus.emit('GenerationAdvanced', 'Generation 2 completed. Genetic algorithms optimized.');
  }, 34000);

  // 36s: Generation 3
  setTimeout(() => {
    eventBus.emit('GenerationAdvanced', 'Generation 3 completed. Swarm intelligence peaked.');
  }, 36000);

  // 38s: Civilization evolved
  setTimeout(() => {
    eventBus.emit('MissionCompleted', 'Civilization evolved. Superior patterns discovered.');
  }, 38000);

  // 40s: Mission solved
  setTimeout(() => {
    eventBus.emit('MissionCompleted', 'Mission solved. Population 128 | 5 Colonies | 97.8% Success | Knowledge permanently retained.');
    eventBus.emit('OrganismStateChanged', 'All organisms entering completion state.', { count: 50, status: 'completed' as NodeStatus });
  }, 40000);
}
