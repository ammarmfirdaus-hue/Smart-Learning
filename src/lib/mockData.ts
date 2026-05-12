// ===== TYPES =====
export interface Goal {
  id: string;
  title: string;
  subject: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  deadline: string;
  progress: number;
  totalSteps: number;
  completedSteps: number;
  color: string;
  icon: string;
  createdAt: string;
}

export interface RoadmapStep {
  id: string;
  goalId: string;
  week: number;
  title: string;
  description: string;
  completed: boolean;
  xpReward: number;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  type: 'daily' | 'weekly' | 'bonus';
  completed: boolean;
  icon: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  color: string;
}

export interface UserProfile {
  name: string;
  avatarIcon: string;
  avatarColor: string;
  grade: string;
  favoriteSubject: string;
  level: number;
  xp: number;
  xpToNext: number;
  streak: number;
  bestStreak: number;
  totalGoals: number;
  completedGoals: number;
  totalMissions: number;
  completedMissions: number;
  totalStudyHours: number;
  joinDate: string;
}

// ===== MOCK DATA =====
export const initialProfile: UserProfile = {
  name: 'Alex',
  avatarIcon: 'rocket',
  avatarColor: '#5c7cfa',
  grade: 'Grade 7',
  favoriteSubject: 'math',
  level: 7,
  xp: 2450,
  xpToNext: 3000,
  streak: 12,
  bestStreak: 18,
  totalGoals: 8,
  completedGoals: 5,
  totalMissions: 156,
  completedMissions: 134,
  totalStudyHours: 67,
  joinDate: '2026-01-15',
};

export const initialGoals: Goal[] = [
  {
    id: 'g1',
    title: 'Master Basic Mathematics',
    subject: 'Mathematics',
    category: 'math',
    difficulty: 'Medium',
    deadline: '2026-06-30',
    progress: 65,
    totalSteps: 8,
    completedSteps: 5,
    color: '#5c7cfa',
    icon: 'calculator',
    createdAt: '2026-01-20',
  },
  {
    id: 'g2',
    title: 'Learn English Grammar',
    subject: 'English',
    category: 'language',
    difficulty: 'Easy',
    deadline: '2026-07-15',
    progress: 40,
    totalSteps: 6,
    completedSteps: 2,
    color: '#f06595',
    icon: 'pen-line',
    createdAt: '2026-02-05',
  },
  {
    id: 'g3',
    title: 'Explore Solar System',
    subject: 'Science',
    category: 'science',
    difficulty: 'Easy',
    deadline: '2026-05-30',
    progress: 85,
    totalSteps: 5,
    completedSteps: 4,
    color: '#20c997',
    icon: 'orbit',
    createdAt: '2026-03-01',
  },
  {
    id: 'g4',
    title: 'Introduction to Coding',
    subject: 'Computer Science',
    category: 'tech',
    difficulty: 'Hard',
    deadline: '2026-08-01',
    progress: 25,
    totalSteps: 10,
    completedSteps: 2,
    color: '#845ef7',
    icon: 'laptop',
    createdAt: '2026-03-15',
  },
];

