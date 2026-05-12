'use client';

import { motion } from 'framer-motion';
import { useApp } from '@/lib/store';
import MissionCard from '@/components/MissionCard';
import { Swords, Flame, Star, RotateCcw, Zap, Trophy, Sparkles } from 'lucide-react';

export default function MissionsPage() {
  const { state, dispatch } = useApp();
  const { missions } = state;

  const daily = missions.filter(m => m.type === 'daily');
  const weekly = missions.filter(m => m.type === 'weekly');
  const bonus = missions.filter(m => m.type === 'bonus');
  const completedCount = missions.filter(m => m.completed).length;
  const totalXp = missions.filter(m => m.completed).reduce((s, m) => s + m.xpReward, 0);

  return (
    <main className="w-full pt-16 lg:pt-6 pb-24 lg:pb-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 relative z-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading text-2xl md:text-3xl font-extrabold text-gray-900">Missions</h1>
            <p className="text-sm text-gray-400 mt-1">Complete missions to earn XP and grow!</p>
          </div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => dispatch({ type: 'RESET_MISSIONS', missionType: 'all' })} className="btn-secondary flex items-center gap-2 text-sm">
            <RotateCcw className="w-4 h-4" /> Reset All Missions
          </motion.button>
        </div>

        {/* Enhanced Stats Cards */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="card-tint-blue rounded-2xl p-4 border border-gray-50/50">
            <div className="flex items-center justify-between mb-2">
              <Swords className="w-5 h-5 text-primary-500" />
              <span className="text-xs font-bold text-primary-600">{completedCount}/{missions.length}</span>
            </div>
            <p className="text-2xl font-extrabold text-primary-600">{Math.round((completedCount / missions.length) * 100)}%</p>
            <p className="text-xs text-gray-400 mt-1">Completed</p>
          </div>
          <div className="card-tint-mint rounded-2xl p-4 border border-gray-50/50">
            <div className="flex items-center justify-between mb-2">
              <Star className="w-5 h-5 text-green-500" />
              <span className="text-xs font-bold text-green-600">{daily.filter(d => d.completed).length}/{daily.length}</span>
            </div>
            <p className="text-2xl font-extrabold text-green-500">{daily.filter(d => d.completed).length}</p>
            <p className="text-xs text-gray-400 mt-1">Done Today</p>
          </div>
          <div className="card-tint-violet rounded-2xl p-4 border border-gray-50/50">
            <div className="flex items-center justify-between mb-2">
              <Zap className="w-5 h-5 text-violet-500" />
              <span className="text-xs font-bold text-violet-600">+{totalXp}</span>
            </div>
            <p className="text-2xl font-extrabold text-violet-500">{totalXp}</p>
            <p className="text-xs text-gray-400 mt-1">XP Earned</p>
          </div>
          <div className="card-tint-peach rounded-2xl p-4 border border-gray-50/50">
            <div className="flex items-center justify-between mb-2">
              <Flame className="w-5 h-5 text-orange-500" />
              <span className="text-xs font-bold text-orange-600">{state.profile.streak}d</span>
            </div>
            <p className="text-2xl font-extrabold text-orange-500">{state.profile.streak}</p>
            <p className="text-xs text-gray-400 mt-1">Day Streak</p>
          </div>
        </motion.div>

        {/* Daily */}
        <div>
          <h2 className="font-heading font-bold text-gray-800 mb-3 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center">
              <Swords className="w-4 h-4 text-primary-600" />
            </div>
            Daily Missions
          </h2>
          <div className="space-y-3">
            {daily.map((m, i) => (
              <MissionCard key={m.id} mission={m} onComplete={id => dispatch({ type: 'COMPLETE_MISSION', missionId: id })} index={i} />
            ))}
          </div>
        </div>

        {/* Weekly */}
        <div>
          <h2 className="font-heading font-bold text-gray-800 mb-3 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center">
              <Trophy className="w-4 h-4 text-orange-600" />
            </div>
            Weekly Challenges
          </h2>
          <div className="space-y-3">
            {weekly.map((m, i) => (
              <MissionCard key={m.id} mission={m} onComplete={id => dispatch({ type: 'COMPLETE_MISSION', missionId: id })} index={i} />
            ))}
          </div>
        </div>

        {/* Bonus */}
        <div>
          <h2 className="font-heading font-bold text-gray-800 mb-3 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center">
              <Star className="w-4 h-4 text-violet-600" />
            </div>
            Bonus Missions
          </h2>
          <div className="space-y-3">
            {bonus.map((m, i) => (
              <MissionCard key={m.id} mission={m} onComplete={id => dispatch({ type: 'COMPLETE_MISSION', missionId: id })} index={i} />
            ))}
          </div>
        </div>

        {/* All completed */}
        {completedCount === missions.length && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-gradient-to-r from-green-400 to-emerald-500 rounded-2xl p-6 text-center text-white">
            <Sparkles className="w-10 h-10 mx-auto mb-2" />
            <h3 className="font-heading text-xl font-extrabold">All Missions Completed!</h3>
            <p className="text-sm text-white/80 mt-1">You&apos;re a true champion! Come back tomorrow for more!</p>
          </motion.div>
        )}
        </motion.div>
      </div>
    </main>
  );
}
