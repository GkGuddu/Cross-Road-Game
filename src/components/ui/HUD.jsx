'use client';

import React from 'react';
import { Volume2, VolumeX, Trophy, ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { useGameStore, queueMove } from '@/store/useGameStore';
import { useMapStore } from '@/store/useMapStore';

export function HUD() {
  const status = useGameStore((state) => state.status);
  const score = useGameStore((state) => state.score);
  const highScore = useGameStore((state) => state.highScore);
  const soundEnabled = useGameStore((state) => state.soundEnabled);
  const toggleSound = useGameStore((state) => state.toggleSound);

  if (status !== 'running') return null;

  const handleControlClick = (dir) => {
    const mapRows = useMapStore.getState().rows;
    queueMove(dir, mapRows);
  };

  return (
    <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-4 md:p-6">
      {/* Top HUD Bar */}
      <div className="flex items-center justify-between w-full max-w-4xl mx-auto">
        {/* Score Counter */}
        <div className="glass-panel px-5 py-2.5 rounded-2xl flex items-center gap-3 border border-white/10 pointer-events-auto shadow-lg">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">Score</span>
            <span className="text-3xl font-black text-white leading-none">{score}</span>
          </div>
        </div>

        {/* High Score & Sound Controls */}
        <div className="flex items-center gap-3 pointer-events-auto">
          {highScore > 0 && (
            <div className="glass-panel px-4 py-2 rounded-2xl flex items-center gap-2 border border-amber-500/20 text-amber-300 shadow-lg hidden sm:flex">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-semibold">Best: {highScore}</span>
            </div>
          )}

          <button
            onClick={toggleSound}
            className="glass-panel p-3 rounded-2xl text-slate-200 hover:text-white transition-colors border border-white/10 shadow-lg pointer-events-auto"
            title={soundEnabled ? 'Mute Sound' : 'Enable Sound'}
          >
            {soundEnabled ? <Volume2 className="w-5 h-5 text-emerald-400" /> : <VolumeX className="w-5 h-5 text-slate-400" />}
          </button>
        </div>
      </div>

      {/* On-screen Mobile & Touch D-Pad Controls */}
      <div className="w-full max-w-xs mx-auto pb-4 pointer-events-auto">
        <div className="grid grid-cols-3 gap-2 place-items-center">
          <div />
          <button
            onClick={() => handleControlClick('forward')}
            className="w-14 h-14 rounded-2xl glass-card border border-white/20 active:scale-95 transition-transform flex items-center justify-center text-emerald-400 hover:bg-slate-800/80 shadow-xl"
            aria-label="Move Forward"
          >
            <ChevronUp className="w-8 h-8" />
          </button>
          <div />

          <button
            onClick={() => handleControlClick('left')}
            className="w-14 h-14 rounded-2xl glass-card border border-white/20 active:scale-95 transition-transform flex items-center justify-center text-emerald-400 hover:bg-slate-800/80 shadow-xl"
            aria-label="Move Left"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button
            onClick={() => handleControlClick('backward')}
            className="w-14 h-14 rounded-2xl glass-card border border-white/20 active:scale-95 transition-transform flex items-center justify-center text-emerald-400 hover:bg-slate-800/80 shadow-xl"
            aria-label="Move Backward"
          >
            <ChevronDown className="w-8 h-8" />
          </button>
          <button
            onClick={() => handleControlClick('right')}
            className="w-14 h-14 rounded-2xl glass-card border border-white/20 active:scale-95 transition-transform flex items-center justify-center text-emerald-400 hover:bg-slate-800/80 shadow-xl"
            aria-label="Move Right"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>
      </div>
    </div>
  );
}
