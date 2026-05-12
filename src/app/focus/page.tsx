'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/lib/store';
import { Play, Pause, RotateCcw, Coffee, BookOpen, Volume2, VolumeX, Zap, Clock, Sparkles, Lightbulb, Settings, X, Save, CheckCircle2 } from 'lucide-react';

export default function FocusPage() {
  const { dispatch } = useApp();
  const [modeIdx, setModeIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const [soundOn, setSoundOn] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const [settings, setSettings] = useState({ focus: 25, shortBreak: 5, longBreak: 15 });
  const [showSettings, setShowSettings] = useState(false);
  const [tempSettings, setTempSettings] = useState(settings);
  const [mounted, setMounted] = useState(false);
  const [showCompletionPopup, setShowCompletionPopup] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('smartLearningFocus');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSettings(parsed);
        setTempSettings(parsed);
      } catch { /* ignore */ }
    }
  }, []);

  const MODES = [
    { label: 'Focus', minutes: settings.focus, color: '#5c7cfa', icon: BookOpen },
    { label: 'Short Break', minutes: settings.shortBreak, color: '#20c997', icon: Coffee },
    { label: 'Long Break', minutes: settings.longBreak, color: '#ff9800', icon: Coffee },
  ];

  const [seconds, setSeconds] = useState(MODES[0].minutes * 60);

  // When settings change, if not running, update current seconds
  useEffect(() => {
    if (!running) {
      setSeconds(MODES[modeIdx].minutes * 60);
    }
  }, [settings, modeIdx]); // Intentionally omitting running from deps to prevent reset on toggle

  const mode = MODES[modeIdx];
  const totalSeconds = mode.minutes * 60;
  // Fallback to 1 if totalSeconds is 0 to avoid division by zero
  const progress = totalSeconds > 0 ? ((totalSeconds - seconds) / totalSeconds) * 100 : 0;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const radius = 140;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  const playBeep = useCallback(() => {
    if (!soundOn) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const playTone = (freq: number, time: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = freq;
        osc.type = 'sine';
        gain.gain.setValueAtTime(0, ctx.currentTime + time);
        gain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + time + 0.05);
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + time + 0.15);
        osc.start(ctx.currentTime + time);
        osc.stop(ctx.currentTime + time + 0.2);
      };
      playTone(523.25, 0); // C5
      playTone(659.25, 0.2); // E5
      playTone(783.99, 0.4); // G5
    } catch(e) {}
  }, [soundOn]);

  const handleComplete = useCallback(() => {
    setRunning(false);
    playBeep();
    setShowCompletionPopup(true);
  }, [playBeep]);

  const finishSession = () => {
    setShowCompletionPopup(false);
    if (modeIdx === 0) {
      setSessions(s => s + 1);
      dispatch({ type: 'ADD_XP', amount: 30 });
      dispatch({ type: 'SHOW_CELEBRATION', message: 'Focus session complete! +30 XP' });
      // Switch to short break by default after focus
      setModeIdx(1);
    } else {
      // Back to focus after break
      setModeIdx(0);
    }
  };

  useEffect(() => {
    if (running && seconds > 0) {
      intervalRef.current = setInterval(() => setSeconds(s => s - 1), 1000);
      return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
    }
    if (seconds === 0 && running) handleComplete();
  }, [running, seconds, handleComplete]);

  const switchMode = (idx: number) => { 
    setModeIdx(idx); 
    setSeconds(MODES[idx].minutes * 60); 
    setRunning(false); 
  };
  
  const reset = () => { 
    setSeconds(mode.minutes * 60); 
    setRunning(false); 
  };

  const handleSaveSettings = () => {
    setSettings(tempSettings);
    localStorage.setItem('smartLearningFocus', JSON.stringify(tempSettings));
    setShowSettings(false);
    setRunning(false);
    setSeconds(tempSettings[modeIdx === 0 ? 'focus' : modeIdx === 1 ? 'shortBreak' : 'longBreak'] * 60);
  };

  if (!mounted) return null;

  return (
    <main className="w-full pt-16 lg:pt-6 pb-24 lg:pb-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 relative z-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading text-2xl md:text-3xl font-extrabold text-gray-900">Focus Mode</h1>
            <p className="text-sm text-gray-400 mt-1">Stay focused, earn XP!</p>
          </div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setShowSettings(true)} className="btn-secondary flex items-center gap-2 text-sm px-4 py-2">
            <Settings className="w-4 h-4" /> <span className="hidden sm:inline">Settings</span>
          </motion.button>
        </div>

        {/* Mode tabs */}
        <div className="flex gap-2 bg-white/90 backdrop-blur rounded-2xl p-1.5 border border-gray-100 shadow-sm">
          {MODES.map((m, i) => {
            const MIcon = m.icon;
            return (
              <button key={i} onClick={() => switchMode(i)} className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${modeIdx === i ? 'text-white shadow-lg' : 'text-gray-500 hover:text-gray-700'}`} style={modeIdx === i ? { background: m.color } : {}}>
                <MIcon className="w-4 h-4" /> {m.label}
              </button>
            );
          })}
        </div>

        {/* Timer */}
        <div className="flex flex-col items-center">
          <div className="relative w-80 h-80 flex items-center justify-center">
            <div className="absolute inset-8 rounded-full blur-3xl opacity-20" style={{ background: mode.color }} />
            <svg width={320} height={320} className="-rotate-90">
              <circle cx={160} cy={160} r={radius} fill="none" stroke="#e8ecf4" strokeWidth={12} />
              <motion.circle cx={160} cy={160} r={radius} fill="none" stroke={mode.color} strokeWidth={12} strokeLinecap="round" strokeDasharray={circumference} animate={{ strokeDashoffset: offset }} transition={{ duration: 0.5, ease: 'linear' }} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-6xl md:text-7xl font-extrabold text-gray-800 font-mono tabular-nums">{String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}</p>
              <p className="text-sm text-gray-400 mt-2 font-medium">{mode.label}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-6">
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={reset} className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors">
              <RotateCcw className="w-6 h-6" />
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setRunning(!running)} className="w-20 h-20 rounded-3xl flex items-center justify-center text-white shadow-xl transition-all" style={{ background: mode.color, boxShadow: `0 8px 32px ${mode.color}40` }}>
              {running ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
            </motion.button>
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => setSoundOn(!soundOn)} className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors">
              {soundOn ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>

        {/* Session stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="card-tint-blue rounded-2xl p-4 text-center border border-primary-50/50">
            <Clock className="w-5 h-5 text-primary-500 mx-auto mb-1" />
            <p className="text-2xl font-extrabold text-primary-600">{sessions}</p>
            <p className="text-xs text-gray-400">Sessions Today</p>
          </div>
          <div className="card-tint-mint rounded-2xl p-4 text-center border border-green-50/50">
            <BookOpen className="w-5 h-5 text-green-500 mx-auto mb-1" />
            <p className="text-2xl font-extrabold text-green-500">{sessions * settings.focus}</p>
            <p className="text-xs text-gray-400">Minutes Focused</p>
          </div>
          <div className="card-tint-violet rounded-2xl p-4 text-center border border-violet-50/50">
            <Zap className="w-5 h-5 text-violet-500 mx-auto mb-1" />
            <p className="text-2xl font-extrabold text-violet-500">+{sessions * 30}</p>
            <p className="text-xs text-gray-400">XP Earned</p>
          </div>
        </div>

        {/* Tips */}
        <div className="card-tint-lavender rounded-2xl p-5 border border-violet-50/50">
          <h3 className="font-heading font-bold text-gray-800 text-sm mb-2 flex items-center gap-2"><Lightbulb className="w-4 h-4 text-violet-500" /> Focus Tips</h3>
          <ul className="space-y-1.5 text-xs text-gray-500">
            <li className="flex items-start gap-2"><Sparkles className="w-3 h-3 text-violet-400 mt-0.5 flex-shrink-0" /> Put your phone on silent mode</li>
            <li className="flex items-start gap-2"><Sparkles className="w-3 h-3 text-violet-400 mt-0.5 flex-shrink-0" /> Close unnecessary browser tabs</li>
            <li className="flex items-start gap-2"><Sparkles className="w-3 h-3 text-violet-400 mt-0.5 flex-shrink-0" /> Have water nearby to stay hydrated</li>
            <li className="flex items-start gap-2"><Sparkles className="w-3 h-3 text-violet-400 mt-0.5 flex-shrink-0" /> Take short breaks to rest your eyes</li>
          </ul>
        </div>
        </motion.div>
      </div>

      {/* Settings Modal */}
      <AnimatePresence>
        {showSettings && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowSettings(false)} />
            <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }} className="relative bg-white rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-heading text-xl font-bold text-gray-800 flex items-center gap-2"><Settings className="w-5 h-5 text-gray-500" /> Timer Settings</h2>
                <button onClick={() => setShowSettings(false)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"><X className="w-4 h-4" /></button>
              </div>

              <div className="space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-semibold text-gray-700 flex items-center gap-2"><BookOpen className="w-4 h-4 text-primary-500" /> Focus Duration</label>
                    <span className="text-xs font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded-md">{tempSettings.focus} min</span>
                  </div>
                  <input type="range" min="5" max="60" step="5" value={tempSettings.focus} onChange={(e) => setTempSettings({...tempSettings, focus: Number(e.target.value)})} className="w-full accent-primary-500" />
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-semibold text-gray-700 flex items-center gap-2"><Coffee className="w-4 h-4 text-green-500" /> Short Break</label>
                    <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-md">{tempSettings.shortBreak} min</span>
                  </div>
                  <input type="range" min="1" max="15" step="1" value={tempSettings.shortBreak} onChange={(e) => setTempSettings({...tempSettings, shortBreak: Number(e.target.value)})} className="w-full accent-green-500" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-semibold text-gray-700 flex items-center gap-2"><Coffee className="w-4 h-4 text-orange-500" /> Long Break</label>
                    <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded-md">{tempSettings.longBreak} min</span>
                  </div>
                  <input type="range" min="5" max="30" step="5" value={tempSettings.longBreak} onChange={(e) => setTempSettings({...tempSettings, longBreak: Number(e.target.value)})} className="w-full accent-orange-500" />
                </div>
              </div>

              <div className="mt-8 flex gap-3">
                <button onClick={() => setShowSettings(false)} className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-colors">Cancel</button>
                <button onClick={handleSaveSettings} className="flex-1 py-3 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-xl shadow-lg shadow-primary-500/30 transition-all flex items-center justify-center gap-2"><Save className="w-4 h-4" /> Save</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Completion Modal */}
      <AnimatePresence>
        {showCompletionPopup && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={finishSession} />
            <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }} className="relative bg-white rounded-[2rem] p-8 max-w-sm w-full shadow-2xl text-center">
              <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4 text-green-500">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="font-heading font-extrabold text-2xl text-gray-900 mb-2">Timer Complete!</h3>
              <p className="text-gray-500 mb-8">
                {modeIdx === 0 ? "Great focus! Time for a break." : "Break is over. Ready to focus again?"}
              </p>
              <button onClick={finishSession} className="w-full py-4 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl shadow-lg shadow-primary-500/30 transition-all text-lg">
                Continue
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
