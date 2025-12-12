'use client';

import { motion } from 'framer-motion';
import { Music2, Radio, User } from 'lucide-react';
import { useUIStore } from '@/store/uiStore';

export function BottomNav() {
    const { currentView, setCurrentView } = useUIStore();

    const tabs = [
        { id: 'mixer' as const, label: 'Mix', icon: Music2 },
        { id: 'feed' as const, label: 'Feed', icon: Radio },
        { id: 'profile' as const, label: 'Profile', icon: User },
    ];

    return (
        <div className="fixed bottom-0 left-0 right-0 sm:bottom-6 z-50 flex justify-center pointer-events-none">
            <nav className="w-full sm:w-auto flex items-center justify-around sm:justify-center sm:gap-1 py-2 sm:py-2 px-2 sm:px-2 bg-black/80 sm:bg-black/60 backdrop-blur-xl border-t sm:border border-white/10 safe-area-bottom sm:rounded-full shadow-2xl pointer-events-auto">
                {tabs.map((tab) => {
                    const isActive = currentView === tab.id;
                    const Icon = tab.icon;

                    return (
                        <motion.button
                            key={tab.id}
                            className={`relative flex flex-col items-center gap-0.5 sm:gap-1 px-6 sm:px-6 py-2 sm:py-2 rounded-lg sm:rounded-full transition-all min-h-[50px] sm:min-h-[44px] min-w-[64px] ${isActive ? 'text-white' : 'text-white/40 hover:text-white/60 hover:bg-white/5'
                                }`}
                            onClick={() => setCurrentView(tab.id)}
                            whileTap={{ scale: 0.95 }}
                        >
                            {isActive && (
                                <motion.div
                                    className="absolute inset-0 bg-white/10 rounded-lg sm:rounded-full"
                                    layoutId="activeTabBg"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            <motion.div
                                className="relative z-10"
                                animate={{
                                    scale: isActive ? 1.1 : 1,
                                    y: isActive ? -1 : 0,
                                }}
                            >
                                <Icon size={20} className="sm:w-[20px] sm:h-[20px]" strokeWidth={isActive ? 2.5 : 2} />
                            </motion.div>
                            <span className="relative z-10 text-[10px] font-medium">{tab.label}</span>
                        </motion.button>
                    );
                })}
            </nav>
        </div>
    );
}
