'use client';

import dynamic from 'next/dynamic';
import { StartScreen } from '@/components/ui/StartScreen';
import { HUD } from '@/components/ui/HUD';
import { GameOverModal } from '@/components/ui/GameOverModal';

// Dynamic import for WebGL Canvas to prevent SSR hydration mismatches
const GameCanvas = dynamic(() => import('@/components/game/GameCanvas'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-slate-950 text-slate-400">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
        <span className="text-sm font-semibold tracking-wider uppercase">Loading 3D Canvas...</span>
      </div>
    </div>
  ),
});

export default function Home() {
  return (
    <main className="relative w-screen h-screen overflow-hidden bg-slate-950 select-none">
      {/* 3D WebGL Canvas Layer */}
      <GameCanvas />

      {/* Retro Arcade Scanline overlay */}
      <div className="scanlines absolute inset-0 z-10 pointer-events-none" />

      {/* Motion UI Overlay Components */}
      <StartScreen />
      <HUD />
      <GameOverModal />
    </main>
  );
}
