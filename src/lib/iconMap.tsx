'use client';

import {
  BookOpen, Pencil, Timer, Library, Trophy, Flame, Sparkles, Target,
  Swords, Search, GraduationCap, Crown, Heart, Gem, Zap, Coins,
  Ruler, Orbit, Laptop, PenLine, Footprints, Coffee, CircleDot,
  Brain, Lightbulb, Music, Palette, Globe, Dumbbell, Package,
  ScrollText, Star, Rocket, Shield, Award, Medal, Clock,
  FileText, Calculator, Microscope, BookMarked, type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  'book-open': BookOpen,
  'pencil': Pencil,
  'timer': Timer,
  'library': Library,
  'trophy': Trophy,
  'flame': Flame,
  'sparkles': Sparkles,
  'target': Target,
  'swords': Swords,
  'search': Search,
  'graduation-cap': GraduationCap,
  'crown': Crown,
  'heart': Heart,
  'gem': Gem,
  'zap': Zap,
  'coins': Coins,
  'ruler': Ruler,
  'orbit': Orbit,
  'laptop': Laptop,
  'pen-line': PenLine,
  'footprints': Footprints,
  'coffee': Coffee,
  'circle-dot': CircleDot,
  'brain': Brain,
  'lightbulb': Lightbulb,
  'music': Music,
  'palette': Palette,
  'globe': Globe,
  'dumbbell': Dumbbell,
  'package': Package,
  'scroll-text': ScrollText,
  'star': Star,
  'rocket': Rocket,
  'shield': Shield,
  'award': Award,
  'medal': Medal,
  'clock': Clock,
  'file-text': FileText,
  'calculator': Calculator,
  'microscope': Microscope,
  'book-marked': BookMarked,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] || CircleDot;
}

interface StudyIconProps {
  name: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function StudyIcon({ name, className, style }: StudyIconProps) {
  const Icon = getIcon(name);
  return <Icon className={className} style={style} />;
}

export const avatarIcons = [
  { id: 'rocket', icon: Rocket },
  { id: 'star', icon: Star },
  { id: 'zap', icon: Zap },
  { id: 'brain', icon: Brain },
  { id: 'crown', icon: Crown },
  { id: 'gem', icon: Gem },
  { id: 'sparkles', icon: Sparkles },
  { id: 'heart', icon: Heart },
  { id: 'shield', icon: Shield },
  { id: 'flame', icon: Flame },
  { id: 'lightbulb', icon: Lightbulb },
  { id: 'trophy', icon: Trophy },
];

export const avatarColors = [
  '#5c7cfa', '#845ef7', '#f06595', '#20c997',
  '#ff9800', '#22d3ee', '#66bb6a', '#ff6b6b',
];
