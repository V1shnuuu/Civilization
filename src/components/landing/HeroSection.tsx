'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Sparkles } from 'lucide-react';
import { GlowButton } from '@/components/ui/GlowButton';
import { ParticleField } from '@/components/ui/ParticleField';
import { simulateMission } from '@/lib/simulation/missionSimulator';

export function HeroSection() {
  const [goal, setGoal] = useState('');
  const router = useRouter();

  const handleBegin = () => {
    const mission = goal.trim() || 'Design a climate-resilient smart city';
    // Store mission in sessionStorage for the dashboard
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('genesis-mission', mission);
    }
    simulateMission(mission);
    router.push('/dashboard');
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 aurora-bg" />
      <div className="absolute inset-0 grid-bg" />
      <ParticleField count={40} color="59, 130, 246" speed={0.2} connectDistance={100} />

      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, #050505 70%)',
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center max-w-3xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        {/* Small label */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.03] mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-medium text-white/50 tracking-wider uppercase">
            Genesis Protocol Active
          </span>
        </motion.div>

        {/* Main title */}
        <motion.h1
          className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <span className="bg-gradient-to-b from-white via-white/90 to-white/40 bg-clip-text text-transparent">
            PROJECT
          </span>
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            GENESIS
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg md:text-xl text-white/40 font-light tracking-wide mb-14 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          The world&apos;s first self-evolving digital species.
        </motion.p>

        {/* Goal input */}
        <motion.div
          className="w-full max-w-xl mx-auto mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          <div className="relative group">
            <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-500" />
            <input
              type="text"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="Give your civilization a mission..."
              className="
                w-full px-6 py-5 rounded-2xl
                bg-white/[0.04] border border-white/[0.08]
                text-white/90 text-base placeholder:text-white/25
                focus:outline-none focus:border-white/15 focus:bg-white/[0.06]
                transition-all duration-300
                font-light tracking-wide
              "
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleBegin();
              }}
            />
          </div>
          <p className="mt-3 text-xs text-white/20 font-mono">
            Example: Design a climate-resilient smart city
          </p>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
        >
          <GlowButton onClick={handleBegin} size="lg">
            <Sparkles className="w-5 h-5" />
            Begin Evolution
          </GlowButton>
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
    </div>
  );
}
