'use client';

import { motion } from 'framer-motion';
import { Achievement } from '@/lib/mockData';
import StudyIcon from '@/lib/iconMap';
import { Lock, Check } from 'lucide-react';

interface BadgeCardProps {
  achievement: Achievement;
  index?: number;
}

const rarityGlow: Record<string, string> = {
  common: '0 0 20px rgba(92,124,250,0.2)',
  rare: '0 0 20px rgba(240,101,149,0.25)',
  epic: '0 0 24px rgba(132,94,247,0.3)',
  legendary: '0 0 28px rgba(255,212,59,0.4)',
};

const rarityLabel: Record<string, string> = {
  common: 'Common',
  rare: 'Rare',
  epic: 'Epic',
  legendary: 'Legendary',
};

const rarityColors: Record<string, string> = {
  common: '#5c7cfa',
  rare: '#f06595',
  epic: '#845ef7',
  legendary: '#ffd43b',
};

export default function BadgeCard({ achievement, index = 0 }: BadgeCardProps) {
  const progressPercent = (achievement.progress / achievement.maxProgress) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className={`relative bg-white rounded-2xl p-5 border transition-all duration-300 ${
        achievement.unlocked ? 'border-transparent' : 'border-gray-100'
      }`}
      style={{
        boxShadow: achievement.unlocked ? rarityGlow[achievement.rarity] : '0 2px 12px rgba(0,0,0,0.04)',
      }}
    >
      {/* Rarity indicator */}
      <div
        className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
        style={{
          background: achievement.unlocked ? `${rarityColors[achievement.rarity]}20` : '#f1f3f9',
          color: achievement.unlocked ? rarityColors[achievement.rarity] : '#9ca3c4',
        }}
      >
        {rarityLabel[achievement.rarity]}
      </div>

      {/* Icon */}
      <div className="mb-3">
        {achievement.unlocked ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, delay: index * 0.05 + 0.2 }}
            className="w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{ background: `${achievement.color}20` }}
          >
            <StudyIcon
              name={achievement.icon}
              className="w-7 h-7"
              style={{ color: achievement.color }}
            />
          </motion.div>
        ) : (
          <div className="relative w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center">
            <StudyIcon
              name={achievement.icon}
              className="w-7 h-7 text-gray-300"
            />
            <Lock className="absolute -bottom-1 -right-1 w-5 h-5 text-gray-400 bg-white rounded-full p-0.5" />
          </div>
        )}
      </div>

      {/* Title & description */}
      <h4 className={`font-bold text-sm mb-1 ${achievement.unlocked ? 'text-gray-800' : 'text-gray-400'}`}>
        {achievement.title}
      </h4>
      <p className={`text-xs mb-3 ${achievement.unlocked ? 'text-gray-500' : 'text-gray-300'}`}>
        {achievement.description}
      </p>

      {/* Progress bar */}
      {!achievement.unlocked && (
        <div>
          <div className="flex justify-between text-[10px] mb-1">
            <span className="text-gray-400">Progress</span>
            <span className="font-semibold text-gray-500">
              {achievement.progress}/{achievement.maxProgress}
            </span>
          </div>
          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: achievement.color }}
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(progressPercent, 100)}%` }}
              transition={{ duration: 0.8, delay: index * 0.05 + 0.3 }}
            />
          </div>
        </div>
      )}

      {achievement.unlocked && (
        <div className="flex items-center gap-1 text-[11px] font-semibold" style={{ color: achievement.color }}>
          <Check className="w-3.5 h-3.5" /> Unlocked!
        </div>
      )}
    </motion.div>
  );
}