export const initialRoadmapSteps: RoadmapStep[] = [
  // Math goal
  { id: 'r1', goalId: 'g1', week: 1, title: 'Number Basics & Operations', description: 'Review addition, subtraction, multiplication, and division', completed: true, xpReward: 50 },
  { id: 'r2', goalId: 'g1', week: 2, title: 'Fractions & Decimals', description: 'Understand fractions, decimals, and conversions', completed: true, xpReward: 60 },
  { id: 'r3', goalId: 'g1', week: 3, title: 'Percentages & Ratios', description: 'Learn percentages, ratios, and proportions', completed: true, xpReward: 60 },
  { id: 'r4', goalId: 'g1', week: 4, title: 'Basic Geometry', description: 'Shapes, angles, perimeters, and areas', completed: true, xpReward: 70 },
  { id: 'r5', goalId: 'g1', week: 5, title: 'Intro to Algebra', description: 'Variables, expressions, and simple equations', completed: true, xpReward: 80 },
  { id: 'r6', goalId: 'g1', week: 6, title: 'Word Problems', description: 'Apply math skills to real-world word problems', completed: false, xpReward: 70 },
  { id: 'r7', goalId: 'g1', week: 7, title: 'Data & Graphs', description: 'Read and create bar graphs, line graphs, and tables', completed: false, xpReward: 60 },
  { id: 'r8', goalId: 'g1', week: 8, title: 'Final Review & Quiz', description: 'Review everything and take the final practice quiz', completed: false, xpReward: 100 },
  // English goal
  { id: 'r9', goalId: 'g2', week: 1, title: 'Parts of Speech', description: 'Nouns, verbs, adjectives, and adverbs', completed: true, xpReward: 50 },
  { id: 'r10', goalId: 'g2', week: 2, title: 'Sentence Structure', description: 'Subject, predicate, and sentence types', completed: true, xpReward: 50 },
  { id: 'r11', goalId: 'g2', week: 3, title: 'Tenses', description: 'Past, present, and future tenses', completed: false, xpReward: 60 },
  { id: 'r12', goalId: 'g2', week: 4, title: 'Punctuation Rules', description: 'Commas, periods, question marks, and more', completed: false, xpReward: 50 },
  { id: 'r13', goalId: 'g2', week: 5, title: 'Common Mistakes', description: 'Fix common grammar errors', completed: false, xpReward: 60 },
  { id: 'r14', goalId: 'g2', week: 6, title: 'Writing Practice', description: 'Write short paragraphs with correct grammar', completed: false, xpReward: 80 },
  // Science goal
  { id: 'r15', goalId: 'g3', week: 1, title: 'Our Sun & Inner Planets', description: 'Learn about the Sun, Mercury, Venus, Earth, Mars', completed: true, xpReward: 50 },
  { id: 'r16', goalId: 'g3', week: 2, title: 'Outer Planets & Moons', description: 'Jupiter, Saturn, Uranus, Neptune, and their moons', completed: true, xpReward: 50 },
  { id: 'r17', goalId: 'g3', week: 3, title: 'Asteroids & Comets', description: 'Space objects beyond the planets', completed: true, xpReward: 50 },
  { id: 'r18', goalId: 'g3', week: 4, title: 'Space Exploration', description: 'Famous missions, rockets, and space stations', completed: true, xpReward: 60 },
  { id: 'r19', goalId: 'g3', week: 5, title: 'Build a Solar System Model', description: 'Create your own solar system project', completed: false, xpReward: 100 },
  // Coding goal
  { id: 'r20', goalId: 'g4', week: 1, title: 'What is Programming?', description: 'Introduction to coding concepts', completed: true, xpReward: 40 },
  { id: 'r21', goalId: 'g4', week: 2, title: 'Variables & Data Types', description: 'Strings, numbers, and booleans', completed: true, xpReward: 50 },
  { id: 'r22', goalId: 'g4', week: 3, title: 'Conditionals', description: 'If/else statements and logic', completed: false, xpReward: 60 },
  { id: 'r23', goalId: 'g4', week: 4, title: 'Loops', description: 'For loops and while loops', completed: false, xpReward: 60 },
  { id: 'r24', goalId: 'g4', week: 5, title: 'Functions', description: 'Creating and using functions', completed: false, xpReward: 70 },
  { id: 'r25', goalId: 'g4', week: 6, title: 'Arrays & Objects', description: 'Working with data collections', completed: false, xpReward: 70 },
  { id: 'r26', goalId: 'g4', week: 7, title: 'Simple Projects', description: 'Build a calculator and quiz game', completed: false, xpReward: 80 },
  { id: 'r27', goalId: 'g4', week: 8, title: 'HTML & CSS Basics', description: 'Create your first webpage', completed: false, xpReward: 80 },
  { id: 'r28', goalId: 'g4', week: 9, title: 'JavaScript in Browser', description: 'Make web pages interactive', completed: false, xpReward: 90 },
  { id: 'r29', goalId: 'g4', week: 10, title: 'Final Project', description: 'Build your own mini website', completed: false, xpReward: 120 },
];

export const initialMissions: Mission[] = [
  { id: 'm1', title: 'Morning Review', description: 'Spend 10 minutes reviewing yesterday\'s notes', xpReward: 25, type: 'daily', completed: false, icon: 'book-open' },
  { id: 'm2', title: 'Practice Problems', description: 'Complete 5 practice math problems', xpReward: 35, type: 'daily', completed: false, icon: 'pencil' },
  { id: 'm3', title: 'Focus Session', description: 'Complete one 25-minute Pomodoro session', xpReward: 40, type: 'daily', completed: false, icon: 'timer' },
  { id: 'm4', title: 'Vocabulary Builder', description: 'Learn 5 new English words today', xpReward: 30, type: 'daily', completed: false, icon: 'book-marked' },
  { id: 'm5', title: 'Weekly Challenge', description: 'Finish one full roadmap milestone this week', xpReward: 100, type: 'weekly', completed: false, icon: 'trophy' },
  { id: 'm6', title: 'Streak Master', description: 'Maintain your streak for 7 days', xpReward: 150, type: 'weekly', completed: false, icon: 'flame' },
  { id: 'm7', title: 'Bonus: Teach Someone', description: 'Explain something you learned to a friend or family', xpReward: 75, type: 'bonus', completed: false, icon: 'sparkles' },
];

