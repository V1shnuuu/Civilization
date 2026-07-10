'use client';

import { useState } from 'react';
import { BootSequence } from '@/components/landing/BootSequence';
import { HeroSection } from '@/components/landing/HeroSection';

export default function Home() {
  const [bootComplete, setBootComplete] = useState(false);

  return (
    <main className="min-h-screen bg-[#050505]">
      {!bootComplete && (
        <BootSequence onComplete={() => setBootComplete(true)} />
      )}
      {bootComplete && <HeroSection />}
    </main>
  );
}
