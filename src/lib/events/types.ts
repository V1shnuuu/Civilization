import { NodeStatus } from '@/types';

export type EventType = 
  | 'MissionStarted'
  | 'ResearchStarted'
  | 'ResearchCompleted'
  | 'LeaderPromoted'
  | 'OrganismSpawned'
  | 'OrganismRetired'
  | 'MutationOccurred'
  | 'ColonyCreated'
  | 'TaskAssigned'
  | 'MissionCompleted'
  | 'OrganismStateChanged'
  | 'OrganismsMigrated'
  | 'GenerationAdvanced';

export interface CivilizationEvent {
  id: string;
  type: EventType;
  timestamp: string; // ISO string or formatted string
  message: string;
  payload?: any;
}

export interface OrganismStateChangedPayload {
  organismIds: string[];
  status: NodeStatus;
  task?: string;
}

export interface LeaderPromotedPayload {
  organismId: string;
}

export interface MissionStartedPayload {
  goal: string;
}

export interface ColonyCreatedPayload {
  colonyId: string;
  name: string;
  colonyType: import('@/types').ColonyType;
}

export interface OrganismsMigratedPayload {
  colonyId: string;
  count: number;
}