export const initialAchievements: Achievement[] = [
  { id: 'a1', title: 'First Step', description: 'Complete your first mission', icon: 'footprints', unlocked: true, progress: 1, maxProgress: 1, rarity: 'common', color: '#5c7cfa' },
  { id: 'a2', title: 'Goal Setter', description: 'Create your first learning goal', icon: 'target', unlocked: true, progress: 1, maxProgress: 1, rarity: 'common', color: '#20c997' },
  { id: 'a3', title: 'Week Warrior', description: 'Complete 7-day streak', icon: 'swords', unlocked: true, progress: 7, maxProgress: 7, rarity: 'rare', color: '#f06595' },
  { id: 'a4', title: 'Knowledge Seeker', description: 'Complete 50 missions', icon: 'search', unlocked: true, progress: 50, maxProgress: 50, rarity: 'rare', color: '#845ef7' },
  { id: 'a5', title: 'Streak Legend', description: 'Reach a 30-day streak', icon: 'flame', unlocked: false, progress: 12, maxProgress: 30, rarity: 'epic', color: '#ff9800' },
  { id: 'a6', title: 'Level 10 Scholar', description: 'Reach level 10', icon: 'graduation-cap', unlocked: false, progress: 7, maxProgress: 10, rarity: 'epic', color: '#5c7cfa' },
  { id: 'a7', title: 'Subject Master', description: 'Complete 3 learning goals', icon: 'crown', unlocked: false, progress: 2, maxProgress: 3, rarity: 'epic', color: '#20c997' },
  { id: 'a8', title: 'Focus Champion', description: 'Complete 100 Pomodoro sessions', icon: 'heart', unlocked: false, progress: 42, maxProgress: 100, rarity: 'rare', color: '#22d3ee' },
  { id: 'a9', title: 'Grand Master', description: 'Reach level 20 and 100-day streak', icon: 'gem', unlocked: false, progress: 0, maxProgress: 1, rarity: 'legendary', color: '#ffd43b' },
  { id: 'a10', title: 'Speed Learner', description: 'Complete 5 missions in one day', icon: 'zap', unlocked: false, progress: 3, maxProgress: 5, rarity: 'rare', color: '#ff9800' },
  { id: 'a11', title: 'Bookworm', description: 'Study for 100 total hours', icon: 'library', unlocked: false, progress: 67, maxProgress: 100, rarity: 'epic', color: '#845ef7' },
  { id: 'a12', title: 'XP Hunter', description: 'Earn 5000 total XP', icon: 'coins', unlocked: false, progress: 2450, maxProgress: 5000, rarity: 'rare', color: '#ff6b6b' },
  { id: 'a13', title: 'Number Hero', description: 'Complete a Math goal', icon: 'calculator', unlocked: false, progress: 0, maxProgress: 1, rarity: 'rare', color: '#5c7cfa' },
  { id: 'a14', title: 'Word Explorer', description: 'Complete a Language goal', icon: 'pen-line', unlocked: false, progress: 0, maxProgress: 1, rarity: 'rare', color: '#f06595' },
  { id: 'a15', title: 'Curious Scientist', description: 'Complete a Science goal', icon: 'microscope', unlocked: false, progress: 0, maxProgress: 1, rarity: 'rare', color: '#20c997' },
  { id: 'a16', title: 'Basic Coder', description: 'Complete a Tech goal', icon: 'laptop', unlocked: false, progress: 0, maxProgress: 1, rarity: 'rare', color: '#845ef7' },
];

export const motivationalMessages = [
  "You're doing amazing! Keep it up!",
  "Every step counts. You're getting closer!",
  "Great job staying consistent!",
  "Your brain is growing stronger!",
  "Champions study every day!",
  "You're on fire! Don't stop now!",
  "Small steps, big results!",
  "The future you will thank you!",
  "Learning is your superpower!",
  "You make studying look cool!",
];

export const streakMessages: Record<string, string> = {
  '0': "Start your streak today!",
  '1': "Day 1! Great start!",
  '3': "3 days strong! Keep going!",
  '5': "5-day streak! You're unstoppable!",
  '7': "A whole week! Amazing!",
  '10': "10 days! You're a legend!",
  '14': "2 weeks! Incredible dedication!",
  '21': "3 weeks! You're on another level!",
  '30': "30-day streak! You're a CHAMPION!",
};

export const subjectCategories = [
  { value: 'math', label: 'Mathematics', icon: 'calculator', color: '#5c7cfa' },
  { value: 'language', label: 'Language', icon: 'pen-line', color: '#f06595' },
  { value: 'science', label: 'Science', icon: 'microscope', color: '#20c997' },
  { value: 'tech', label: 'Technology', icon: 'laptop', color: '#845ef7' },
  { value: 'art', label: 'Art & Music', icon: 'palette', color: '#ff9800' },
  { value: 'history', label: 'History', icon: 'scroll-text', color: '#d4a574' },
  { value: 'sports', label: 'Sports & Health', icon: 'dumbbell', color: '#66bb6a' },
  { value: 'other', label: 'Other', icon: 'package', color: '#6b7194' },
];

export const gradeOptions = [
  'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7',
  'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12',
];

export const weeklyXpData = [
  { day: 'Mon', xp: 120 },
  { day: 'Tue', xp: 85 },
  { day: 'Wed', xp: 150 },
  { day: 'Thu', xp: 95 },
  { day: 'Fri', xp: 200 },
  { day: 'Sat', xp: 175 },
  { day: 'Sun', xp: 130 },
];

export const monthlyProgressData = [
  { week: 'W1', missions: 12, goals: 2 },
  { week: 'W2', missions: 18, goals: 3 },
  { week: 'W3', missions: 15, goals: 2 },
  { week: 'W4', missions: 22, goals: 4 },
];
