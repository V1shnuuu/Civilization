'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { EVENT_COLORS } from '@/lib/constants';
import type { TimelineEvent } from '@/types';

interface TimelineProps {
  events: TimelineEvent[];
}

export function Timeline({ events }: TimelineProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [events]);

  return (
    <GlassCard className="p-5 flex-1 flex flex-col min-h-0" delay={0.4}>
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <Clock className="w-4 h-4 text-purple-400" />
        <h3 className="text-xs font-semibold tracking-wider uppercase text-white/60">
          Timeline
        </h3>
        <div className="ml-auto">
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-purple-400"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </div>

      {/* Events */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-1 pr-1 scrollbar-thin"
        style={{ maxHeight: 'calc(100vh - 450px)' }}
      >
        <AnimatePresence initial={false}>
          {events.map((event) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -20, height: 0 }}
              animate={{ opacity: 1, x: 0, height: 'auto' }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="flex items-start gap-3 py-2 px-2 rounded-lg hover:bg-white/[0.02] transition-colors"
            >
              {/* Dot */}
              <div className="mt-1.5 flex-shrink-0">
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: EVENT_COLORS[event.type] || EVENT_COLORS.general }}
                />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="text-xs text-white/60 leading-relaxed truncate">
                  {event.message}
                </p>
              </div>

              {/* Time */}
              <span className="text-[10px] font-mono text-white/20 flex-shrink-0 mt-0.5">
                {event.timestamp}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </GlassCard>
  );
}
