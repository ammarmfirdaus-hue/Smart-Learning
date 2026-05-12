'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '@/lib/store';
import BadgeCard from '@/components/BadgeCard';
import { Trophy, Lock, Unlock, Filter, Sparkles } from 'lucide-react';

export default function AchievementsPage() {
  const { state } = useApp();
  const { achievements } = state;
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'locked'>('all');

  const unlocked = achievements.filter(a => a.unlocked);
  const locked = achievements.filter(a => !a.unlocked);
  const filtered = filter === 'all' ? achievements : filter === 'unlocked' ? unlocked : locked;

  return (
    <main className="w-full pt-16 lg:pt-6 pb-24 lg:pb-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 relative z-10">
        <div>
          <h1 className="font-heading text-2xl md:text-3xl font-extrabold text-gray-900">Achievements</h1>
          <p className="text-sm text-gray-400 mt-1">Collect badges and celebrate your growth!</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="card-tint-blue rounded-2xl p-4 text-center">
            <Trophy className="w-5 h-5 text-primary-500 mx-auto mb-1" />
            <p className="text-2xl font-extrabold text-primary-600">{achievements.length}</p>
            <p className="text-xs text-gray-400">Total</p>
          </div>
          <div className="card-tint-mint rounded-2xl p-4 text-center">
            <Unlock className="w-5 h-5 text-green-500 mx-auto mb-1" />
            <p className="text-2xl font-extrabold text-green-500">{unlocked.length}</p>
            <p className="text-xs text-gray-400">Unlocked</p>
          </div>
          <div className="card-tint-peach rounded-2xl p-4 text-center">
            <Lock className="w-5 h-5 text-gray-400 mx-auto mb-1" />
            <p className="text-2xl font-extrabold text-gray-400">{locked.length}</p>
            <p className="text-xs text-gray-400">Locked</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="bg-white/90 backdrop-blur rounded-2xl p-5 border border-gray-50 shadow-sm">
          <div className="flex justify-between text-sm mb-2">
            <span className="font-semibold text-gray-700">Collection Progress</span>
            <span className="font-bold text-primary-600">{unlocked.length}/{achievements.length}</span>
          </div>
          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
            <motion.div className="h-full rounded-full gradient-primary" initial={{ width: 0 }} animate={{ width: `${(unlocked.length / achievements.length) * 100}%` }} transition={{ duration: 1 }} />
          </div>
          <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-primary-400" />
            {locked.length > 0 ? `${locked.length} more to collect! Keep going!` : 'All collected! You\'re a legend!'}
          </p>
        </div>

        {/* Filters */}
        <div className="flex gap-2">
          {([['all', 'All', Filter], ['unlocked', 'Unlocked', Unlock], ['locked', 'Locked', Lock]] as const).map(([val, label, Icon]) => (
            <button key={val} onClick={() => setFilter(val as typeof filter)} className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${filter === val ? 'gradient-primary text-white shadow-lg shadow-primary-500/30' : 'bg-white/90 text-gray-500 border border-gray-100 hover:border-gray-200'}`}>
              <Icon className="w-4 h-4" /> {label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((a, i) => (
            <BadgeCard key={a.id} achievement={a} index={i} />
          ))}
        </div>
        </motion.div>
      </div>
    </main>
  );
}
