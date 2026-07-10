import type { Organism, NodeStatus } from '@/types';
import { ROLES, TASKS, SIMULATION } from '@/lib/constants';

const PREFIXES = [
  'Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon', 'Zeta', 'Eta', 'Theta',
  'Iota', 'Kappa', 'Lambda', 'Mu', 'Nu', 'Xi', 'Omicron', 'Pi',
  'Rho', 'Sigma', 'Tau', 'Upsilon', 'Phi', 'Chi', 'Psi', 'Omega',
  'Neo', 'Astra', 'Cyto', 'Nexus', 'Pulse', 'Flux', 'Nova', 'Helix',
];

const STATUSES: NodeStatus[] = ['idle', 'working', 'leader', 'sleeping', 'learning'];
const STATUS_WEIGHTS = [0.15, 0.45, 0.05, 0.15, 0.20];

function rand(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randFloat(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

function pickRandom<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function weightedRandom(weights: number[]): number {
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < weights.length; i++) {
    r -= weights[i];
    if (r <= 0) return i;
  }
  return weights.length - 1;
}

function generateName(index: number): string {
  const prefix = pickRandom(PREFIXES);
  return `${prefix}-${index + 1}`;
}

export function generateOrganisms(count: number = SIMULATION.nodeCount): Organism[] {
  const organisms: Organism[] = [];

  for (let i = 0; i < count; i++) {
    const id = `organism-${i}`;
    const statusIdx = weightedRandom(STATUS_WEIGHTS);

    organisms.push({
      id,
      name: generateName(i),
      generation: rand(1, 12),
      role: pickRandom(ROLES),
      dna: {
        curiosity: rand(10, 100),
        creativity: rand(10, 100),
        leadership: rand(10, 100),
        memory: rand(10, 100),
        logic: rand(10, 100),
      },
      energy: rand(20, 100),
      reputation: rand(0, 100),
      status: STATUSES[statusIdx],
      parents: i > 1 ? [`organism-${rand(0, Math.max(0, i - 1))}`] : [],
      children: [],
      currentTask: pickRandom(TASKS),
      x: randFloat(100, SIMULATION.graphWidth - 100),
      y: randFloat(100, SIMULATION.graphHeight - 100),
    });
  }

  // Wire up some children references
  for (const org of organisms) {
    for (const parentId of org.parents) {
      const parent = organisms.find(o => o.id === parentId);
      if (parent && !parent.children.includes(org.id)) {
        parent.children.push(org.id);
      }
    }
  }

  return organisms;
}

export function generateConnections(organisms: Organism[]): { id: string; source: string; target: string }[] {
  const connections: { id: string; source: string; target: string }[] = [];
  const maxConnections = Math.floor(organisms.length * 1.5);

  for (let i = 0; i < maxConnections; i++) {
    const sourceIdx = rand(0, organisms.length - 1);
    let targetIdx = rand(0, organisms.length - 1);
    while (targetIdx === sourceIdx) {
      targetIdx = rand(0, organisms.length - 1);
    }
    connections.push({
      id: `edge-${i}`,
      source: organisms[sourceIdx].id,
      target: organisms[targetIdx].id,
    });
  }

  return connections;
}
