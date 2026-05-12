'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/lib/store';
import { PartyPopper } from 'lucide-react';

export default function CelebrationOverlay() {
  const { state, dispatch } = useApp();

  return (
    <AnimatePresence>
      {state.showCelebration && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none"
        >
          {/* Confetti particles */}
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 rounded-full"
              style={{
                background: ['#5c7cfa', '#f06595', '#ffd43b', '#20c997', '#845ef7', '#ff9800'][i % 6],
                left: `${Math.random() * 100}%`,
                top: '50%',
              }}
              initial={{ y: 0, opacity: 1, scale: 1 }}
              animate={{
                y: [0, -200 - Math.random() * 200],
                x: [0, (Math.random() - 0.5) * 300],
                opacity: [1, 0],
                scale: [1, 0.5],
                rotate: [0, Math.random() * 720],
              }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
          ))}

          {/* Message card */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: -20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="bg-white rounded-3xl px-8 py-6 shadow-2xl border border-primary-100 flex items-center gap-4 pointer-events-auto cursor-pointer max-w-sm mx-4"
            onClick={() => dispatch({ type: 'HIDE_CELEBRATION' })}
          >
            <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center flex-shrink-0">
              <PartyPopper className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="font-bold text-gray-800 text-base leading-tight">
                {state.celebrationMessage}
              </p>
              <p className="text-xs text-gray-400 mt-1">Tap to dismiss</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
