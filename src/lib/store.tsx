'use client';

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import {
  Goal, RoadmapStep, Mission, Achievement, UserProfile,
  initialProfile, initialGoals, initialRoadmapSteps,
  initialMissions, initialAchievements,
} from './mockData';

interface AppState {
  isOnboarded: boolean;
  profile: UserProfile;
  goals: Goal[];
  roadmapSteps: RoadmapStep[];
  missions: Mission[];
  achievements: Achievement[];
  showCelebration: boolean;
  celebrationMessage: string;
}

type Action =
  | { type: 'COMPLETE_ONBOARDING'; profile: Partial<UserProfile> }
  | { type: 'COMPLETE_MISSION'; missionId: string }
  | { type: 'COMPLETE_STEP'; stepId: string }
  | { type: 'ADD_GOAL'; goal: Goal; steps: RoadmapStep[] }
  | { type: 'ADD_XP'; amount: number }
  | { type: 'INCREMENT_STREAK' }
  | { type: 'SHOW_CELEBRATION'; message: string }
  | { type: 'HIDE_CELEBRATION' }
  | { type: 'RESET_MISSIONS'; missionType?: 'daily' | 'weekly' | 'bonus' | 'all' }
  | { type: 'LOAD_STATE'; state: AppState }
  | { type: 'RESET_APP' };

const initialState: AppState = {
  isOnboarded: false,
  profile: initialProfile,
  goals: initialGoals,
  roadmapSteps: initialRoadmapSteps,
  missions: initialMissions,
  achievements: initialAchievements,
  showCelebration: false,
  celebrationMessage: '',
};

function checkLevelUp(profile: UserProfile): UserProfile {
  let p = { ...profile };
  while (p.xp >= p.xpToNext) {
    p.xp -= p.xpToNext;
    p.level += 1;
    p.xpToNext = Math.floor(p.xpToNext * 1.3);
  }
  return p;
}

function updateAchievements(achievements: Achievement[], profile: UserProfile, missions: Mission[], goals: Goal[]): Achievement[] {
  return achievements.map(a => {
    const updated = { ...a };
    if (a.id === 'a5') { updated.progress = profile.streak; updated.unlocked = profile.streak >= 30; }
    if (a.id === 'a6') { updated.progress = profile.level; updated.unlocked = profile.level >= 10; }
    if (a.id === 'a7') { updated.progress = profile.completedGoals; updated.unlocked = profile.completedGoals >= 3; }
    if (a.id === 'a8') { updated.progress = Math.min(updated.progress, 100); }
    if (a.id === 'a12') { updated.progress = profile.xp; updated.unlocked = profile.xp >= 5000; }
    const completedToday = missions.filter(m => m.completed).length;
    if (a.id === 'a10') { updated.progress = completedToday; updated.unlocked = completedToday >= 5; }
    if (a.id === 'a11') { updated.progress = profile.totalStudyHours; updated.unlocked = profile.totalStudyHours >= 100; }
    
    // Subject specific goals
    if (a.id === 'a13') { const c = goals.filter(g => g.category === 'math' && g.progress === 100).length; updated.progress = c; updated.unlocked = c > 0; }
    if (a.id === 'a14') { const c = goals.filter(g => g.category === 'language' && g.progress === 100).length; updated.progress = c; updated.unlocked = c > 0; }
    if (a.id === 'a15') { const c = goals.filter(g => g.category === 'science' && g.progress === 100).length; updated.progress = c; updated.unlocked = c > 0; }
    if (a.id === 'a16') { const c = goals.filter(g => g.category === 'tech' && g.progress === 100).length; updated.progress = c; updated.unlocked = c > 0; }
    
    return updated;
  });
}

