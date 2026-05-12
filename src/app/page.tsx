'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/lib/store';
import { subjectCategories, gradeOptions } from '@/lib/mockData';
import { avatarIcons, avatarColors } from '@/lib/iconMap';
import StudyIcon from '@/lib/iconMap';
import {
  Star, Target, Map, Swords, Timer, Trophy, Flame, Zap,
  ArrowRight, CheckCircle2, TrendingUp, Sparkles, BookOpen, Users, User,
  ArrowLeft, Rocket,
} from 'lucide-react';

const features = [
  { icon: Target, title: 'Set Learning Goals', desc: 'Create personalized study goals and break them into small, achievable steps.', color: '#5c7cfa', bg: '#dbe4ff' },
  { icon: Map, title: 'Follow Your Roadmap', desc: 'A clear path to success with weekly milestones and progress tracking.', color: '#20c997', bg: '#c3fae8' },
  { icon: Swords, title: 'Complete Daily Missions', desc: 'Fun daily challenges that keep you motivated and building habits.', color: '#f06595', bg: '#fcc2d7' },
  { icon: Timer, title: 'Focus Mode', desc: 'A distraction-free Pomodoro timer to supercharge your study sessions.', color: '#845ef7', bg: '#e5dbff' },
  { icon: Trophy, title: 'Earn Achievements', desc: 'Unlock badges and trophies as you reach new milestones.', color: '#ff9800', bg: '#fff3e0' },
  { icon: TrendingUp, title: 'Track Your Growth', desc: 'See your XP, streaks, and level progress grow over time.', color: '#22d3ee', bg: '#cffafe' },
];

