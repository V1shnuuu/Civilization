export type NodeStatus = 'idle' | 'working' | 'leader' | 'sleeping' | 'learning';

export interface OrganismDNA {
  curiosity: number;
  creativity: number;
  leadership: number;
  memory: number;
  logic: number;
}

export interface Organism {
  id: string;
  name: string;
  generation: number;
  role: string;
  dna: OrganismDNA;
  energy: number;
  reputation: number;
  status: NodeStatus;
  parents: string[];
  children: string[];
  currentTask: string;
  x: number;
  y: number;
}

export interface TimelineEvent {
  id: string;
  timestamp: string;
  message: string;
  type: 'birth' | 'death' | 'mutation' | 'leader' | 'colony' | 'research' | 'evolution' | 'split' | 'general';
}

export interface CivilizationStats {
  population: number;
  births: number;
  deaths: number;
  activeColonies: number;
  evolutionScore: number;
  avgReputation: number;
  successRate: number;
}

export interface Mission {
  goal: string;
  status: 'initializing' | 'evolving' | 'thriving' | 'transcending';
  generation: number;
  population: number;
  evolutionScore: number;
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
}
