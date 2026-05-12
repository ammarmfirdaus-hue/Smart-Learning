'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '@/lib/store';
import { getIcon } from '@/lib/iconMap';
import StudyIcon from '@/lib/iconMap';
import ProgressRing from '@/components/ProgressRing';
import { weeklyXpData, monthlyProgressData } from '@/lib/mockData';
import {
  Flame, Zap, Target, BookOpen, Trophy, Calendar, TrendingUp, Award, RotateCcw,
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  BarChart, Bar,
} from 'recharts';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.4 } }),
};

export default function ProfilePage() {
  const { state, dispatch } = useApp();
  const { profile, achievements, goals } = state;
  const xpProgress = profile.xpToNext > 0 ? (profile.xp / profile.xpToNext) * 100 : 0;
  const unlockedBadges = achievements.filter(a => a.unlocked);
  const AvatarIcon = getIcon(profile.avatarIcon);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="w-full pt-16 lg:pt-6 pb-24 lg:pb-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div initial="hidden" animate="visible" className="space-y-6 relative z-10">
        {/* Profile card */}
        <motion.div
          variants={fadeUp} custom={0}
          className="relative overflow-hidden rounded-3xl p-6 md:p-8 text-white"
          style={{ background: 'linear-gradient(135deg, #5c7cfa 0%, #845ef7 50%, #f06595 100%)' }}
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 right-8 w-40 h-40 rounded-full bg-white animate-float" />
            <div className="absolute bottom-4 left-10 w-28 h-28 rounded-full bg-white animate-float" style={{ animationDelay: '2s' }} />
          </div>
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-3xl bg-white/20 backdrop-blur flex items-center justify-center border-4 border-white/30" style={{ background: `${profile.avatarColor}80` }}>
              <AvatarIcon className="w-12 h-12 md:w-14 md:h-14 text-white" />
            </div>
            <div className="text-center md:text-left flex-1">
              <h1 className="font-heading text-3xl font-extrabold">{profile.name}</h1>
              <p className="text-white/70 text-sm mt-1">Level {profile.level} Scholar — {profile.grade} — Joined {profile.joinDate}</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-3">
                <span className="flex items-center gap-1.5 bg-white/15 rounded-full px-3 py-1.5 text-sm backdrop-blur-sm">
                  <Flame className="w-4 h-4 text-orange-300" /> {profile.streak} streak
                </span>
                <span className="flex items-center gap-1.5 bg-white/15 rounded-full px-3 py-1.5 text-sm backdrop-blur-sm">
                  <Zap className="w-4 h-4 text-yellow-300" /> {profile.xp} XP
                </span>
                <span className="flex items-center gap-1.5 bg-white/15 rounded-full px-3 py-1.5 text-sm backdrop-blur-sm">
                  <Trophy className="w-4 h-4 text-yellow-300" /> {unlockedBadges.length} badges
                </span>
              </div>
            </div>
            <ProgressRing progress={xpProgress} size={100} strokeWidth={8} color="#ffffff" bgColor="rgba(255,255,255,0.2)">
              <div className="text-center">
                <p className="text-xl font-extrabold text-white">{profile.level}</p>
                <p className="text-[10px] text-white/60">LEVEL</p>
              </div>
            </ProgressRing>
          </div>
        </motion.div>

        {/* Stats grid */}
        <motion.div variants={fadeUp} custom={1} className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: <Flame className="w-5 h-5 text-orange-500" />, v: `${profile.streak} Days`, l: 'Current Streak', bg: 'card-tint-peach' },
            { icon: <BookOpen className="w-5 h-5 text-primary-500" />, v: `${profile.totalStudyHours}h`, l: 'Study Hours', bg: 'card-tint-blue' },
            { icon: <Target className="w-5 h-5 text-green-500" />, v: `${profile.completedGoals}/${profile.totalGoals}`, l: 'Goals Done', bg: 'card-tint-mint' },
            { icon: <Award className="w-5 h-5 text-violet-500" />, v: `${profile.completedMissions}`, l: 'Missions Done', bg: 'card-tint-violet' },
          ].map((s, i) => (
            <div key={i} className={`stat-card ${s.bg} rounded-2xl`}>
              <div className="w-10 h-10 rounded-xl bg-white/80 shadow-sm flex items-center justify-center flex-shrink-0">{s.icon}</div>
              <div><p className="text-lg font-bold text-gray-800">{s.v}</p><p className="text-xs text-gray-400">{s.l}</p></div>
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* XP trend */}
          <motion.div variants={fadeUp} custom={2} className="bg-white/90 backdrop-blur rounded-2xl p-5 border border-gray-50 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-primary-500" />
              <h2 className="font-heading font-bold text-gray-800">XP Trend</h2>
            </div>
            <div className="h-48">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weeklyXpData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3c4' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3c4' }} />
                    <Tooltip contentStyle={{ background: 'white', border: 'none', borderRadius: 12, boxShadow: '0 4px 16px rgba(0,0,0,0.1)', fontSize: 12 }} />
                    <defs>
                      <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#5c7cfa" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#5c7cfa" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="xp" stroke="#5c7cfa" strokeWidth={2.5} fill="url(#areaGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="w-full h-full bg-gray-50 rounded-xl animate-pulse" />
              )}
            </div>
          </motion.div>

          {/* Monthly progress */}
          <motion.div variants={fadeUp} custom={3} className="bg-white/90 backdrop-blur rounded-2xl p-5 border border-gray-50 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-violet-500" />
              <h2 className="font-heading font-bold text-gray-800">Monthly Activity</h2>
            </div>
            <div className="h-48">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyProgressData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3c4' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3c4' }} />
                    <Tooltip contentStyle={{ background: 'white', border: 'none', borderRadius: 12, boxShadow: '0 4px 16px rgba(0,0,0,0.1)', fontSize: 12 }} />
                    <Bar dataKey="missions" fill="#5c7cfa" radius={[6, 6, 0, 0]} name="Missions" />
                    <Bar dataKey="goals" fill="#845ef7" radius={[6, 6, 0, 0]} name="Goals" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="w-full h-full bg-gray-50 rounded-xl animate-pulse" />
              )}
            </div>
          </motion.div>
        </div>

        {/* Badges collection */}
        <motion.div variants={fadeUp} custom={4} className="bg-white/90 backdrop-blur rounded-2xl p-5 border border-gray-50 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-bold text-gray-800 flex items-center gap-2"><Trophy className="w-5 h-5 text-orange-500" /> My Badges</h2>
            <span className="text-xs font-bold text-primary-500 bg-primary-50 px-3 py-1 rounded-full">{unlockedBadges.length} collected</span>
          </div>
          {unlockedBadges.length > 0 ? (
            <div className="flex flex-wrap gap-3">
              {unlockedBadges.map(a => (
                <motion.div key={a.id} whileHover={{ scale: 1.1, rotate: 5 }} className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm border border-gray-50" style={{ background: `${a.color}15` }} title={a.title}>
                  <StudyIcon name={a.icon} className="w-7 h-7" style={{ color: a.color }} />
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 flex items-center gap-1"><Target className="w-4 h-4" /> Complete missions and goals to earn badges!</p>
          )}
        </motion.div>

        {/* Learning journey */}
        <motion.div variants={fadeUp} custom={5} className="card-tint-lavender rounded-2xl p-5">
          <h2 className="font-heading font-bold text-gray-800 mb-3 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-violet-500" /> Your Learning Journey</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {goals.map(g => (
              <div key={g.id} className="bg-white/80 rounded-xl p-3 text-center">
                <div className="w-10 h-10 rounded-xl mx-auto flex items-center justify-center" style={{ background: `${g.color}20` }}>
                  <StudyIcon name={g.icon} className="w-5 h-5" style={{ color: g.color }} />
                </div>
                <p className="text-xs font-semibold text-gray-700 mt-2 truncate">{g.title}</p>
                <p className="text-[10px] font-bold mt-1" style={{ color: g.color }}>{g.progress}%</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Reset app */}
        <motion.div variants={fadeUp} custom={6} className="text-center">
          <button onClick={() => { if (confirm('Reset all progress? This cannot be undone.')) dispatch({ type: 'RESET_APP' }); }} className="text-xs text-gray-400 hover:text-red-400 transition-colors flex items-center gap-1 mx-auto">
            <RotateCcw className="w-3 h-3" /> Reset App Data
          </button>
        </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
