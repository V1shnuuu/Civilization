'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BootParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  targetX: number;
  targetY: number;
}

interface BootSequenceProps {
  onComplete: () => void;
}

const STAGES = [
  { text: 'Initializing Digital Matter...', particles: 1, delay: 1500 },
  { text: 'Initializing Digital Matter...', particles: 2, delay: 1200 },
  { text: 'Assembling Molecular Structures...', particles: 5, delay: 1200 },
  { text: 'Forming Neural Pathways...', particles: 20, delay: 1500 },
  { text: 'Generating Consciousness Grid...', particles: 60, delay: 2000 },
  { text: 'Establishing Collective Intelligence...', particles: 100, delay: 2000 },
  { text: 'Civilization Achieved Consciousness', particles: 100, delay: 2500 },
];

export function BootSequence({ onComplete }: BootSequenceProps) {
  const [stageIndex, setStageIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<BootParticle[]>([]);
  const animFrameRef = useRef<number>(0);

  const currentStage = STAGES[stageIndex];

  // Progress through stages
  useEffect(() => {
    if (stageIndex >= STAGES.length) return;

    const timer = setTimeout(() => {
      if (stageIndex < STAGES.length - 1) {
        setStageIndex(prev => prev + 1);
      } else {
        // Final stage — fade out
        setTimeout(() => {
          setIsVisible(false);
          setTimeout(onComplete, 800);
        }, 1500);
      }
    }, currentStage.delay);

    return () => clearTimeout(timer);
  }, [stageIndex, currentStage.delay, onComplete]);

  // Canvas animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth * window.devicePixelRatio;
      canvas.height = window.innerHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resize();
    window.addEventListener('resize', resize);

    return () => window.removeEventListener('resize', resize);
  }, []);

  // Update particles when stage changes
  useEffect(() => {
    const targetCount = currentStage.particles;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const cx = w / 2;
    const cy = h / 2;

    while (particlesRef.current.length < targetCount) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * Math.min(w, h) * 0.3 + 50;
      particlesRef.current.push({
        x: cx + Math.cos(angle) * radius * 2,
        y: cy + Math.sin(angle) * radius * 2,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2.5 + 1,
        opacity: 0,
        targetX: cx + Math.cos(angle) * radius,
        targetY: cy + Math.sin(angle) * radius,
      });
    }
  }, [stageIndex, currentStage.particles]);

  // Render loop
  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = window.innerWidth;
    const h = window.innerHeight;

    ctx.clearRect(0, 0, w, h);

    const particles = particlesRef.current;
    const isLateStage = stageIndex >= 5;

    // Update and draw particles
    for (const p of particles) {
      // Ease toward target
      p.x += (p.targetX - p.x) * 0.02 + p.vx;
      p.y += (p.targetY - p.y) * 0.02 + p.vy;
      p.opacity = Math.min(1, p.opacity + 0.02);

      // Gentle drift
      p.targetX += (Math.random() - 0.5) * 0.5;
      p.targetY += (Math.random() - 0.5) * 0.5;

      // Draw glow
      const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 6);
      gradient.addColorStop(0, `rgba(59, 130, 246, ${p.opacity * 0.6})`);
      gradient.addColorStop(0.4, `rgba(139, 92, 246, ${p.opacity * 0.3})`);
      gradient.addColorStop(1, 'rgba(59, 130, 246, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 6, 0, Math.PI * 2);
      ctx.fill();

      // Draw core
      ctx.fillStyle = `rgba(200, 220, 255, ${p.opacity * 0.9})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw connections in later stages
    if (isLateStage && particles.length > 5) {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            const opacity = (1 - dist / 150) * 0.2 * particles[i].opacity * particles[j].opacity;
            ctx.strokeStyle = `rgba(59, 130, 246, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    }

    animFrameRef.current = requestAnimationFrame(render);
  }, [stageIndex]);

  useEffect(() => {
    animFrameRef.current = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [render]);

  const isFinalStage = stageIndex === STAGES.length - 1;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-50 bg-[#050505] flex items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
          />

          {/* Stage text */}
          <AnimatePresence mode="wait">
            <motion.div
              key={stageIndex}
              className="relative z-10 text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
            >
              <p className={`
                font-mono tracking-wider
                ${isFinalStage
                  ? 'text-xl md:text-2xl text-blue-400 glow-text font-semibold'
                  : 'text-sm md:text-base text-white/50'
                }
              `}>
                {currentStage.text}
              </p>

              {!isFinalStage && (
                <motion.div
                  className="mt-4 flex items-center justify-center gap-1"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <div className="w-1 h-1 rounded-full bg-blue-500/50" />
                  <div className="w-1 h-1 rounded-full bg-blue-500/30" />
                  <div className="w-1 h-1 rounded-full bg-blue-500/50" />
                </motion.div>
              )}

              {/* Particle count indicator */}
              <motion.p
                className="mt-3 text-xs font-mono text-white/20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {currentStage.particles} {currentStage.particles === 1 ? 'entity' : 'entities'}
              </motion.p>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
