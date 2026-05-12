'use client';

import { motion } from 'framer-motion';
import { Mission } from '@/lib/mockData';
import StudyIcon from '@/lib/iconMap';
import { Check, Sparkles } from 'lucide-react';

interface MissionCardProps {
  mission: Mission;
  onComplete: (id: string) => void;
  index?: number;
}

const typeBadge: Record<string, { bg: string; text: string; label: string }> = {
  daily: { bg: '#dbe4ff', text: '#4263eb', label: 'Daily' },
  weekly: { bg: '#fff3e0', text: '#f57c00', label: 'Weekly' },
  bonus: { bg: '#f5f3ff', text: '#845ef7', label: 'Bonus' },
};

export default function MissionCard({ mission, onComplete, index = 0 }: MissionCardProps) {
  const badge = typeBadge[mission.type];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      whileHover={{ x: 4 }}
      className={`relative rounded-2xl p-4 border transition-all duration-300 flex items-center gap-4 ${
        mission.completed
          ? 'border-green-200 bg-gradient-to-r from-green-50 to-emerald-50/50'
          : 'border-gray-100 bg-white hover:shadow-md hover:border-primary-200'
      }`}
    >
      {/* Icon */}
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
          mission.completed ? 'bg-green-100' : 'bg-primary-50'
        }`}
      >
        {mission.completed ? (
          <Check className="w-6 h-6 text-green-500" />
        ) : (
          <StudyIcon
            name={mission.icon}
            className={`w-6 h-6 ${mission.completed ? 'text-green-500' : 'text-primary-500'}`}
          />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <h4
            className={`font-semibold text-sm truncate ${
              mission.completed ? 'text-green-700 line-through' : 'text-gray-800'
            }`}
          >
            {mission.title}
          </h4>
          <span
            className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase flex-shrink-0"
            style={{ background: badge.bg, color: badge.text }}
          >
            {badge.label}
          </span>
        </div>
        <p className={`text-xs ${mission.completed ? 'text-green-500' : 'text-gray-400'}`}>
          {mission.description}
        </p>
      </div>

      {/* XP & Action */}
      <div className="flex flex-col items-end gap-2 flex-shrink-0">
        <span className={`text-xs font-bold ${mission.completed ? 'text-green-600' : 'text-primary-500'}`}>
          +{mission.xpReward} XP
        </span>
        {!mission.completed ? (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onComplete(mission.id)}
            className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white shadow-lg shadow-primary-500/30"
          >
            <Check className="w-4 h-4" />
          </motion.button>
        ) : (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="flex items-center gap-1 text-green-500"
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-[10px] font-bold">Done!</span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
