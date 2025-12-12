'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ChevronRight, Music, Zap, DollarSign } from 'lucide-react';
import { useUIStore } from '@/store/uiStore';

const ONBOARDING_STEPS = [
    {
        icon: Music,
        title: 'Swipe to Mix',
        description: 'Browse through stems from indie artists. Swipe left or right to find the perfect vocals, drums, and melody.',
        emoji: '🎵',
        color: 'from-pink-500 to-rose-500',
    },
    {
        icon: Zap,
        title: 'Set Your Vibe',
        description: 'Use the Vibe slider to transform your mix from chill to hype. AI adjusts tempo and effects in real-time.',
        emoji: '⚡',
        color: 'from-amber-500 to-orange-500',
    },
    {
        icon: DollarSign,
        title: 'Drop & Earn',
        description: 'When you love your remix, hit DROP to mint it. Original artists get paid automatically through Story Protocol.',
        emoji: '💎',
        color: 'from-violet-500 to-purple-500',
    },
];

export function Onboarding() {
    const [step, setStep] = useState(0);
    const { setShowOnboarding } = useUIStore();

    const handleNext = () => {
        if (step < ONBOARDING_STEPS.length - 1) {
            setStep(step + 1);
        } else {
            setShowOnboarding(false);
        }
    };

    const handleSkip = () => {
        setShowOnboarding(false);
    };

    const currentStep = ONBOARDING_STEPS[step];
    const Icon = currentStep.icon;

    return (
        <motion.div
            className="fixed inset-0 z-50 bg-black flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            {/* Skip button */}
            <div className="flex justify-end p-4">
                <motion.button
                    className="text-white/50 text-sm hover:text-white transition-colors"
                    onClick={handleSkip}
                    whileHover={{ scale: 1.05 }}
                >
                    Skip
                </motion.button>
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col items-center justify-center px-8">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        className="flex flex-col items-center text-center"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.3 }}
                    >
                        {/* Icon */}
                        <motion.div
                            className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${currentStep.color} flex items-center justify-center mb-8`}
                            animate={{
                                scale: [1, 1.05, 1],
                                rotate: [0, 5, -5, 0],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                repeatType: 'reverse',
                            }}
                        >
                            <Icon size={48} className="text-white" />
                        </motion.div>

                        {/* Emoji */}
                        <motion.span
                            className="text-6xl mb-6"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            {currentStep.emoji}
                        </motion.span>

                        {/* Title */}
                        <h2 className="text-3xl font-bold text-white mb-4">
                            {currentStep.title}
                        </h2>

                        {/* Description */}
                        <p className="text-white/60 text-lg leading-relaxed max-w-xs">
                            {currentStep.description}
                        </p>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Progress dots */}
            <div className="flex justify-center gap-2 mb-8">
                {ONBOARDING_STEPS.map((_, index) => (
                    <motion.div
                        key={index}
                        className={`w-2 h-2 rounded-full ${index === step ? 'bg-white' : 'bg-white/30'
                            }`}
                        animate={{ scale: index === step ? 1.2 : 1 }}
                    />
                ))}
            </div>

            {/* Next button */}
            <motion.button
                className="mx-8 mb-8 py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-lg flex items-center justify-center gap-2"
                onClick={handleNext}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
            >
                {step < ONBOARDING_STEPS.length - 1 ? (
                    <>
                        Next
                        <ChevronRight size={20} />
                    </>
                ) : (
                    "Let's Go! 🚀"
                )}
            </motion.button>
        </motion.div>
    );
}