const benefitItems = [
  { icon: BookOpen, text: 'Builds strong daily study habits', color: '#5c7cfa' },
  { icon: Target, text: 'Breaks big goals into small steps', color: '#20c997' },
  { icon: Flame, text: 'Keeps you motivated with streaks', color: '#ff9800' },
  { icon: Trophy, text: 'Celebrates every achievement', color: '#845ef7' },
  { icon: TrendingUp, text: 'Shows your progress clearly', color: '#f06595' },
  { icon: Sparkles, text: 'Makes learning genuinely fun', color: '#22d3ee' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' as const } }),
};

function OnboardingFlow({ onComplete }: { onComplete: (data: Record<string, string>) => void }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: '', grade: '', subject: '', avatarIcon: 'rocket', avatarColor: '#5c7cfa' });
  const totalSteps = 4;

  const canNext = () => {
    if (step === 0) return form.name.trim().length >= 2;
    if (step === 1) return !!form.grade;
    if (step === 2) return !!form.subject;
    return true;
  };

  const handleNext = () => {
    if (step < totalSteps - 1) setStep(step + 1);
    else onComplete(form);
  };

  const SelectedAvatarIcon = avatarIcons.find(a => a.id === form.avatarIcon)?.icon || Rocket;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-[80] flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 via-violet-500/10 to-rose-400/10 backdrop-blur-sm" />
      <motion.div initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} className="relative z-10 w-full max-w-md mx-4 bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Progress bar */}
        <div className="h-1.5 bg-gray-100">
          <motion.div className="h-full gradient-primary rounded-full" animate={{ width: `${((step + 1) / totalSteps) * 100}%` }} transition={{ duration: 0.4 }} />
        </div>

        <div className="p-6 md:p-8">
          {/* Step dots */}
          <div className="flex items-center justify-center gap-2 mb-6">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div key={i} className={`step-dot ${i === step ? 'active' : i < step ? 'completed' : 'pending'}`} />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
              {step === 0 && (
                <div className="text-center">
                  <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
                    <Star className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="font-heading text-2xl font-extrabold text-gray-900 mb-2">What should we call you?</h2>
                  <p className="text-sm text-gray-400 mb-6">Pick a nickname for your study profile</p>
                  <input type="text" placeholder="Enter your nickname..." value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="input-field text-center text-lg font-semibold" maxLength={20} autoFocus />
                </div>
              )}

              {step === 1 && (
                <div className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="font-heading text-2xl font-extrabold text-gray-900 mb-2">Select your grade level</h2>
                  <p className="text-sm text-gray-400 mb-6">We'll adjust the difficulty and tone just for you!</p>
                  
                  <div className="space-y-3">
                    {[
                      { id: 'Grade 4-6', title: 'Grade 4–6', sub: 'Young Explorers', desc: 'Simpler, playful, and easy to follow.', color: 'border-blue-400 bg-blue-50 text-blue-700' },
                      { id: 'Grade 7-9', title: 'Grade 7–9', sub: 'Teen Scholars', desc: 'Balanced tone with moderate challenge.', color: 'border-green-400 bg-green-50 text-green-700' },
                      { id: 'Grade 10-12', title: 'Grade 10–12', sub: 'Advanced Learners', desc: 'Mature tone and sharper focus.', color: 'border-violet-400 bg-violet-50 text-violet-700' },
                    ].map(g => (
                      <button key={g.id} onClick={() => setForm({ ...form, grade: g.id })} className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-4 ${form.grade === g.id ? g.color : 'border-gray-100 hover:border-gray-200'}`}>
                        <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${form.grade === g.id ? 'border-current' : 'border-gray-300'}`}>
                          {form.grade === g.id && <div className="w-2.5 h-2.5 rounded-full bg-current" />}
                        </div>
                        <div>
                          <div className="font-bold flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span>{g.title}</span>
                          <span className={`text-[8px] md:text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider ${form.grade === g.id ? 'bg-white/50' : 'bg-gray-100 text-gray-500'}`}>{g.sub}</span>
                        </div>
                          <p className={`text-xs mt-1 ${form.grade === g.id ? 'opacity-80' : 'text-gray-400'}`}>{g.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="font-heading text-2xl font-extrabold text-gray-900 mb-2">Favorite subject?</h2>
                  <p className="text-sm text-gray-400 mb-6">Pick what excites you most</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {subjectCategories.map(c => (
                      <button key={c.value} onClick={() => setForm({ ...form, subject: c.value })} className={`flex items-center sm:flex-col sm:justify-center gap-3 sm:gap-1.5 p-3 rounded-xl border-2 transition-all ${form.subject === c.value ? 'border-primary-400 bg-primary-50' : 'border-gray-100 hover:border-gray-200'}`}>
                        <div className="w-8 h-8 sm:w-6 sm:h-6 flex items-center justify-center shrink-0">
                          <StudyIcon name={c.icon} className="w-full h-full" style={{ color: c.color }} />
                        </div>
                        <span className="text-xs sm:text-[10px] font-bold sm:font-medium text-gray-700 sm:text-gray-600">{c.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="text-center">
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: form.avatarColor }}>
                    <SelectedAvatarIcon className="w-10 h-10 text-white" />
                  </div>
                  <h2 className="font-heading text-2xl font-extrabold text-gray-900 mb-2">Choose your avatar</h2>
                  <p className="text-sm text-gray-400 mb-4">Pick an icon and color</p>
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mb-4">
                    {avatarIcons.map(a => {
                      const AIcon = a.icon;
                      return (
                        <button key={a.id} onClick={() => setForm({ ...form, avatarIcon: a.id })} className={`p-3 sm:p-2.5 rounded-xl border-2 transition-all ${form.avatarIcon === a.id ? 'border-primary-400 bg-primary-50' : 'border-gray-100'}`}>
                          <AIcon className="w-6 h-6 sm:w-5 sm:h-5 mx-auto" style={{ color: form.avatarColor }} />
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    {avatarColors.map(c => (
                      <button key={c} onClick={() => setForm({ ...form, avatarColor: c })} className={`w-8 h-8 rounded-full transition-all ${form.avatarColor === c ? 'ring-2 ring-offset-2 ring-primary-400 scale-110' : ''}`} style={{ background: c }} />
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Nav buttons */}
          <div className="flex gap-3 mt-8">
            {step > 0 && (
              <button onClick={() => setStep(step - 1)} className="btn-secondary flex-1 flex items-center justify-center gap-2 text-sm">
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
            )}
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleNext} disabled={!canNext()} className={`btn-primary flex-1 flex items-center justify-center gap-2 text-sm ${!canNext() ? 'opacity-50 cursor-not-allowed' : ''}`}>
              {step === totalSteps - 1 ? 'Start Learning' : 'Continue'}
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function LandingPage() {
  const { state, dispatch } = useApp();
  const router = useRouter();
  const [showOnboarding, setShowOnboarding] = useState(false);

  // Removed automatic redirect to allow "simulated login" experience
  // Users will see the landing page and have to click a button to enter dashboard

  const handleOnboardingComplete = (data: Record<string, string>) => {
    dispatch({
      type: 'COMPLETE_ONBOARDING',
      profile: {
        name: data.name,
        grade: data.grade,
        favoriteSubject: data.subject,
        avatarIcon: data.avatarIcon,
        avatarColor: data.avatarColor,
      },
    });
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-warm-gradient overflow-hidden">
      {showOnboarding && <OnboardingFlow onComplete={handleOnboardingComplete} />}

      {/* HERO */}
      <section className="relative min-h-[100vh] flex items-center justify-center px-4 py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-5 pointer-events-none" style={{ maskImage: 'linear-gradient(180deg, white, rgba(255,255,255,0))' }} />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="bg-blob w-[600px] h-[600px] bg-primary-200/30 -top-32 -left-32 animate-pulse-soft" style={{ position: 'absolute' }} />
          <div className="bg-blob w-[500px] h-[500px] bg-violet-200/30 top-1/3 -right-20 animate-pulse-soft" style={{ position: 'absolute', animationDelay: '2s' }} />
          <div className="bg-blob w-[400px] h-[400px] bg-accent-200/20 -bottom-20 left-1/3 animate-pulse-soft" style={{ position: 'absolute', animationDelay: '4s' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20 w-full">
          {/* Left Text */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur border border-primary-100 shadow-sm mb-6">
              <Sparkles className="w-4 h-4 text-primary-500" />
              <span className="text-sm font-medium text-primary-600">Your Learning Journey Starts Here</span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.6 }} className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-extrabold text-gray-900 leading-[1.05] mb-6">
              Make Learning
              <br />
              <span className="bg-gradient-to-r from-primary-500 via-violet-500 to-rose-400 bg-clip-text text-transparent">Fun & Rewarding</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }} className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed">
              Smart Learning helps you organize goals, track progress, complete missions, and level up — turning every study session into an exciting adventure!
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.5 }} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              {state.isOnboarded ? (
                <motion.button whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }} onClick={() => router.push('/dashboard')} className="btn-primary text-lg px-8 py-4 flex items-center gap-2 shadow-lg shadow-primary-500/30">
                  Go to My Dashboard <ArrowRight className="w-5 h-5" />
                </motion.button>
              ) : (
                <motion.button whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }} onClick={() => setShowOnboarding(true)} className="btn-primary text-lg px-8 py-4 flex items-center gap-2 shadow-lg shadow-primary-500/30">
                  Create Your Study Profile <ArrowRight className="w-5 h-5" />
                </motion.button>
              )}
              <a href="#features">
                <motion.button whileHover={{ scale: 1.05 }} className="btn-secondary text-base px-8 py-4 bg-white/80 backdrop-blur">Explore Features</motion.button>
              </a>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.5 }} className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-6 lg:gap-10">
              {[
                { icon: <Users className="w-5 h-5 text-primary-500" />, value: '10K+', label: 'Happy Students' },
                { icon: <Flame className="w-5 h-5 text-orange-500" />, value: '500K+', label: 'Streaks Maintained' },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-gray-50 flex items-center justify-center">{stat.icon}</div>
                  <div className="text-left">
                    <p className="text-lg font-bold text-gray-800">{stat.value}</p>
                    <p className="text-xs text-gray-500">{stat.label}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Visual Dashboard Preview */}
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, duration: 0.7 }} className="flex-1 w-full max-w-lg lg:max-w-none relative mx-auto lg:mx-0 mt-12 lg:mt-0">
            <div className="absolute inset-0 gradient-primary rounded-[2.5rem] blur-3xl opacity-20 scale-95" />
            <div className="relative bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-2xl shadow-primary-500/10 border border-white p-6 md:p-8 transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
              {/* Fake dashboard header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center text-white font-bold text-xl shadow-lg">SB</div>
                  <div>
                    <div className="h-4 w-24 bg-gray-200 rounded-full mb-2"></div>
                    <div className="h-3 w-16 bg-gray-100 rounded-full"></div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="px-3 py-1.5 rounded-lg bg-orange-50 text-orange-500 text-xs font-bold flex items-center gap-1"><Flame className="w-3 h-3"/> 12</div>
                  <div className="px-3 py-1.5 rounded-lg bg-primary-50 text-primary-500 text-xs font-bold flex items-center gap-1"><Zap className="w-3 h-3"/> 2.4k</div>
                </div>
              </div>

              {/* Fake Active Goal */}
              <div className="card-tint-blue rounded-2xl p-5 mb-4 border border-white/60 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
                    <Target className="w-4 h-4 text-primary-500" /> Math Mastery
                  </div>
                  <span className="text-xs font-bold text-primary-600">65%</span>
                </div>
                <div className="w-full h-3 bg-white rounded-full overflow-hidden">
                  <div className="h-full rounded-full gradient-primary w-[65%]" />
                </div>
              </div>

              {/* Fake Missions */}
              <div className="card-mission-today rounded-2xl p-5 border border-white/60">
                <div className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                  <Swords className="w-4 h-4 text-orange-500" /> Today's Missions
                </div>
                <div className="space-y-3">
                  {[1, 2].map((i) => (
                    <div key={i} className="flex items-center gap-3 bg-white/80 backdrop-blur rounded-xl p-3 shadow-sm">
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center ${i === 1 ? 'bg-green-500 shadow-md shadow-green-500/20' : 'bg-gray-200'}`}>
                        {i === 1 && <CheckCircle2 className="w-3 h-3 text-white" />}
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="h-2.5 bg-gray-200 rounded-full w-full"></div>
                        <div className="h-2 bg-gray-100 rounded-full w-2/3"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Floating decoration badges */}
            <motion.div animate={{ y: [-10, 10, -10] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute -top-6 -right-6 lg:-right-10 w-20 h-20 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl flex items-center justify-center border border-white rotate-12">
              <Trophy className="w-10 h-10 text-yellow-500" />
            </motion.div>
            <motion.div animate={{ y: [10, -10, 10] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-8 -left-8 lg:-left-12 w-24 h-24 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl flex items-center justify-center border border-white -rotate-6">
              <div className="text-center">
                <Star className="w-8 h-8 text-violet-500 mx-auto mb-1" />
                <span className="text-[10px] font-bold text-gray-400">LEVEL UP!</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="relative py-24 px-4 bg-section-lavender">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="text-center mb-16">
            <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 mb-4">
              <BookOpen className="w-4 h-4 text-primary-500" />
              <span className="text-sm font-semibold text-primary-600">Features</span>
            </motion.div>
            <motion.h2 variants={fadeUp} custom={1} className="font-heading text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Everything You Need to<br /><span className="bg-gradient-to-r from-primary-500 to-violet-500 bg-clip-text text-transparent">Study Smarter</span>
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-gray-500 max-w-xl mx-auto">
              Powerful tools wrapped in a fun, easy-to-use interface designed for students of all ages.
            </motion.p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp} custom={i} whileHover={{ y: -6, scale: 1.02 }} className="bg-white/90 backdrop-blur rounded-2xl p-6 border border-gray-50 shadow-sm hover:shadow-xl transition-all duration-300 cursor-default">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4" style={{ background: feature.bg }}>
                    <Icon className="w-7 h-7" style={{ color: feature.color }} />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-gray-800 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 px-4 bg-section-cream">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="text-center mb-16">
            <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 mb-4 border border-orange-100">
              <Rocket className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-semibold text-orange-600">How It Works</span>
            </motion.div>
            <motion.h2 variants={fadeUp} custom={1} className="font-heading text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Simple Steps to <span className="bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent">Success</span>
            </motion.h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Create Profile', desc: 'Pick your avatar and tell us your favorite subjects.', icon: User, color: 'text-primary-500', bg: 'bg-primary-100' },
              { step: '02', title: 'Set Goals', desc: 'Break down your big ambitions into weekly milestones.', icon: Target, color: 'text-green-500', bg: 'bg-green-100' },
              { step: '03', title: 'Daily Missions', desc: 'Complete bite-sized tasks every day to build a streak.', icon: Swords, color: 'text-orange-500', bg: 'bg-orange-100' },
              { step: '04', title: 'Level Up', desc: 'Earn XP, collect badges, and watch your skills grow!', icon: TrendingUp, color: 'text-violet-500', bg: 'bg-violet-100' },
            ].map((s, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i} className="relative text-center">
                {i < 3 && <div className="hidden md:block absolute top-10 left-[60%] w-full h-0.5 border-t-2 border-dashed border-gray-200" />}
                <div className={`w-20 h-20 mx-auto rounded-3xl ${s.bg} flex items-center justify-center mb-6 relative z-10 shadow-sm border border-white/60`}>
                  <s.icon className={`w-10 h-10 ${s.color}`} />
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white text-gray-800 font-bold text-sm flex items-center justify-center shadow-md border border-gray-100">
                    {s.step}
                  </div>
                </div>
                <h3 className="font-heading font-bold text-xl text-gray-800 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-24 px-4 bg-section-mint relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-[0.03] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success-50 mb-4 border border-success-100">
                <CheckCircle2 className="w-4 h-4 text-success-500" />
                <span className="text-sm font-semibold text-success-600">Benefits</span>
              </motion.div>
              <motion.h2 variants={fadeUp} custom={1} className="font-heading text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-[1.15]">
                Why Consistent Learning<br /><span className="bg-gradient-to-r from-success-500 to-cyan-500 bg-clip-text text-transparent">Changes Everything</span>
              </motion.h2>
              <motion.p variants={fadeUp} custom={2} className="text-lg text-gray-600 mb-8 leading-relaxed">
                Studies show that daily learning, even in small amounts, leads to massive improvement over time. Smart Learning makes it easy and fun to stay consistent.
              </motion.p>
              <motion.div variants={fadeUp} custom={3}>
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} onClick={() => state.isOnboarded ? router.push('/dashboard') : setShowOnboarding(true)} className="btn-primary flex items-center gap-2 shadow-lg shadow-primary-500/30">
                  {state.isOnboarded ? 'Go to Dashboard' : 'Get Started Free'} <ArrowRight className="w-4 h-4" />
                </motion.button>
              </motion.div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefitItems.map((b, i) => {
                const Icon = b.icon;
                return (
                  <motion.div key={i} variants={fadeUp} custom={i + 1} whileHover={{ y: -4, scale: 1.02 }} className="flex flex-col gap-3 bg-white/80 backdrop-blur-md rounded-2xl p-5 border border-white/60 shadow-sm hover:shadow-xl transition-all">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-inner" style={{ background: `${b.color}15` }}>
                      <Icon className="w-6 h-6" style={{ color: b.color }} />
                    </div>
                    <span className="text-base font-bold text-gray-800">{b.text}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 bg-section-peach">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto text-center">
          <div className="relative bg-gradient-to-br from-primary-500 via-violet-500 to-rose-400 rounded-3xl p-10 md:p-16 text-white overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="absolute w-32 h-32 rounded-full bg-white/20 animate-float" style={{ top: `${20 + i * 15}%`, left: `${10 + i * 15}%`, animationDelay: `${i * 0.5}s` }} />
              ))}
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-6">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-extrabold mb-4">Ready to Start Your Journey?</h2>
              <p className="text-white/80 text-lg mb-8 max-w-md mx-auto">Join thousands of students who are learning smarter, not harder.</p>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} onClick={() => state.isOnboarded ? router.push('/dashboard') : setShowOnboarding(true)} className="bg-white text-primary-600 font-bold text-lg px-10 py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all">
                {state.isOnboarded ? 'Enter Dashboard' : 'Start Learning Now'}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 px-4 border-t border-gray-100/50 bg-surface">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Star className="w-4 h-4 text-white" />
            </div>
            <span className="font-heading font-bold text-sm text-gray-700">Smart Learning</span>
          </div>
          <p className="text-xs text-gray-400">2026 Smart Learning — Making learning fun for everyone</p>
        </div>
      </footer>
    </div>
  );
}
