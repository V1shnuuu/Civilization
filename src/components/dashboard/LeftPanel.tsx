'use client';

import { MissionCard } from './MissionCard';
import { Timeline } from './Timeline';
import { EventLog } from './EventLog';
import type { Mission, TimelineEvent } from '@/types';

interface LeftPanelProps {
  mission: Mission;
  events: TimelineEvent[];
}

export function LeftPanel({ mission, events }: LeftPanelProps) {
  return (
    <div className="flex flex-col gap-4 h-full min-h-0 p-4">
      <MissionCard mission={mission} />
      <Timeline events={events} />
      <EventLog events={events} />
    </div>
  );
}
