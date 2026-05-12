'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/lib/store';
import { subjectCategories, Goal, RoadmapStep } from '@/lib/mockData';
import StudyIcon from '@/lib/iconMap';
import ProgressRing from '@/components/ProgressRing';
import { Target, Plus, X, Sparkles, Calendar, ArrowRight, Star, Trophy } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.4 } }),
};

function genRoadmap(goalId: string, title: string, steps: number): RoadmapStep[] {
  const t = ['Introduction & Basics','Core Concepts','Practice Exercises','Intermediate Topics','Deep Dive','Real-World Applications','Advanced Concepts','Review & Practice','Challenge Problems','Final Project & Quiz'];
  return Array.from({ length: steps }, (_, i) => ({ id: `gen-${goalId}-${i}`, goalId, week: i+1, title: t[i%t.length], description: `Week ${i+1} of "${title}"`, completed: false, xpReward: 40+i*10 }));
}

export default function GoalsPage() {
  const { state, dispatch } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', category: 'math', difficulty: 'Medium' as 'Easy'|'Medium'|'Hard', deadline: '', steps: 6 });
  const [showPreview, setShowPreview] = useState(false);

  const handleSubmit = () => {
    if (!form.title.trim()) return;
    const cat = subjectCategories.find(c => c.value === form.category)!;
    const goalId = `g${Date.now()}`;
    const newGoal: Goal = { id: goalId, title: form.title, subject: cat.label, category: form.category, difficulty: form.difficulty, deadline: form.deadline || '2026-12-31', progress: 0, totalSteps: form.steps, completedSteps: 0, color: cat.color, icon: cat.icon, createdAt: new Date().toISOString().split('T')[0] };
    dispatch({ type: 'ADD_GOAL', goal: newGoal, steps: genRoadmap(goalId, form.title, form.steps) });
    dispatch({ type: 'SHOW_CELEBRATION', message: `New goal created! "${form.title}"` });
    setShowModal(false); setShowPreview(false);
    setForm({ title: '', category: 'math', difficulty: 'Medium', deadline: '', steps: 6 });
  };

  const active = state.goals.filter(g => g.progress < 100);
  const completed = state.goals.filter(g => g.progress === 100);

  const difficultyIcons = { Easy: Target, Medium: Sparkles, Hard: Sparkles };

  return (
    <main className="w-full pt-16 lg:pt-6 pb-24 lg:pb-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div initial="hidden" animate="visible" className="space-y-6 relative z-10">
        <motion.div variants={fadeUp} custom={0} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="space-y-1">
            <h1 className="font-heading text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">Learning Goals</h1>
            <p className="text-sm text-gray-400">Set goals, track progress, achieve greatness!</p>
          </div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setShowModal(true)} className="btn-primary flex items-center justify-center gap-2 text-sm px-6 py-3 self-start sm:self-center">
            <Plus className="w-4 h-4" /> New Goal
          </motion.button>
        </motion.div>

        <motion.div variants={fadeUp} custom={1} className="grid grid-cols-2 md:grid-cols-4 gap-4 items-stretch mb-10">
          {[
            { icon: <Target className="w-5 h-5" />, label: 'Total Goals', value: state.goals.length, color: 'text-primary-600', bg: 'card-tint-blue' },
            { icon: <Sparkles className="w-5 h-5" />, label: 'Active', value: active.length, color: 'text-green-500', bg: 'card-tint-mint' },
            { icon: <Star className="w-5 h-5" />, label: 'Completed', value: completed.length, color: 'text-violet-500', bg: 'card-tint-violet' },
            { icon: <ArrowRight className="w-5 h-5" />, label: 'In Progress', value: `${Math.round(active.length > 0 ? (active.reduce((sum, g) => sum + g.progress, 0) / active.length) : 0)}%`, color: 'text-orange-500', bg: 'card-tint-peach' },
          ].map((stat, i) => (
            <motion.div key={i} whileHover={{ y: -2 }} className={`stat-card ${stat.bg} rounded-2xl p-4 border border-gray-50/50 flex flex-col items-center text-center h-full min-w-0`}>
              <div className="w-10 h-10 rounded-xl bg-white/70 flex items-center justify-center mb-4 shrink-0" style={{ color: stat.color.split('-')[1] ? `var(--color-${stat.color.split('-')[1]})` : undefined }}>
                {stat.icon}
              </div>
              <div className="flex-1 flex flex-col items-center justify-center">
                <p className={`text-2xl md:text-3xl font-black ${stat.color} leading-none`}>{stat.value}</p>
                <p className="text-[10px] md:text-xs text-gray-400 mt-2 font-bold uppercase tracking-wider">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {active.length > 0 && (
          <div>
            <h2 className="font-heading font-bold text-gray-800 mb-3 flex items-center gap-2"><Target className="w-5 h-5 text-green-500" /> Active Goals</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {active.map((g, i) => (
                <motion.div key={g.id} variants={fadeUp} custom={i+3} whileHover={{ y: -4 }} className="bg-white/90 backdrop-blur rounded-2xl p-5 border border-gray-50 shadow-sm hover:shadow-lg transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${g.color}20` }}>
                        <StudyIcon name={g.icon} className="w-6 h-6" style={{ color: g.color }} />
                      </div>
                      <div><h3 className="font-bold text-gray-800 text-sm">{g.title}</h3><p className="text-xs text-gray-400">{g.subject} — {g.difficulty}</p></div>
                    </div>
                    <ProgressRing progress={g.progress} size={50} strokeWidth={4} color={g.color}>
                      <span className="text-[10px] font-bold" style={{ color: g.color }}>{g.progress}%</span>
                    </ProgressRing>
                  </div>
                  <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div className="h-full rounded-full" style={{ background: g.color }} initial={{ width: 0 }} animate={{ width: `${g.progress}%` }} transition={{ duration: 0.8 }} />
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-400 mt-3">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Due: {g.deadline}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold" style={{ background: `${g.color}20`, color: g.color }}>{g.completedSteps}/{g.totalSteps} steps</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {completed.length > 0 && (
          <div>
            <h2 className="font-heading font-bold text-gray-800 mb-3 flex items-center gap-2"><Sparkles className="w-5 h-5 text-violet-500" /> Completed</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {completed.map((g,i) => (
                <motion.div key={g.id} variants={fadeUp} custom={i+7} className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-5 border border-green-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-green-100">
                      <StudyIcon name={g.icon} className="w-6 h-6 text-green-600" />
                    </div>
                    <div className="flex-1"><h3 className="font-bold text-green-700 text-sm">{g.title}</h3><p className="text-xs text-green-500 flex items-center gap-1"><Sparkles className="w-3 h-3" /> Completed</p></div>
                    <Trophy className="w-6 h-6 text-green-500" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (<>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/40 z-[80]" onClick={() => { setShowModal(false); setShowPreview(false); }} />
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }} className="fixed inset-x-4 top-[10%] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-lg bg-white rounded-3xl p-6 z-[90] max-h-[80vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-xl font-bold text-gray-800 flex items-center gap-2"><Sparkles className="w-5 h-5 text-primary-500" /> Create New Goal</h2>
              <button onClick={() => { setShowModal(false); setShowPreview(false); }} className="w-9 h-9 rounded-lg bg-gray-50 flex items-center justify-center"><X className="w-5 h-5 text-gray-500" /></button>
            </div>

            {!showPreview ? (
              <div className="space-y-4">
                <div><label className="text-sm font-semibold text-gray-700 mb-1 block">Goal Title</label><input type="text" placeholder="e.g. Learn Basic Chemistry" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="input-field" /></div>
                <div><label className="text-sm font-semibold text-gray-700 mb-2 block">Category</label>
                  <div className="grid grid-cols-4 gap-2">{subjectCategories.map(c => (
                    <button key={c.value} onClick={() => setForm({...form, category: c.value})} className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all ${form.category === c.value ? 'border-primary-400 bg-primary-50' : 'border-gray-100 hover:border-gray-200'}`}>
                      <StudyIcon name={c.icon} className="w-5 h-5" style={{ color: c.color }} />
                      <span className="text-[10px] font-medium text-gray-600">{c.label}</span>
                    </button>
                  ))}</div>
                </div>
                <div><label className="text-sm font-semibold text-gray-700 mb-2 block">Difficulty</label>
                  <div className="flex gap-2">{(['Easy','Medium','Hard'] as const).map(d => {
                    const DIcon = difficultyIcons[d];
                    return (
                      <button key={d} onClick={() => setForm({...form, difficulty: d})} className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all flex items-center justify-center gap-1.5 ${form.difficulty === d ? 'border-primary-400 bg-primary-50 text-primary-600' : 'border-gray-100 text-gray-500'}`}>
                        <DIcon className="w-4 h-4" /> {d}
                      </button>
                    );
                  })}</div>
                </div>
                <div><label className="text-sm font-semibold text-gray-700 mb-1 block">Deadline</label><input type="date" value={form.deadline} onChange={e => setForm({...form, deadline: e.target.value})} className="input-field" /></div>
                <div><label className="text-sm font-semibold text-gray-700 mb-1 block">Steps: {form.steps}</label><input type="range" min={3} max={12} value={form.steps} onChange={e => setForm({...form, steps: +e.target.value})} className="w-full accent-primary-500" /></div>
                <button onClick={() => form.title.trim() && setShowPreview(true)} disabled={!form.title.trim()} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50">Preview Roadmap <ArrowRight className="w-4 h-4" /></button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="card-tint-blue rounded-xl p-4 flex items-center gap-3">
                  <StudyIcon name={subjectCategories.find(c=>c.value===form.category)?.icon || 'package'} className="w-6 h-6" style={{ color: subjectCategories.find(c=>c.value===form.category)?.color }} />
                  <div><h3 className="font-bold text-gray-800">{form.title}</h3><p className="text-xs text-gray-400">{form.difficulty} — {form.steps} weeks</p></div>
                </div>
                <div className="space-y-2 max-h-52 overflow-y-auto">{genRoadmap('p', form.title, form.steps).map((s,i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-xs font-bold text-primary-600">W{s.week}</div>
                    <div><p className="text-sm font-semibold text-gray-700">{s.title}</p><p className="text-[10px] text-gray-400">+{s.xpReward} XP</p></div>
                  </div>
                ))}</div>
                <div className="flex gap-3">
                  <button onClick={() => setShowPreview(false)} className="btn-secondary flex-1 text-sm">Back</button>
                  <button onClick={handleSubmit} className="btn-primary flex-1 text-sm flex items-center justify-center gap-2"><Sparkles className="w-4 h-4" /> Create Goal</button>
                </div>
              </div>
            )}
          </motion.div>
        </>)}
      </AnimatePresence>
    </main>
  );
}
