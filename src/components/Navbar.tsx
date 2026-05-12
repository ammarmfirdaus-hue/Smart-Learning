'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/lib/store';
import { getIcon } from '@/lib/iconMap';
import {
  LayoutDashboard, Target, Map, Swords, Timer, Trophy, User,
  Menu, X, Flame, Zap, Star, LogOut, Brain, Sparkles,
} from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/goals', label: 'Goals', icon: Target },
  { href: '/roadmap', label: 'Roadmap', icon: Map },
  { href: '/missions', label: 'Missions', icon: Swords },
  { href: '/focus', label: 'Focus', icon: Timer },
  { href: '/achievements', label: 'Achievements', icon: Trophy },
  { href: '/profile', label: 'Profile', icon: User },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { state, dispatch } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  // Hide navbar on landing page or when not onboarded
  if (!mounted || pathname === '/' || !state.isOnboarded) return null;

  const AvatarIcon = getIcon(state.profile.avatarIcon);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-64 flex-col bg-white/95 backdrop-blur-lg border-r border-gray-100/80 z-50">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 px-6 py-6 border-b border-gray-50/50 group">
          <div className="w-11 h-11 rounded-2xl gradient-primary flex items-center justify-center shrink-0 shadow-xl shadow-primary-500/20 group-hover:scale-110 transition-all duration-500">
            <div className="relative">
              <Brain className="w-6 h-6 text-white" />
              <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-yellow-300 animate-pulse" />
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-heading font-black text-xl text-gray-900 tracking-tight">Smart</span>
            <span className="font-heading font-black text-xl text-primary-500 tracking-tight">Learning</span>
          </div>
        </Link>

        {/* Stats bar */}
        <div className="px-4 py-3 mx-3 mt-3 rounded-xl card-tint-lavender flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-orange-500" />
            <span className="font-bold text-orange-600">{state.profile.streak}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-primary-500" />
            <span className="font-bold text-primary-600">{state.profile.xp} XP</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-violet-600">Lv.{state.profile.level}</span>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map(item => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${isActive ? 'active' : 'text-gray-700 hover:text-primary-600 font-semibold'}`}
              >
                <Icon className="w-[18px] h-[18px]" />
                <span>{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-xl gradient-primary -z-10"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Profile pill */}
        <div className="px-4 py-4 border-t border-gray-50 space-y-2">
          <Link href="/profile" className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: state.profile.avatarColor }}
            >
              <AvatarIcon className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-800 truncate">{state.profile.name}</p>
              <p className="text-[10px] text-gray-400">Level {state.profile.level} Scholar</p>
            </div>
          </Link>
          <button onClick={() => setShowLogoutModal(true)} className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-rose-500 hover:bg-rose-50 rounded-lg transition-colors">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white/90 backdrop-blur-lg border-b border-gray-100 z-50 flex items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-lg shadow-primary-500/10">
            <div className="relative">
              <Brain className="w-4.5 h-4.5 text-white" />
              <Sparkles className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 text-yellow-300" />
            </div>
          </div>
          <span className="font-heading font-black text-base text-gray-900 tracking-tight">Smart <span className="text-primary-500">Learning</span></span>
        </Link>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-xs font-bold text-orange-500">
            <Flame className="w-4 h-4" />
            {state.profile.streak}
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-primary-500">
            <Zap className="w-4 h-4" />
            {state.profile.xp}
          </div>
          <button
            onClick={() => setMobileOpen(true)}
            className="w-9 h-9 rounded-lg bg-gray-50 flex items-center justify-center"
          >
            <Menu className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </header>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-gray-100 z-50 flex items-center justify-around py-2 px-1 safe-area-pb">
        {navItems.slice(0, 5).map(item => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 py-1 px-2 rounded-xl transition-all ${
                isActive ? 'text-primary-600' : 'text-gray-600 font-medium'
              }`}
            >
              <div className={`relative p-1.5 rounded-xl ${isActive ? 'bg-primary-50' : ''}`}>
                <Icon className="w-5 h-5" />
                {isActive && (
                  <motion.div
                    layoutId="mobile-nav"
                    className="absolute inset-0 bg-primary-100 rounded-xl -z-10"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </div>
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
        <button
          onClick={() => setMobileOpen(true)}
          className="flex flex-col items-center gap-1 py-1 px-2 text-gray-600 font-medium"
        >
          <div className="p-1.5"><Menu className="w-5 h-5" /></div>
          <span className="text-[10px] font-medium">More</span>
        </button>
      </nav>

      {/* Mobile slide menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-black/30 z-[60]"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="lg:hidden fixed top-0 right-0 bottom-0 w-72 bg-white z-[70] flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
                <span className="font-heading font-bold text-gray-800">Menu</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="w-9 h-9 rounded-lg bg-gray-50 flex items-center justify-center"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
              <nav className="flex-1 px-3 py-4 space-y-1">
                {navItems.map(item => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`nav-link ${isActive ? 'active' : 'text-gray-500 hover:text-gray-800'}`}
                    >
                      <Icon className="w-[18px] h-[18px]" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
              <div className="px-5 py-4 border-t border-gray-50">
                <button onClick={() => { setShowLogoutModal(true); setMobileOpen(false); }} className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-rose-500 bg-rose-50 rounded-xl">
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Logout Modal */}
      <AnimatePresence>
        {showLogoutModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowLogoutModal(false)} />
            <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }} className="relative bg-white rounded-[2rem] p-6 max-w-sm w-full shadow-2xl text-center">
              <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center mx-auto mb-4 text-rose-500">
                <LogOut className="w-8 h-8" />
              </div>
              <h3 className="font-heading font-bold text-xl text-gray-900 mb-2">Log out of Smart Learning?</h3>
              <p className="text-sm text-gray-500 mb-6">Your learning progress stays saved on this device.</p>
              <div className="flex gap-3">
                <button onClick={() => setShowLogoutModal(false)} className="flex-1 py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-colors">Cancel</button>
                <button onClick={() => { 
                  setShowLogoutModal(false); 
                  router.push('/');
                  setTimeout(() => dispatch({ type: 'RESET_APP' }), 100);
                }} className="flex-1 py-3 px-4 bg-rose-500 hover:bg-rose-600 text-white font-semibold rounded-xl shadow-lg shadow-rose-500/30 transition-all">Logout</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
