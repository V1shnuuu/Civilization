export type NodeStatus = 'idle' | 'working' | 'leader' | 'sleeping' | 'learning' | 'thinking' | 'completed' | 'collaborating';
export type ColonyType = 'Research' | 'Architecture' | 'Builder' | 'Critic' | 'Evolution' | 'Testing' | 'Security' | 'Deployment';

export interface DNA {
  curiosity: number;
  creativity: number;
  leadership: number;
  memory: number;
  logic: number;
}

export interface Colony {
  id: string;
  name: string;
  type: ColonyType;
  leaderId: string | null;
  memberIds: string[];
  status: 'forming' | 'active' | 'completed' | 'dissolved';
  progress: number;
  confidence: number;
  x: number;
  y: number;
}

export interface Organism {
  id: string;
  name: string;
  generation: number;
  role: string;
  status: NodeStatus;
  energy: number;
  reputation: number;
  curiosity: number;
  creativity: number;
  leadership: number;
  logic: number;
  memory: number;
  currentTask: string;
  colonyId: string | null;
  parentId?: string;
  childrenIds: string[];
  x: number;
  y: number;
}

export interface TimelineEvent {
  id: string;
  timestamp: string;
  message: string;
  type: string;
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

export interface Civilization {
  mission: Mission;
  generation: number;
  population: number;
  leader: string | null;
  evolutionScore: number;
  colonies: Colony[];
  organisms: Organism[];
  timelineEvents: TimelineEvent[];
  statistics: CivilizationStats;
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
