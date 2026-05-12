'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useApp } from '@/lib/store';
import { motivationalMessages, weeklyXpData } from '@/lib/mockData';
import { getIcon } from '@/lib/iconMap';
import StudyIcon from '@/lib/iconMap';
import ProgressRing from '@/components/ProgressRing';
import MissionCard from '@/components/MissionCard';
import {
  Flame, Zap, Target, Trophy, Map, Timer, Star,
  ArrowRight, TrendingUp, Calendar, BookOpen, Swords,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.4 },
  }),
};

export default function DashboardPage() {
  const { state, dispatch } = useApp();
  const { profile, goals, missions } = state;

  const AvatarIcon = getIcon(profile.avatarIcon);

  const [motivMsg, setMotivMsg] = useState('Keep up the good work!');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setMotivMsg(motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)]);
  }, []);

  const dailyMissions = missions.filter(m => m.type === 'daily');
  const completedDaily = dailyMissions.filter(m => m.completed).length;
  const dailyProgress = dailyMissions.length > 0 ? (completedDaily / dailyMissions.length) * 100 : 0;
  const xpProgress = profile.xpToNext > 0 ? (profile.xp / profile.xpToNext) * 100 : 0;
  const activeGoal = goals.find(g => g.progress < 100) || goals[0];

  const quickCards = [
    { href: '/roadmap', icon: Map, label: 'Roadmap', desc: 'Continue learning', color: '#20c997', bg: '#c3fae8' },
    { href: '/achievements', icon: Trophy, label: 'Achievements', desc: `${state.achievements.filter(a => a.unlocked).length} unlocked`, color: '#ff9800', bg: '#fff3e0' },
    { href: '/focus', icon: Timer, label: 'Focus Mode', desc: 'Start studying', color: '#845ef7', bg: '#e5dbff' },
  ];

  return (
    <main className="w-full pt-16 lg:pt-8 pb-24 lg:pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1440px] w-full mx-auto">
        {/* Decorative bg blobs */}
        <div className="fixed top-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none animate-pulse-soft" style={{ background: `${profile.favoriteSubject === 'math' ? '#5c7cfa' : profile.favoriteSubject === 'tech' ? '#20c997' : profile.favoriteSubject === 'science' ? '#3b5bdb' : '#f06595'}20` }} />
        <div className="fixed bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-3xl pointer-events-none animate-pulse-soft" style={{ animationDelay: '1s', background: `${profile.favoriteSubject === 'math' ? '#845ef7' : profile.favoriteSubject === 'tech' ? '#10b981' : profile.favoriteSubject === 'science' ? '#4f46e5' : '#f43f5e'}20` }} />

        <motion.div initial="hidden" animate="visible" className="space-y-6 relative z-10">

        {/* Welcome card */}
        <motion.div
          variants={fadeUp} custom={0}
          className="relative overflow-hidden rounded-[2rem] p-6 md:p-10 text-white shadow-xl shadow-primary-500/20 border border-white/20"
          style={{ 
            background: profile.favoriteSubject === 'math' ? 'linear-gradient(135deg, #5c7cfa 0%, #3b5bdb 100%)' :
                        profile.favoriteSubject === 'tech' ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' :
                        profile.favoriteSubject === 'science' ? 'linear-gradient(135deg, #312e81 0%, #4f46e5 100%)' :
                        profile.favoriteSubject === 'language' ? 'linear-gradient(135deg, #845ef7 0%, #6d28d9 100%)' :
                        'linear-gradient(135deg, #5c7cfa 0%, #845ef7 50%, #f06595 100%)'
          }}
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 right-8 w-40 h-40 rounded-full bg-white animate-float" />
            <div className="absolute bottom-4 left-10 w-28 h-28 rounded-full bg-white animate-float" style={{ animationDelay: '2s' }} />
          </div>
          <div className="relative z-10">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-white/20 backdrop-blur">
                  <AvatarIcon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-white/80 text-sm mb-0.5">Welcome back,</p>
                  <h1 className="font-heading text-2xl md:text-3xl font-extrabold">{profile.name}!</h1>
                  <p className="text-white/70 text-sm mt-1">{motivMsg}</p>
                </div>
              </div>
              <div className="hidden md:block">
                <ProgressRing progress={xpProgress} size={80} strokeWidth={7} color="#ffffff" bgColor="rgba(255,255,255,0.2)">
                  <div className="text-center">
                    <p className="text-xs font-bold text-white">Lv.{profile.level}</p>
                  </div>
                </ProgressRing>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 mt-4">
              <div className="flex items-center gap-1.5 bg-white/15 rounded-full px-3 py-1.5 text-sm backdrop-blur-sm">
                <Flame className="w-4 h-4 text-orange-300" />
                <span className="font-bold">{profile.streak} day streak</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/15 rounded-full px-3 py-1.5 text-sm backdrop-blur-sm">
                <Zap className="w-4 h-4 text-yellow-300" />
                <span className="font-bold">{profile.xp}/{profile.xpToNext} XP</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/15 rounded-full px-3 py-1.5 text-sm backdrop-blur-sm">
                <Star className="w-4 h-4 text-yellow-300" />
                <span className="font-bold">Level {profile.level}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div variants={fadeUp} custom={1} className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: <Flame className="w-5 h-5 text-orange-500" />, label: 'Streak', value: `${profile.streak} Days`, bg: 'card-tint-peach' },
            { icon: <Zap className="w-5 h-5 text-primary-500" />, label: 'Total XP', value: profile.xp.toLocaleString(), bg: 'card-tint-blue' },
            { icon: <Target className="w-5 h-5 text-green-500" />, label: 'Active Goals', value: `${goals.filter(g => g.progress < 100).length}`, bg: 'card-tint-mint' },
            { icon: <BookOpen className="w-5 h-5 text-violet-500" />, label: 'Study Hours', value: `${profile.totalStudyHours}h`, bg: 'card-tint-violet' },
          ].map((stat, i) => (
            <motion.div key={i} whileHover={{ y: -3, scale: 1.02 }} className={`stat-card ${stat.bg} rounded-2xl`}>
              <div className="w-10 h-10 rounded-xl bg-white/80 shadow-sm flex items-center justify-center flex-shrink-0">{stat.icon}</div>
              <div>
                <p className="text-lg font-bold text-gray-800">{stat.value}</p>
                <p className="text-xs text-gray-400">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Today's Missions - accent surface */}
            <motion.div variants={fadeUp} custom={2} className="relative bg-gradient-to-br from-[#fffdfa] to-[#fff4e6] rounded-[2rem] p-6 md:p-8 border-2 border-orange-100 shadow-lg shadow-orange-500/10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-300/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl gradient-accent flex items-center justify-center">
                    <Swords className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="font-heading font-bold text-gray-800">Today&apos;s Missions</h2>
                </div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                  profile.favoriteSubject === 'math' ? 'text-blue-600 bg-blue-100' :
                  profile.favoriteSubject === 'tech' ? 'text-emerald-600 bg-emerald-100' :
                  profile.favoriteSubject === 'science' ? 'text-indigo-600 bg-indigo-100' :
                  'text-orange-600 bg-orange-100'
                }`}>
                  {completedDaily}/{dailyMissions.length} Done
                </span>
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-gray-400">Daily progress</span>
                  <span className={`font-bold ${
                    profile.favoriteSubject === 'math' ? 'text-blue-600' :
                    profile.favoriteSubject === 'tech' ? 'text-emerald-600' :
                    profile.favoriteSubject === 'science' ? 'text-indigo-600' :
                    'text-orange-600'
                  }`}>{Math.round(dailyProgress)}%</span>
                </div>
                <div className="w-full h-3 bg-white/80 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full rounded-full" 
                    style={{ 
                      background: profile.favoriteSubject === 'math' ? 'linear-gradient(90deg, #5c7cfa, #3b5bdb)' :
                                  profile.favoriteSubject === 'tech' ? 'linear-gradient(90deg, #10b981, #059669)' :
                                  profile.favoriteSubject === 'science' ? 'linear-gradient(90deg, #312e81, #4f46e5)' :
                                  'linear-gradient(135deg, #ff9800 0%, #f06595 100%)'
                    }} 
                    initial={{ width: 0 }} 
                    animate={{ width: `${dailyProgress}%` }} 
                    transition={{ duration: 0.8, ease: 'easeOut' }} 
                  />
                </div>
              </div>

              <div className="space-y-2">
                {dailyMissions.slice(0, 3).map((m, i) => (
                  <MissionCard key={m.id} mission={m} onComplete={(id) => dispatch({ type: 'COMPLETE_MISSION', missionId: id })} index={i} />
                ))}
              </div>

              <Link href="/missions" className="flex items-center gap-1 text-sm font-semibold text-orange-500 mt-4 hover:text-orange-600 transition-colors">
                View all missions <ArrowRight className="w-4 h-4" />
              </Link>
              </div>
            </motion.div>

            {/* Active goal */}
            {activeGoal && (
              <motion.div variants={fadeUp} custom={3} className="bg-gradient-to-br from-white/90 to-blue-50/50 backdrop-blur-xl rounded-[2rem] p-6 md:p-8 border border-white shadow-lg shadow-blue-500/5">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-green-500" />
                    <h2 className="font-heading font-bold text-gray-800">Active Goal</h2>
                  </div>
                  <Link href="/roadmap" className="text-xs font-semibold text-primary-500 hover:text-primary-600">View Roadmap</Link>
                </div>
                <div className="flex items-center gap-4 card-tint-blue rounded-xl p-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${activeGoal.color}20` }}>
                    <StudyIcon name={activeGoal.icon} className="w-6 h-6" style={{ color: activeGoal.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-800 text-sm truncate">{activeGoal.title}</h3>
                    <p className="text-xs text-gray-400">{activeGoal.subject} — {activeGoal.difficulty}</p>
                    <div className="mt-2">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-400">{activeGoal.completedSteps}/{activeGoal.totalSteps} steps</span>
                        <span className="font-bold" style={{ color: activeGoal.color }}>{activeGoal.progress}%</span>
                      </div>
                      <div className="w-full h-2 bg-white rounded-full overflow-hidden">
                        <motion.div className="h-full rounded-full" style={{ background: activeGoal.color }} initial={{ width: 0 }} animate={{ width: `${activeGoal.progress}%` }} transition={{ duration: 0.8 }} />
                      </div>
                    </div>
                  </div>
                  <ProgressRing progress={activeGoal.progress} size={60} strokeWidth={5} color={activeGoal.color}>
                    <span className="text-xs font-bold" style={{ color: activeGoal.color }}>{activeGoal.progress}%</span>
                  </ProgressRing>
                </div>
              </motion.div>
            )}

            {/* XP Chart */}
            <motion.div variants={fadeUp} custom={4} className="bg-gradient-to-br from-white/90 to-violet-50/30 backdrop-blur-xl rounded-[2rem] p-6 md:p-8 border border-white shadow-lg shadow-violet-500/5">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-5 h-5 text-primary-500" />
                <h2 className="font-heading font-bold text-gray-800">Weekly XP</h2>
              </div>
              <div className="h-48">
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyXpData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3c4' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3c4' }} />
                      <Tooltip contentStyle={{ background: 'white', border: 'none', borderRadius: 12, boxShadow: '0 4px 16px rgba(0,0,0,0.1)', fontSize: 12 }} />
                      <Bar dataKey="xp" fill="url(#barGradient)" radius={[8, 8, 0, 0]} />
                      <defs>
                        <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#5c7cfa" />
                          <stop offset="100%" stopColor="#845ef7" />
                        </linearGradient>
                      </defs>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="w-full h-full bg-gray-50 rounded-xl animate-pulse" />
                )}
              </div>
            </motion.div>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {/* Level progress */}
            <motion.div variants={fadeUp} custom={2} className="bg-gradient-to-b from-white/90 to-indigo-50/50 backdrop-blur-xl rounded-[2rem] p-6 md:p-8 border border-white shadow-lg shadow-primary-500/5 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-300/10 rounded-full blur-2xl pointer-events-none" />
              <div className="relative z-10">
                <h3 className="font-heading font-extrabold text-xl text-gray-800 mb-6">Level Progress</h3>
              <ProgressRing progress={xpProgress} size={130} strokeWidth={10} color="#5c7cfa">
                <div className="text-center">
                  <p className="text-2xl font-extrabold text-primary-600">{profile.level}</p>
                  <p className="text-[10px] text-gray-400">LEVEL</p>
                </div>
              </ProgressRing>
              <p className="text-sm text-gray-500 mt-3">
                <span className="font-bold text-primary-600">{profile.xp}</span>
                <span className="text-gray-400"> / {profile.xpToNext} XP</span>
              </p>
              <p className="text-sm font-medium text-gray-400 mt-1">{profile.xpToNext - profile.xp} XP to next level</p>
              </div>
            </motion.div>

            {/* Quick access */}
            <motion.div variants={fadeUp} custom={3} className="space-y-3">
              <h3 className="font-heading font-bold text-gray-800 px-1">Quick Access</h3>
              {quickCards.map((card, i) => {
                const Icon = card.icon;
                return (
                  <Link key={i} href={card.href}>
                    <motion.div whileHover={{ x: 4, scale: 1.01 }} className="flex items-center gap-4 bg-white/80 backdrop-blur-md rounded-2xl p-4 border border-white shadow-sm hover:shadow-lg transition-all cursor-pointer">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-inner" style={{ background: card.bg }}>
                        <Icon className="w-6 h-6" style={{ color: card.color }} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-gray-800">{card.label}</p>
                        <p className="text-xs text-gray-400">{card.desc}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-300" />
                    </motion.div>
                  </Link>
                );
              })}
            </motion.div>

            {/* Streak highlight */}
            <motion.div variants={fadeUp} custom={4} className="relative overflow-hidden rounded-[2rem] p-6 md:p-8 text-white shadow-xl shadow-orange-500/20" style={{ background: 'linear-gradient(135deg, #ff9800, #f06595)' }}>
              <div className="absolute -top-4 -right-4 opacity-20 transform rotate-12">
                <Flame className="w-24 h-24" />
              </div>
              <div className="relative z-10">
                <p className="text-sm text-white/80">Current Streak</p>
                <p className="text-4xl font-extrabold mt-1">{profile.streak}</p>
                <p className="text-sm text-white/80">days in a row!</p>
                <p className="text-xs text-white/60 mt-2">
                  {profile.streak >= 7 ? "You're on fire! Keep going!" : "Build your streak day by day!"}
                </p>
              </div>
            </motion.div>

            {/* All goals mini */}
            <motion.div variants={fadeUp} custom={5} className="bg-gradient-to-br from-white/90 to-gray-50/50 backdrop-blur-xl rounded-[2rem] p-6 border border-white shadow-lg shadow-gray-500/5">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-heading font-extrabold text-gray-800 text-lg">All Goals</h3>
                <Link href="/goals" className="text-sm text-primary-500 font-bold hover:text-primary-600 transition-colors bg-primary-50 px-3 py-1 rounded-full">View All</Link>
              </div>
              <div className="space-y-3">
                {goals.slice(0, 3).map(g => (
                  <div key={g.id} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${g.color}20` }}>
                      <StudyIcon name={g.icon} className="w-4 h-4" style={{ color: g.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-700 truncate">{g.title}</p>
                      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden mt-1">
                        <div className="h-full rounded-full" style={{ background: g.color, width: `${g.progress}%` }} />
                      </div>
                    </div>
                    <span className="text-[10px] font-bold" style={{ color: g.color }}>{g.progress}%</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
        </motion.div>
      </div>
    </main>
  );
}
