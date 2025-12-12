'use client';

import { AnimatePresence } from 'framer-motion';
import { StemStack, BottomNav, NowPlayingFeed, ProfileView, Onboarding } from '@/components';
import { useUIStore } from '@/store/uiStore';

export default function Home() {
  const { currentView, showOnboarding } = useUIStore();

  return (
    <div className="flex flex-col h-screen bg-black text-white overflow-hidden">
      {/* Onboarding */}
      <AnimatePresence>
        {showOnboarding && <Onboarding />}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          {currentView === 'mixer' && (
            <div key="mixer" className="h-full">
              <StemStack />
            </div>
          )}
          {currentView === 'feed' && (
            <div key="feed" className="h-full">
              <NowPlayingFeed />
            </div>
          )}
          {currentView === 'profile' && (
            <div key="profile" className="h-full">
              <ProfileView />
            </div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
}
