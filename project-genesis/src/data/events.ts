import type { TimelineEvent } from '@/types';

const EVENT_TEMPLATES: { message: string; type: TimelineEvent['type'] }[] = [
  { message: 'New organism born from genetic merge', type: 'birth' },
  { message: 'Organism retired after completing lifecycle', type: 'death' },
  { message: 'Beneficial mutation detected in DNA strand', type: 'mutation' },
  { message: 'Leader election completed successfully', type: 'leader' },
  { message: 'Research colony established in sector', type: 'colony' },
  { message: 'Breakthrough discovery in knowledge mining', type: 'research' },
  { message: 'Population reached new evolution threshold', type: 'evolution' },
  { message: 'Colony split into specialized factions', type: 'split' },
  { message: 'Neural pathway optimization complete', type: 'research' },
  { message: 'Defense grid activated by sentinel', type: 'general' },
  { message: 'Cross-species communication protocol established', type: 'evolution' },
  { message: 'Resource surplus triggered expansion', type: 'colony' },
  { message: 'Architect designed new habitat module', type: 'general' },
  { message: 'Organism achieved consciousness level 3', type: 'evolution' },
  { message: 'Mutation cascade triggered adaptation wave', type: 'mutation' },
  { message: 'Explorer mapped unknown territory', type: 'research' },
  { message: 'Diplomatic treaty formed between colonies', type: 'general' },
  { message: 'Healer restored critically low organism', type: 'birth' },
  { message: 'Guardian repelled external threat', type: 'general' },
  { message: 'Innovator created new tool prototype', type: 'research' },
  { message: 'Strategist optimized colony efficiency', type: 'evolution' },
  { message: 'Catalyst accelerated growth in sector', type: 'colony' },
  { message: 'Navigator discovered shortcut through void', type: 'research' },
  { message: 'Harmonizer resolved inter-colony conflict', type: 'general' },
  { message: 'Ancient artifact decoded by analyst', type: 'evolution' },
];

let eventCounter = 0;

function formatTime(): string {
  const now = new Date();
  return now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

export function generateRandomEvent(): TimelineEvent {
  const template = EVENT_TEMPLATES[Math.floor(Math.random() * EVENT_TEMPLATES.length)];
  eventCounter++;
  return {
    id: `event-${eventCounter}-${Date.now()}`,
    timestamp: formatTime(),
    message: template.message,
    type: template.type,
  };
}

export function generateInitialEvents(): TimelineEvent[] {
  return [
    { id: 'event-init-1', timestamp: formatTime(), message: 'Civilization initialized', type: 'general' },
    { id: 'event-init-2', timestamp: formatTime(), message: 'First organisms materialized', type: 'birth' },
    { id: 'event-init-3', timestamp: formatTime(), message: 'Neural network established', type: 'research' },
    { id: 'event-init-4', timestamp: formatTime(), message: 'Primary leader emerged', type: 'leader' },
    { id: 'event-init-5', timestamp: formatTime(), message: 'Research colony alpha formed', type: 'colony' },
  ];
}
