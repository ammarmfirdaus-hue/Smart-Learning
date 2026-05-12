'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/lib/store';
import StudyIcon from '@/lib/iconMap';
import { getSessionContent } from '@/lib/sessionGenerator';
import { Map, CheckCircle2, Circle, Zap, ChevronDown, Play, BookOpen, Brain, Sparkles, X, ArrowRight, Check, Compass, Flag, Trophy, Lock, Star } from 'lucide-react';

type SessionPhase = 'intro' | 'learning' | 'challenge' | 'feedback' | 'complete';

export default function RoadmapPage() {
  const { state, dispatch } = useApp();
  const { goals, roadmapSteps } = state;
  const [selectedGoal, setSelectedGoal] = useState(goals[0]?.id || '');

  // Session State
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [phase, setPhase] = useState<SessionPhase>('intro');
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const goal = goals.find(g => g.id === selectedGoal);
  const steps = roadmapSteps.filter(s => s.goalId === selectedGoal);

  const activeStep = steps.find(s => s.id === activeSessionId);
  const sessionContent = (activeStep && goal) ? getSessionContent(activeStep, goal, state.profile.grade) : null;

  const handleStartSession = (stepId: string) => {
    setActiveSessionId(stepId);
    setPhase('intro');
    setSelectedAnswer(null);
  };

  const closeSession = () => {
    setActiveSessionId(null);
    setPhase('intro');
  };

  const handleCompleteSession = () => {
    if (activeSessionId) {
      dispatch({ type: 'COMPLETE_STEP', stepId: activeSessionId });
    }
    closeSession();
  };

  return (
    <main className="w-full relative min-h-screen overflow-hidden pt-16 lg:pt-0 pb-24 lg:pb-0 bg-white">
      {/* Immersive Background Scene - Connected to Sidebar */}
      <div className="fixed inset-0 -z-0 overflow-hidden pointer-events-none">
        {/* Soft Hills & Landscape */}
        <div className="absolute bottom-0 left-0 w-full h-[60%] bg-gradient-to-t from-emerald-50/40 via-sky-50/20 to-transparent" />
        
        {/* Decorative Shapes bridging zones */}
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 0.5 }}
          className="absolute -bottom-20 -left-40 w-[900px] h-[500px] bg-gradient-to-tr from-emerald-100/30 to-sky-100/30 rounded-[100%] blur-3xl rotate-12" 
        />
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 0.4 }}
          className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-primary-100/20 rounded-full blur-[100px]" 
        />

        {/* Floating Learning Elements */}
        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-[20%] left-[5%] text-primary-200/40"
        >
          <BookOpen className="w-24 h-24" />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }} transition={{ duration: 7, repeat: Infinity, delay: 1 }}
          className="absolute top-[40%] right-[5%] text-emerald-200/30"
        >
          <Brain className="w-32 h-32" />
        </motion.div>
        <motion.div 
          animate={{ y: [0, -15, 0] }} transition={{ duration: 8, repeat: Infinity, delay: 2 }}
          className="absolute bottom-[15%] right-[15%] text-sky-200/30"
        >
          <Sparkles className="w-20 h-20" />
        </motion.div>
        
        {/* Animated Clouds */}
        <motion.div 
          animate={{ x: [-100, 100] }} transition={{ duration: 30, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
          className="absolute top-20 left-1/4 w-64 h-20 bg-white/40 rounded-full blur-2xl" 
        />
        <motion.div 
          animate={{ x: [100, -100] }} transition={{ duration: 40, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
          className="absolute top-60 right-1/4 w-80 h-24 bg-white/30 rounded-full blur-2xl" 
        />
      </div>

      <div className="max-w-[1600px] mx-auto h-full flex flex-col lg:flex-row relative z-10 lg:min-h-screen">
        
        {/* Left Side Journey Panel (Desktop) - Visually merged with App Sidebar */}
        <aside className="hidden lg:flex w-80 flex-col bg-white/30 backdrop-blur-md p-8 sticky top-0 h-screen overflow-y-auto border-r border-white/40 shadow-[inset_-1px_0_0_rgba(255,255,255,0.4)]">
          <div className="space-y-10">
            {/* Companion Intro */}
            <div className="space-y-4">
              <div className="relative inline-block">
                <motion.div 
                  animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-20 h-20 rounded-[2.5rem] bg-gradient-to-br from-primary-400 to-violet-500 flex items-center justify-center shadow-2xl shadow-primary-500/30"
                >
                  <Compass className="w-10 h-10 text-white" />
                </motion.div>
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-1 -right-1 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center border-4 border-white shadow-lg"
                >
                  <Star className="w-4 h-4 text-white fill-current" />
                </motion.div>
              </div>
              <div>
                <h2 className="text-3xl font-heading font-black text-gray-900 leading-tight tracking-tight">My Journey</h2>
                <p className="text-sm font-medium text-gray-500 mt-2 leading-relaxed">Level up your mind! Every milestone you reach opens a new door in your adventure.</p>
              </div>
            </div>

            {/* Goal Progress Tracker */}
            {goal && (
              <div className="relative group">
                <div className="absolute inset-0 bg-white/50 blur-xl rounded-3xl group-hover:bg-primary-50/50 transition-colors" />
                <div className="relative p-5 rounded-3xl bg-white/60 border border-white shadow-sm hover:shadow-md transition-all">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-inner" style={{ background: `${goal.color}15` }}>
                      <StudyIcon name={goal.icon} className="w-6 h-6" style={{ color: goal.color }} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Quest</p>
                      <p className="text-base font-black text-gray-800 truncate">{goal.title}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-black">
                      <span className="text-gray-400">Total Mastery</span>
                      <span style={{ color: goal.color }}>{goal.progress}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-white/80 rounded-full overflow-hidden shadow-inner">
                      <motion.div 
                        className="h-full rounded-full" 
                        style={{ background: goal.color }} 
                        initial={{ width: 0 }} animate={{ width: `${goal.progress}%` }} 
                        transition={{ duration: 1, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* State Map (Legend) */}
            <div className="space-y-5">
              <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-1">Map Legend</h3>
              <div className="space-y-4">
                {[
                  { icon: CheckCircle2, label: 'Completed', sub: 'Milestone Conquered', color: 'bg-green-100 text-green-600', iconSize: 'w-4 h-4' },
                  { icon: Zap, label: 'Current', sub: 'Your Destination', color: 'gradient-primary text-white shadow-lg shadow-primary-500/20', iconSize: 'w-4 h-4' },
                  { icon: Lock, label: 'Locked', sub: 'The Great Unknown', color: 'bg-gray-100 text-gray-400', iconSize: 'w-3.5 h-3.5' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 group cursor-help">
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 duration-300 ${item.color}`}>
                      <item.icon className={item.iconSize} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-gray-800">{item.label}</p>
                      <p className="text-[10px] font-bold text-gray-400">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Treasure (Reward) */}
            <div className="relative p-6 rounded-[2rem] bg-gradient-to-br from-amber-400/10 to-orange-500/10 border border-amber-200/50 overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-400/20 rounded-full blur-2xl -mr-12 -mt-12" />
              <Trophy className="absolute -right-2 -bottom-2 w-16 h-16 text-amber-500/10 group-hover:scale-125 transition-transform duration-700" />
              
              <div className="flex items-center gap-2 mb-3">
                <Star className="w-4 h-4 text-amber-500 fill-current" />
                <p className="text-[10px] font-black text-amber-700 uppercase tracking-widest">Upcoming Reward</p>
              </div>
              <p className="text-xs font-bold text-gray-700 mb-4 relative z-10">Complete 2 more steps to unlock the <span className="text-amber-600 font-black">"Eagle Eye"</span> Badge!</p>
              
              <div className="space-y-1.5">
                <div className="w-full h-2 bg-white/60 rounded-full overflow-hidden shadow-inner">
                  <div className="h-full bg-amber-400 w-[66%]" />
                </div>
                <div className="flex justify-between text-[10px] font-black text-amber-600">
                  <span>66% Towards Badge</span>
                  <span>4/6</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 lg:h-screen overflow-y-auto px-4 sm:px-8 pt-8 pb-20 lg:pt-16 scroll-smooth custom-scrollbar">
          <div className="max-w-4xl mx-auto space-y-12 md:space-y-16">
            
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-8">
              <div className="space-y-1 md:space-y-2">
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 text-primary-500 font-black text-[10px] md:text-xs uppercase tracking-widest">
                  <Map className="w-3.5 h-3.5 md:w-4 md:h-4" /> Your Learning Trail
                </motion.div>
                <h1 className="text-3xl md:text-5xl font-heading font-black text-gray-900 tracking-tight">The Quest Map</h1>
              </div>
              
              <div className="relative group w-full md:w-72">
                <div className="absolute inset-0 bg-primary-500/5 blur-xl group-hover:bg-primary-500/10 transition-colors" />
                <select 
                  value={selectedGoal} 
                  onChange={e => setSelectedGoal(e.target.value)} 
                  className="w-full pl-5 md:pl-6 pr-10 md:pr-12 py-3.5 md:py-4 rounded-[1.25rem] md:rounded-[1.5rem] border-2 border-white bg-white/70 backdrop-blur-md font-black text-gray-800 appearance-none shadow-xl shadow-gray-200/40 hover:border-primary-200 transition-all focus:ring-8 focus:ring-primary-500/5 outline-none cursor-pointer text-xs md:text-sm"
                >
                  {goals.map(g => (
                    <option key={g.id} value={g.id}>{g.title}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 md:right-5 top-1/2 -translate-y-1/2 w-4 md:w-5 h-4 md:h-5 text-gray-400 pointer-events-none group-hover:text-primary-500 transition-colors group-hover:translate-y-[-40%]" />
              </div>
            </div>

            {/* The Learning Path (Map Style) */}
            <div className="relative pb-24">
              {/* Path Line - Desktop (Zig-Zag Connecting Line) */}
              <div className="absolute left-1/2 top-0 bottom-0 w-2 -translate-x-1/2 hidden md:block overflow-hidden">
                 <div className="w-full h-full bg-gradient-to-b from-gray-100 via-gray-200 to-gray-100 rounded-full" />
                 {/* Animated Progress Pulse along path */}
                 <motion.div 
                   animate={{ y: ['0%', '100%'] }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                   className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-transparent via-primary-400/50 to-transparent"
                 />
              </div>

              {/* Path Line - Mobile */}
              <div className="absolute left-6 top-0 bottom-0 w-1.5 bg-gray-100 rounded-full md:hidden" />

              <div className="space-y-10 md:space-y-0 relative">
                {steps.map((step, i) => {
                  const isNext = !step.completed && (i === 0 || steps[i - 1].completed);
                  const isLocked = !step.completed && !isNext;
                  const isEven = i % 2 === 0;

                  return (
                    <motion.div 
                      key={step.id} 
                      initial={{ opacity: 0, y: 50 }} 
                      whileInView={{ opacity: 1, y: 0 }} 
                      viewport={{ once: true, margin: "-10%" }}
                      className={`
                        relative flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-0 
                        ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}
                        md:mb-16
                      `}
                    >
                      {/* Milestone Node */}
                      <div className="absolute left-3 md:left-1/2 top-0 md:top-1/2 md:-translate-y-1/2 md:-translate-x-1/2 z-30">
                        <div className="relative">
                          {/* Node Halo/Glow */}
                          {isNext && (
                            <motion.div 
                              animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }} 
                              transition={{ duration: 3, repeat: Infinity }}
                              className="absolute inset-0 bg-primary-400 rounded-full blur-2xl"
                            />
                          )}
                          
                          {step.completed ? (
                            <motion.div 
                              whileHover={{ scale: 1.1, rotate: 5 }}
                              className="w-12 h-12 md:w-14 md:h-14 rounded-2xl md:rounded-[1.5rem] bg-green-500 border-4 border-white shadow-xl flex items-center justify-center text-white relative z-10"
                            >
                              <Check className="w-6 h-6 md:w-7 md:h-7 stroke-[4]" />
                            </motion.div>
                          ) : isNext ? (
                            <motion.div 
                              animate={{ scale: [1, 1.1, 1] }} 
                              transition={{ duration: 2, repeat: Infinity }}
                              className="w-16 h-16 md:w-18 md:h-18 rounded-[1.75rem] md:rounded-[2rem] gradient-primary border-4 border-white shadow-2xl shadow-primary-500/40 flex items-center justify-center text-white relative z-10 ring-8 md:ring-12 ring-primary-500/10"
                            >
                              <div className="text-center">
                                <span className="text-[8px] md:text-[10px] font-black block leading-none opacity-80 mb-0.5">STEP</span>
                                <span className="text-xl md:text-2xl font-black block leading-none">{step.week}</span>
                              </div>
                            </motion.div>
                          ) : (
                            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-[1.25rem] bg-white border-4 border-gray-100 shadow-md flex items-center justify-center text-gray-300 relative z-10 group-hover:bg-gray-50 transition-colors">
                              <Lock className="w-4 h-4 md:w-5 md:h-5" />
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Content Card Side */}
                      <div className={`
                        w-full md:w-[calc(50%-60px)] pl-16 md:pl-0 
                        ${isEven ? 'md:text-right md:pr-10' : 'md:text-left md:pl-10'}
                      `}>
                        <motion.div 
                          whileHover={isLocked ? {} : { y: -8, scale: 1.02 }}
                          className={`
                            group p-5 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border-2 transition-all relative overflow-hidden
                            ${step.completed ? 'bg-white/60 border-green-200/50 hover:border-green-300' : 
                              isNext ? 'bg-white border-primary-200 shadow-2xl shadow-primary-500/10 ring-4 md:ring-8 ring-primary-500/5' : 
                              'bg-white/40 border-gray-100 backdrop-blur-sm grayscale opacity-70'}
                          `}
                        >
                          {/* Accent Patterns */}
                          {isNext && (
                             <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary-100/30 rounded-full blur-3xl" />
                          )}
                          
                          <div className={`flex flex-col ${isEven ? 'md:items-end' : 'md:items-start'} relative z-10`}>
                            <div className="flex items-center gap-3 mb-2 md:mb-3">
                              {isNext && (
                                <span className="px-2 md:px-3 py-1 rounded-full text-[8px] md:text-[10px] font-black bg-primary-500 text-white animate-pulse shadow-lg shadow-primary-500/30">
                                  CURRENT
                                </span>
                              )}
                              <span className="text-[9px] md:text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Week {step.week}</span>
                            </div>
                            
                            <h3 className={`text-xl md:text-2xl font-heading font-black mb-2 md:mb-3 leading-tight ${step.completed ? 'text-green-900' : 'text-gray-900'}`}>
                              {step.title}
                            </h3>
                            
                            <p className={`text-xs md:text-sm font-medium leading-relaxed mb-6 md:mb-8 ${step.completed ? 'text-green-700/70' : 'text-gray-500'}`}>
                              {step.description}
                            </p>

                            <div className={`flex flex-wrap items-center gap-3 md:gap-4 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                              <div className={`flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-xl md:rounded-2xl font-black text-[10px] md:text-xs shadow-inner ${step.completed ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'}`}>
                                <Zap className="w-3.5 h-3.5 md:w-4 md:h-4 fill-current" />
                                +{step.xpReward} XP
                              </div>
                              
                              {isNext && (
                                <button 
                                  onClick={() => handleStartSession(step.id)}
                                  className="px-4 md:px-6 py-2.5 md:py-3 rounded-xl md:rounded-2xl gradient-primary text-white text-[11px] md:text-sm font-black shadow-xl shadow-primary-500/40 flex items-center gap-2 hover:scale-105 active:scale-95 transition-all group/btn"
                                >
                                  <Play className="w-3.5 h-3.5 md:w-4 md:h-4 fill-current group-hover/btn:translate-x-0.5 transition-transform" /> Start Adventure
                                </button>
                              )}
                              
                              {step.completed && (
                                <div className="flex items-center gap-1.5 text-green-500 font-black text-[10px] md:text-xs">
                                  <CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4" /> Passed
                                </div>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      </div>

                      {/* Visual Spacers for Desktop Grid */}
                      <div className="hidden md:block md:w-[calc(50%-60px)]" />
                    </motion.div>
                  );
                })}
                {/* Final Goal Flag */}
                {steps.length > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }} 
                    whileInView={{ opacity: 1, y: 0 }} 
                    viewport={{ once: true }}
                    className="flex justify-center mt-12 pb-24 px-4"
                  >
                    <div className="flex flex-col items-center gap-6 w-full max-w-sm">
                      <div className={`relative w-32 h-32 md:w-40 md:h-40 rounded-[3rem] flex items-center justify-center border-8 border-white shadow-2xl transition-all duration-700 ${goal?.progress === 100 ? 'gradient-success' : 'bg-white/80 backdrop-blur-sm'}`}>
                        {goal?.progress === 100 ? (
                          <>
                            <Flag className="w-12 h-12 md:w-16 md:h-16 text-white" />
                            <Sparkles className="absolute -top-4 -right-4 w-12 h-12 text-yellow-400 animate-pulse" />
                            <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="absolute -inset-6 border-4 border-dashed border-green-300/50 rounded-[4rem] -z-10" />
                          </>
                        ) : (
                          <div className="flex flex-col items-center gap-2">
                            <div className="relative">
                              <Lock className="w-12 h-12 text-gray-200" />
                              <motion.div 
                                animate={{ opacity: [0.2, 0.5, 0.2] }} 
                                transition={{ duration: 2, repeat: Infinity }}
                                className="absolute inset-0 bg-gray-400/10 blur-xl rounded-full"
                              />
                            </div>
                            <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">LOCKED</span>
                          </div>
                        )}
                        
                        {/* Decorative chains for locked state */}
                        {goal?.progress !== 100 && (
                          <div className="absolute -inset-4 pointer-events-none opacity-20">
                             <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-gray-400 rounded-tl-2xl" />
                             <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-gray-400 rounded-tr-2xl" />
                             <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-gray-400 rounded-bl-2xl" />
                             <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-gray-400 rounded-br-2xl" />
                          </div>
                        )}
                      </div>
                      
                      <div className="text-center space-y-2">
                        <h3 className={`font-heading font-black text-2xl md:text-3xl tracking-tight leading-tight ${goal?.progress === 100 ? 'text-gray-900' : 'text-gray-400'}`}>
                          The Grand Finale
                        </h3>
                        {goal?.progress === 100 ? (
                          <p className="text-xs md:text-sm font-bold text-green-600 bg-green-50 px-4 py-1.5 rounded-full inline-block">
                            MISSION ACCOMPLISHED: {goal.title}
                          </p>
                        ) : (
                          <p className="text-xs md:text-sm font-medium text-gray-400">
                            Reach 100% mastery to unlock your final reward
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>


      {/* Interactive Learning Session Modal */}
      <AnimatePresence>
        {activeSessionId && activeStep && sessionContent && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-md" onClick={closeSession} />
            <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }} className="relative bg-white rounded-[2.5rem] w-full max-w-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] border border-white/50">
              
              {/* Background Decoration */}
              <div className="absolute top-0 left-0 w-full h-40 gradient-primary opacity-10 -z-0" />
              <div className="absolute -top-32 -right-32 w-80 h-80 bg-primary-100 rounded-full blur-[80px] opacity-30 -z-0" />
              <div className="absolute top-1/2 -left-32 w-64 h-64 bg-violet-100 rounded-full blur-[80px] opacity-20 -z-0" />

              {/* Header */}
              <div className="px-8 py-7 border-b border-gray-100/50 flex items-center justify-between bg-white/40 backdrop-blur-xl z-10">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center shadow-xl shadow-primary-500/20 ring-4 ring-white">
                    <Compass className="w-7 h-7 text-white animate-spin-slow" />
                  </div>
                  <div>
                    <span className="block font-heading font-black text-xl text-gray-900 leading-none tracking-tight">Learning Quest</span>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-[10px] font-black text-primary-500 uppercase tracking-widest bg-primary-50 px-2 py-0.5 rounded-full">Step {activeStep.week}</span>
                      <div className="w-1 h-1 rounded-full bg-gray-300" />
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Adventure Mode</span>
                    </div>
                  </div>
                </div>
                <button onClick={closeSession} className="w-11 h-11 rounded-2xl bg-gray-100/80 backdrop-blur-sm flex items-center justify-center hover:bg-white hover:rotate-90 transition-all shadow-sm">
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="p-6 md:p-10 overflow-y-auto relative z-10 custom-scrollbar">
                <AnimatePresence mode="wait">
                  
                  {/* Phase 1: Intro */}
                  {phase === 'intro' && (
                    <motion.div key="intro" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="text-center">
                      <div className="w-24 h-24 rounded-[2rem] bg-primary-50 flex items-center justify-center mx-auto mb-8 text-primary-500 relative">
                        <BookOpen className="w-12 h-12" />
                        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center border-2 border-white">
                          <Zap className="w-3 h-3 text-white" />
                        </motion.div>
                      </div>
                      <h2 className="font-heading font-black text-2xl md:text-3xl text-gray-900 mb-3">{sessionContent.introTitle}</h2>
                      <p className="text-gray-500 mb-6 md:mb-8 text-sm md:text-base leading-relaxed max-w-sm mx-auto">{sessionContent.introText}</p>
                      
                      <div className="flex justify-center gap-3 md:gap-4 mb-8 md:mb-10">
                        <div className="rounded-xl md:rounded-2xl px-4 md:px-6 py-3 md:py-4 text-center bg-gray-50 border border-gray-100 shadow-sm flex-1 max-w-[140px]">
                          <p className="text-[8px] md:text-[10px] text-gray-400 font-black uppercase tracking-wider mb-1">Time</p>
                          <p className="font-black text-gray-800 text-base md:text-lg">3 mins</p>
                        </div>
                        <div className="rounded-xl md:rounded-2xl px-4 md:px-6 py-3 md:py-4 text-center bg-primary-50 border border-primary-100 shadow-sm flex-1 max-w-[140px]">
                          <p className="text-[8px] md:text-[10px] font-black uppercase tracking-wider mb-1" style={{ color: goal?.color }}>Reward</p>
                          <p className="font-black text-base md:text-lg flex items-center justify-center gap-1.5" style={{ color: goal?.color }}>
                            <Zap className="w-4 h-4 md:w-5 md:h-5 fill-current" /> +{activeStep.xpReward}
                          </p>
                        </div>
                      </div>

                      <button onClick={() => setPhase('learning')} className="w-full btn-primary py-5 text-xl flex justify-center items-center gap-3 shadow-2xl shadow-primary-500/40">
                        Start Adventure <ArrowRight className="w-6 h-6" />
                      </button>
                    </motion.div>
                  )}

                  {/* Phase 2: Learning */}
                  {phase === 'learning' && (
                    <motion.div key="learning" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      <div className="mb-8 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center text-violet-500">
                          <Sparkles className="w-6 h-6" />
                        </div>
                        <h3 className="font-heading font-black text-2xl text-gray-900">Key Concept</h3>
                      </div>
                      <div className={`rounded-2xl md:rounded-3xl p-6 md:p-8 mb-6 md:mb-8 border-2 shadow-inner relative overflow-hidden ${
                        sessionContent.uiAccent === 'math' ? 'bg-blue-50/50 border-blue-100' :
                        sessionContent.uiAccent === 'language' ? 'bg-purple-50/50 border-purple-100' :
                        sessionContent.uiAccent === 'science' ? 'bg-indigo-50/50 border-indigo-100' :
                        sessionContent.uiAccent === 'tech' ? 'bg-emerald-50/50 border-emerald-100' :
                        'bg-violet-50/50 border-violet-100'
                      }`}>
                        <p className="text-gray-800 text-base md:text-lg font-medium leading-relaxed mb-6 relative z-10">
                          {sessionContent.conceptText}
                        </p>
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white shadow-sm relative z-10">
                          {sessionContent.uiAccent === 'tech' ? (
                            <div className="font-mono text-sm text-emerald-600 bg-emerald-50/50 p-4 rounded-xl border border-emerald-100">
                              <span className="opacity-50">// Learning logic</span> <br />
                              <span className="font-bold">if</span> (step_done) &#123; <br />
                              &nbsp;&nbsp;reward_xp(<span className="text-orange-500">{activeStep.xpReward}</span>); <br />
                              &#125;
                            </div>
                          ) : (
                            <p className="text-sm text-gray-600 italic font-medium">"{sessionContent.conceptQuote}"</p>
                          )}
                        </div>
                      </div>
                      <button onClick={() => setPhase('challenge')} className="w-full btn-primary py-5 text-xl flex justify-center items-center gap-3 shadow-2xl shadow-primary-500/40">
                        Try the Challenge <ArrowRight className="w-6 h-6" />
                      </button>
                    </motion.div>
                  )}

                  {/* Phase 3: Challenge */}
                  {phase === 'challenge' && (
                    <motion.div key="challenge" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      <div className="mb-6 md:mb-8">
                        <span className="px-2 md:px-3 py-1 rounded-full text-[8px] md:text-[10px] font-black bg-orange-500 text-white shadow-lg shadow-orange-500/20 mb-3 inline-block">CHALLENGE TIME</span>
                        <h3 className="font-heading font-black text-xl md:text-2xl text-gray-900 leading-tight">{sessionContent.challengeQuestion}</h3>
                      </div>
                      
                      <div className="space-y-4 mb-10">
                        {sessionContent.challengeOptions.map((ans, idx) => (
                          <button 
                            key={idx}
                            onClick={() => setSelectedAnswer(idx)}
                            className={`w-full text-left p-4 md:p-6 rounded-xl md:rounded-2xl border-2 transition-all flex items-center gap-3 md:gap-4 group ${
                              selectedAnswer === idx 
                              ? 'border-primary-500 bg-primary-50 text-primary-900 ring-4 ring-primary-500/5'
                              : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50 text-gray-700'
                            }`}
                          >
                            <div className={`w-7 h-7 md:w-8 md:h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                              selectedAnswer === idx 
                              ? 'border-primary-500 bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                              : 'border-gray-200 group-hover:border-gray-300'
                            }`}>
                              {selectedAnswer === idx ? <Check className="w-3.5 h-3.5 md:w-4 md:h-4 stroke-[3]" /> : <span className="text-[10px] md:text-xs font-black">{String.fromCharCode(65 + idx)}</span>}
                            </div>
                            <span className="text-sm md:text-base font-bold">
                              {ans}
                            </span>
                          </button>
                        ))}
                      </div>

                      <button 
                        disabled={selectedAnswer === null}
                        onClick={() => setPhase('feedback')} 
                        className={`w-full py-5 text-xl font-black rounded-2xl flex justify-center items-center gap-3 transition-all ${
                          selectedAnswer !== null ? 'bg-primary-500 hover:bg-primary-600 text-white shadow-2xl shadow-primary-500/40' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        Submit Answer <ChevronDown className="w-6 h-6 rotate-[-90deg]" />
                      </button>
                    </motion.div>
                  )}

                  {/* Phase 4: Feedback */}
                  {phase === 'feedback' && (
                    <motion.div key="feedback" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="text-center py-10">
                      {selectedAnswer === sessionContent.correctAnswerIndex ? (
                        <>
                          <div className="w-32 h-32 rounded-[2.5rem] bg-green-100 flex items-center justify-center mx-auto mb-8 relative">
                            <CheckCircle2 className="w-16 h-16 text-green-500" />
                            <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0, 1, 0] }} transition={{ duration: 1, repeat: Infinity }} className="absolute inset-0 bg-green-400 rounded-[2.5rem] -z-10" />
                          </div>
                          <h2 className="font-heading font-black text-4xl text-gray-900 mb-3">Perfect!</h2>
                          <p className="text-gray-500 mb-10 text-lg">{sessionContent.feedbackCorrect}</p>
                          <button onClick={() => setPhase('complete')} className="w-full btn-primary py-5 text-xl shadow-2xl shadow-primary-500/40">
                            Claim Rewards
                          </button>
                        </>
                      ) : (
                        <>
                          <div className="w-32 h-32 rounded-[2.5rem] bg-orange-100 flex items-center justify-center mx-auto mb-8">
                            <Sparkles className="w-16 h-16 text-orange-500" />
                          </div>
                          <h2 className="font-heading font-black text-4xl text-gray-900 mb-3">Great Effort!</h2>
                          <p className="text-gray-500 mb-10 text-lg">{sessionContent.feedbackIncorrect}</p>
                          <button onClick={() => setPhase('complete')} className="w-full btn-primary py-5 text-xl shadow-2xl shadow-primary-500/40">
                            Continue
                          </button>
                        </>
                      )}
                    </motion.div>
                  )}

                  {/* Phase 5: Complete */}
                  {phase === 'complete' && (
                    <motion.div key="complete" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-10">
                      <div className="w-40 h-40 mx-auto relative mb-10">
                        <div className="absolute inset-0 bg-primary-400 rounded-full opacity-20 animate-ping" />
                        <div className="relative w-full h-full bg-gradient-to-br from-primary-400 to-violet-600 rounded-full flex flex-col items-center justify-center text-white shadow-2xl shadow-primary-500/40 border-8 border-white/20">
                          <Zap className="w-14 h-14 mb-1 text-yellow-300 fill-current" />
                          <span className="font-black text-4xl">+{activeStep.xpReward}</span>
                          <span className="text-[10px] font-black uppercase tracking-widest opacity-80 mt-1">XP Earned</span>
                        </div>
                      </div>
                      <h2 className="font-heading font-black text-3xl text-gray-900 mb-3">Journey Complete!</h2>
                      <p className="text-gray-500 text-lg mb-10 max-w-sm mx-auto">You've successfully reached this milestone. Your progress is saved!</p>
                      
                      <button onClick={handleCompleteSession} className="w-full bg-gray-900 hover:bg-black text-white font-black py-5 rounded-2xl text-xl flex items-center justify-center gap-3 transition-all hover:scale-[1.02] shadow-2xl">
                        Return to Map <Map className="w-6 h-6" />
                      </button>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
