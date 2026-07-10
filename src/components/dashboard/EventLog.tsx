'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X, Minus } from 'lucide-react';
import { EVENT_COLORS } from '@/lib/constants';
import type { TimelineEvent } from '@/types';

interface EventLogProps {
  events: TimelineEvent[];
}

export function EventLog({ events }: EventLogProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current && !isMinimized) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [events, isMinimized]);

  if (!isOpen) {
    return (
      <motion.button
        className="fixed bottom-20 right-6 z-40 p-3 rounded-xl glass-card cursor-pointer"
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Terminal className="w-4 h-4 text-white/50" />
      </motion.button>
    );
  }

  return (
    <motion.div
      className="fixed bottom-20 right-6 z-40 w-96 max-w-[calc(100vw-3rem)]"
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="glass-card overflow-hidden" style={{
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
      }}>
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.06]">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-xs font-semibold text-white/60 tracking-wider uppercase">
              Event Log
            </span>
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-emerald-500"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="p-1 rounded hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              <Minus className="w-3 h-3 text-white/30" />
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              <X className="w-3 h-3 text-white/30" />
            </button>
          </div>
        </div>

        {/* Body */}
        <AnimatePresence>
          {!isMinimized && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: 240 }}
              exit={{ height: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div
                ref={scrollRef}
                className="h-[240px] overflow-y-auto p-3 space-y-0.5 terminal-text"
              >
                <AnimatePresence initial={false}>
                  {events.map((event) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-start gap-2 py-0.5"
                    >
                      <span className="text-white/15 flex-shrink-0 select-none">›</span>
                      <span className="text-white/20 flex-shrink-0">{event.timestamp}</span>
                      <span
                        className="flex-1"
                        style={{ color: `${EVENT_COLORS[event.type] || EVENT_COLORS.general}cc` }}
                      >
                        {event.message}
                      </span>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {/* Blinking cursor */}
                <motion.span
                  className="inline-block w-2 h-3.5 bg-emerald-500/50 ml-2"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
