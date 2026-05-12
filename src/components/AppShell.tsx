'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useApp } from '@/lib/store';
import Navbar from './Navbar';
import CelebrationOverlay from './CelebrationOverlay';
import { useEffect, useState } from 'react';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { state } = useApp();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Redirect to landing page if not onboarded
  useEffect(() => {
    if (mounted && !state.isOnboarded && pathname !== '/') {
      router.replace('/');
    }
  }, [mounted, state.isOnboarded, pathname, router]);

  // Don't show sidebar padding on landing page or when not onboarded
  const showSidebar = state.isOnboarded && pathname !== '/';

  return (
    <div className="flex flex-col lg:flex-row min-h-screen">
      <Navbar />
      <main className={`flex-1 w-full flex flex-col transition-all duration-300 ${showSidebar ? 'lg:pl-64' : ''}`}>
        {children}
      </main>
      <CelebrationOverlay />
    </div>
  );
}
