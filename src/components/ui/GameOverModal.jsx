'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCcw, Trophy, Skull } from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import { useMapStore } from '@/store/useMapStore';
import { playHopSound } from '@/utils/audio';

export function GameOverModal() {
  const status = useGameStore((state) => state.status);
  const score = useGameStore((state) => state.score);
  const highScore = useGameStore((state) => state.highScore);
  const resetGame = useGameStore((state) => state.resetGame);
  const soundEnabled = useGameStore((state) => state.soundEnabled);

  const isNewHighScore = score > 0 && score >= highScore;

  useEffect(() => {
    if (status === 'over' && isNewHighScore) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch (e) {
        // Ignore confetti error if any
      }
    }
  }, [status, isNewHighScore]);

  if (status !== 'over') return null;

  const handleRetry = () => {
    playHopSound(soundEnabled);
    useMapStore.getState().reset();
    resetGame();
  };

  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        className="w-full max-w-md glass-panel rounded-3xl p-6 md:p-8 flex flex-col items-center text-center shadow-2xl relative border border-rose-500/20"
      >
        {/* Header Icon */}
        <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 mb-4 shadow-lg">
          <Skull className="w-8 h-8" />
        </div>

        <h2 className="text-3xl font-extrabold text-white tracking-tight mb-1">GAME OVER</h2>
        <p className="text-sm text-slate-400 mb-6">You got squished by a vehicle!</p>

        {/* Score Card */}
        <div className="w-full bg-slate-900/70 rounded-2xl p-5 mb-6 border border-white/10 flex flex-col gap-3">
          <div className="flex justify-between items-center pb-3 border-b border-white/5">
            <span className="text-sm text-slate-400 font-medium">Distance Traveled</span>
            <span className="text-2xl font-black text-emerald-400">{score} steps</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-400 font-medium flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-amber-400" /> Best Score
            </span>
            <span className="text-lg font-bold text-amber-300">{highScore} steps</span>
          </div>

          {isNewHighScore && (
            <div className="mt-2 py-1.5 bg-amber-500/20 border border-amber-400/40 rounded-xl text-amber-300 font-bold text-xs uppercase tracking-wider animate-pulse">
              🎉 NEW HIGH SCORE!
            </div>
          )}
        </div>

        {/* Play Again Button */}
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleRetry}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-lg shadow-xl shadow-emerald-950/40 flex items-center justify-center gap-2.5 cursor-pointer border border-emerald-300/30"
        >
          <RotateCcw className="w-5 h-5" />
          PLAY AGAIN
        </motion.button>
      </motion.div>
    </div>
  );
}