function generatePersonalizedMissions(subject: string): Mission[] {
  let dText = 'Spend 10 minutes reviewing notes';
  let dIcon = 'book-open';
  let wText = 'Finish one full roadmap milestone';
  let bText = 'Explain something you learned';

  if (subject === 'math') {
    dText = 'Solve 5 logic or arithmetic challenges';
    dIcon = 'calculator';
    wText = 'Complete a difficult logic session';
    bText = 'Earn a Math achievement';
  } else if (subject === 'language') {
    dText = 'Choose the correct word in 5 sentences';
    dIcon = 'book-marked';
    wText = 'Complete a vocabulary challenge';
    bText = 'Earn a Language achievement';
  } else if (subject === 'tech') {
    dText = 'Complete one logic order challenge';
    dIcon = 'laptop';
    wText = 'Finish a coding roadmap step';
    bText = 'Unlock a Coding badge';
  } else if (subject === 'science') {
    dText = 'Explore one space or biology fact';
    dIcon = 'microscope';
    wText = 'Complete a science exploration session';
    bText = 'Unlock a Discovery badge';
  }

  return [
    { id: 'm1', title: 'Daily Warmup', description: dText, xpReward: 30, type: 'daily', completed: false, icon: dIcon },
    { id: 'm2', title: 'Focus Session', description: 'Complete one Pomodoro focus session', xpReward: 40, type: 'daily', completed: false, icon: 'timer' },
    { id: 'm3', title: 'Weekly Challenge', description: wText, xpReward: 100, type: 'weekly', completed: false, icon: 'trophy' },
    { id: 'm4', title: 'Streak Master', description: 'Maintain your streak for 7 days', xpReward: 150, type: 'weekly', completed: false, icon: 'flame' },
    { id: 'm5', title: 'Bonus Challenge', description: bText, xpReward: 75, type: 'bonus', completed: false, icon: 'sparkles' },
  ];
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'COMPLETE_ONBOARDING': {
      const newProfile = { ...state.profile, ...action.profile };
      const newGoals = [...state.goals].sort((a, b) => {
        if (a.category === newProfile.favoriteSubject) return -1;
        if (b.category === newProfile.favoriteSubject) return 1;
        return 0;
      });
      const newMissions = generatePersonalizedMissions(newProfile.favoriteSubject);
      return {
        ...state,
        isOnboarded: true,
        profile: newProfile,
        goals: newGoals,
        missions: newMissions,
      };
    }

    case 'COMPLETE_MISSION': {
      const mission = state.missions.find(m => m.id === action.missionId);
      if (!mission || mission.completed) return state;
      
      const newMissions = state.missions.map(m =>
        m.id === action.missionId ? { ...m, completed: true } : m
      );
      
      let newProfile = {
        ...state.profile,
        xp: state.profile.xp + mission.xpReward,
        completedMissions: state.profile.completedMissions + 1,
      };
      newProfile = checkLevelUp(newProfile);
      
      const newAchievements = updateAchievements(state.achievements, newProfile, newMissions, state.goals);
      
      return {
        ...state,
        missions: newMissions,
        profile: newProfile,
        achievements: newAchievements,
        showCelebration: true,
        celebrationMessage: `Mission completed! +${mission.xpReward} XP`,
      };
    }

    case 'COMPLETE_STEP': {
      const step = state.roadmapSteps.find(s => s.id === action.stepId);
      if (!step || step.completed) return state;
      
      const newSteps = state.roadmapSteps.map(s =>
        s.id === action.stepId ? { ...s, completed: true } : s
      );
      
      const goalSteps = newSteps.filter(s => s.goalId === step.goalId);
      const completedCount = goalSteps.filter(s => s.completed).length;
      const progress = Math.round((completedCount / goalSteps.length) * 100);
      
      const newGoals = state.goals.map(g =>
        g.id === step.goalId
          ? { ...g, progress, completedSteps: completedCount }
          : g
      );
      
      let newProfile = {
        ...state.profile,
        xp: state.profile.xp + step.xpReward,
      };

      // Check if goal just completed
      const completedGoal = newGoals.find(g => g.id === step.goalId && g.progress === 100);
      if (completedGoal) {
        newProfile.completedGoals += 1;
      }

      newProfile = checkLevelUp(newProfile);
      
      const newAchievements = updateAchievements(state.achievements, newProfile, state.missions, newGoals);
      
      return {
        ...state,
        roadmapSteps: newSteps,
        goals: newGoals,
        profile: newProfile,
        achievements: newAchievements,
        showCelebration: true,
        celebrationMessage: progress === 100
          ? `Goal completed! "${completedGoal?.title}" — Amazing work!`
          : `Step done! +${step.xpReward} XP`,
      };
    }

    case 'ADD_GOAL': {
      return {
        ...state,
        goals: [...state.goals, action.goal],
        roadmapSteps: [...state.roadmapSteps, ...action.steps],
        profile: { ...state.profile, totalGoals: state.profile.totalGoals + 1 },
      };
    }

    case 'ADD_XP': {
      let newProfile = { ...state.profile, xp: state.profile.xp + action.amount };
      newProfile = checkLevelUp(newProfile);
      return { ...state, profile: newProfile };
    }

    case 'INCREMENT_STREAK': {
      const newStreak = state.profile.streak + 1;
      return {
        ...state,
        profile: {
          ...state.profile,
          streak: newStreak,
          bestStreak: Math.max(newStreak, state.profile.bestStreak),
        },
      };
    }

    case 'SHOW_CELEBRATION': {
      return { ...state, showCelebration: true, celebrationMessage: action.message };
    }

    case 'HIDE_CELEBRATION': {
      return { ...state, showCelebration: false, celebrationMessage: '' };
    }

    case 'RESET_MISSIONS': {
      const type = action.missionType || 'all';
      return {
        ...state,
        missions: state.missions.map(m => 
          (type === 'all' || m.type === type) ? { ...m, completed: false } : m
        ),
      };
    }

    case 'LOAD_STATE': {
      return action.state;
    }

    case 'RESET_APP': {
      localStorage.removeItem('smartStudyBuddy');
      return initialState;
    }

    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
}>({ state: initialState, dispatch: () => {} });

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('smartStudyBuddy');
      if (saved) {
        const parsed = JSON.parse(saved);
        dispatch({ type: 'LOAD_STATE', state: { ...initialState, ...parsed, showCelebration: false, celebrationMessage: '' } });
      }
    } catch { /* ignore */ }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    try {
      const { showCelebration, celebrationMessage, ...toSave } = state;
      localStorage.setItem('smartStudyBuddy', JSON.stringify(toSave));
    } catch { /* ignore */ }
  }, [state]);

  // Handle automatic mission resets
  useEffect(() => {
    if (!state.isOnboarded) return;

    const checkResets = () => {
      const now = new Date();
      const todayStr = now.toISOString().split('T')[0];
      
      // Get last reset date from localStorage
      const lastResetStr = localStorage.getItem('lastMissionResetDate') || todayStr;
      const lastReset = new Date(lastResetStr);
      
      // Daily reset: If current day is different from last reset day
      if (todayStr !== lastResetStr) {
        dispatch({ type: 'RESET_MISSIONS', missionType: 'daily' });
        
        // Weekly reset: If it's Monday and last reset wasn't today
        if (now.getDay() === 1) { // 1 is Monday
           dispatch({ type: 'RESET_MISSIONS', missionType: 'weekly' });
        }
        
        // Bonus reset: Every 3 days (simulated)
        const diffTime = Math.abs(now.getTime() - lastReset.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        if (diffDays >= 3) {
           dispatch({ type: 'RESET_MISSIONS', missionType: 'bonus' });
        }

        localStorage.setItem('lastMissionResetDate', todayStr);
      }
    };

    checkResets();
    // Check every hour
    const interval = setInterval(checkResets, 3600000);
    return () => clearInterval(interval);
  }, [state.isOnboarded]);

  // Auto-hide celebration
  useEffect(() => {
    if (state.showCelebration) {
      const timer = setTimeout(() => dispatch({ type: 'HIDE_CELEBRATION' }), 3000);
      return () => clearTimeout(timer);
    }
  }, [state.showCelebration]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
