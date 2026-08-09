'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Volume2, VolumeX, Trophy, Sparkles, Keyboard } from 'lucide-react';
import { useGameStore, CHARACTER_OPTIONS } from '@/store/useGameStore';
import { playHopSound } from '@/utils/audio';

export function StartScreen() {
  const status = useGameStore((state) => state.status);
  const highScore = useGameStore((state) => state.highScore);
  const character = useGameStore((state) => state.character);
  const setCharacter = useGameStore((state) => state.setCharacter);
  const startGame = useGameStore((state) => state.startGame);
  const soundEnabled = useGameStore((state) => state.soundEnabled);
  const toggleSound = useGameStore((state) => state.toggleSound);
  const initStore = useGameStore((state) => state.initStore);

  useEffect(() => {
    initStore();
  }, [initStore]);

  if (status !== 'start') return null;

  const handleStart = () => {
    playHopSound(soundEnabled);
    startGame();
  };

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="w-full max-w-md glass-panel rounded-3xl p-6 md:p-8 flex flex-col items-center text-center shadow-2xl relative overflow-hidden"
      >
        {/* Decorative ambient background glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Mute toggle button in corner */}
        <button
          onClick={toggleSound}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-800/60 hover:bg-slate-700/80 text-slate-300 transition-colors border border-white/10"
          title={soundEnabled ? 'Mute Sound' : 'Enable Sound'}
        >
          {soundEnabled ? <Volume2 className="w-5 h-5 text-emerald-400" /> : <VolumeX className="w-5 h-5 text-slate-400" />}
        </button>

        {/* Title */}
        <div className="flex items-center gap-2 mb-1">
          <span className="text-3xl">🐔</span>
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
            CROSS ROAD
          </h1>
          <span className="text-3xl">🚗</span>
        </div>
        <p className="text-sm text-slate-400 font-medium mb-6">3D Endless Runner Web Game</p>

        {/* High Score Badge */}
        {highScore > 0 && (
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 mb-6 text-sm font-semibold">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Best Distance: {highScore} steps</span>
          </div>
        )}

        {/* Character Selector */}
        <div className="w-full mb-6">
          <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3 flex items-center justify-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Select Runner
          </p>
          <div className="grid grid-cols-4 gap-2.5">
            {CHARACTER_OPTIONS.map((char) => {
              const isSelected = character.id === char.id;
              return (
                <button
                  key={char.id}
                  onClick={() => setCharacter(char.id)}
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all ${
                    isSelected
                      ? 'bg-emerald-500/20 border-emerald-400 text-white shadow-lg glow-emerald scale-105'
                      : 'bg-slate-800/40 border-white/5 text-slate-400 hover:bg-slate-800/80 hover:text-slate-200'
                  }`}
                >
                  <span className="text-2xl mb-1">{char.icon}</span>
                  <span className="text-xs font-medium">{char.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Control hints */}
        <div className="w-full bg-slate-900/60 rounded-2xl p-3.5 mb-6 border border-white/5 text-xs text-slate-400 flex items-center justify-center gap-3">
          <Keyboard className="w-4 h-4 text-slate-300" />
          <span>Use <b>Arrow Keys</b> or <b>WASD</b> / On-Screen Controls</span>
        </div>

        {/* Play Button CTA */}
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleStart}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-lg shadow-xl shadow-emerald-950/40 flex items-center justify-center gap-2.5 cursor-pointer border border-emerald-300/30"
        >
          <Play className="w-6 h-6 fill-current" />
          START RUNNING
        </motion.button>
      </motion.div>
    </div>
  );
}
