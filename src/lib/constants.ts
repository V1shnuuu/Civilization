import type { NodeStatus } from '@/types';

// ── Colors ──────────────────────────────────────────
export const COLORS = {
  bg: '#050505',
  bgCard: 'rgba(255, 255, 255, 0.03)',
  bgCardHover: 'rgba(255, 255, 255, 0.06)',
  border: 'rgba(255, 255, 255, 0.06)',
  borderHover: 'rgba(255, 255, 255, 0.12)',
  text: {
    primary: '#f0f0f0',
    secondary: '#888888',
    muted: '#555555',
  },
  accent: {
    blue: '#3b82f6',
    purple: '#8b5cf6',
    cyan: '#06b6d4',
    emerald: '#10b981',
    amber: '#f59e0b',
    rose: '#f43f5e',
  },
  glow: {
    blue: 'rgba(59, 130, 246, 0.4)',
    purple: 'rgba(139, 92, 246, 0.4)',
    cyan: 'rgba(6, 182, 212, 0.3)',
  },
} as const;

// ── Node Status Colors ──────────────────────────────
export const STATUS_COLORS: Record<NodeStatus, { bg: string; glow: string; label: string }> = {
  idle: { bg: '#4b5563', glow: 'rgba(75, 85, 99, 0.5)', label: 'Idle' },
  working: { bg: '#22c55e', glow: 'rgba(34, 197, 94, 0.5)', label: 'Working' },
  leader: { bg: '#f59e0b', glow: 'rgba(245, 158, 11, 0.5)', label: 'Leader' },
  sleeping: { bg: '#8b5cf6', glow: 'rgba(139, 92, 246, 0.5)', label: 'Sleeping' },
  learning: { bg: '#10b981', glow: 'rgba(16, 185, 129, 0.5)', label: 'Learning' },
  thinking: { bg: '#3b82f6', glow: 'rgba(59, 130, 246, 0.5)', label: 'Thinking' },
  collaborating: { bg: '#a855f7', glow: 'rgba(168, 85, 247, 0.5)', label: 'Collaborating' },
  completed: { bg: '#06b6d4', glow: 'rgba(6, 182, 212, 0.5)', label: 'Completed' },
} as const;

// ── Event Colors ────────────────────────────────────
export const EVENT_COLORS: Record<string, string> = {
  MissionStarted: '#ec4899',
  ResearchStarted: '#06b6d4',
  ResearchCompleted: '#06b6d4',
  LeaderPromoted: '#f59e0b',
  OrganismSpawned: '#10b981',
  OrganismRetired: '#f43f5e',
  MutationOccurred: '#8b5cf6',
  ColonyCreated: '#3b82f6',
  TaskAssigned: '#a855f7',
  MissionCompleted: '#ec4899',
  OrganismStateChanged: '#6b7280',
  birth: '#10b981',
  death: '#f43f5e',
  mutation: '#8b5cf6',
  leader: '#f59e0b',
  colony: '#3b82f6',
  research: '#06b6d4',
  evolution: '#ec4899',
  split: '#f97316',
  general: '#6b7280',
} as const;

// ── Animation Configs ───────────────────────────────
export const SPRING = {
  gentle: { type: 'spring' as const, stiffness: 120, damping: 20 },
  bouncy: { type: 'spring' as const, stiffness: 300, damping: 15 },
  slow: { type: 'spring' as const, stiffness: 60, damping: 25 },
} as const;

// ── Simulation Config ───────────────────────────────
export const SIMULATION = {
  nodeCount: 100,
  updateInterval: 3000,
  eventInterval: 4000,
  driftAmount: 30,
  graphWidth: 2000,
  graphHeight: 1500,
} as const;

// ── Roles ───────────────────────────────────────────
export const ROLES = [
  'Explorer', 'Architect', 'Researcher', 'Builder', 'Scout',
  'Diplomat', 'Healer', 'Strategist', 'Guardian', 'Innovator',
  'Analyst', 'Sentinel', 'Catalyst', 'Harmonizer', 'Navigator',
] as const;

// ── Tasks ───────────────────────────────────────────
export const TASKS = [
  'Mapping terrain patterns', 'Analyzing resource clusters', 'Building neural bridge',
  'Synthesizing data fragments', 'Exploring unknown sector', 'Optimizing pathways',
  'Replicating structures', 'Debugging colony mesh', 'Training sub-organisms',
  'Evolving communication protocol', 'Mining knowledge deposits', 'Establishing outpost',
  'Calibrating sensors', 'Forging alliances', 'Decoding ancient signals',
  'Constructing habitat dome', 'Running simulations', 'Harvesting solar energy',
  'Designing defense grid', 'Composing cultural artifacts',
] as const;
