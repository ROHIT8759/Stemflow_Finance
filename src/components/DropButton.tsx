'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Zap, Loader2, Check, Share2 } from 'lucide-react';

interface DropButtonProps {
    disabled: boolean;
    onDrop: () => Promise<void>;
}

export function DropButton({ disabled, onDrop }: DropButtonProps) {
    const [state, setState] = useState<'idle' | 'loading' | 'success'>('idle');
    const [showRipple, setShowRipple] = useState(false);

    const handleClick = async () => {
        if (disabled || state !== 'idle') return;

        setShowRipple(true);
        setState('loading');

        try {
            await onDrop();
            setState('success');
            setTimeout(() => {
                setState('idle');
                setShowRipple(false);
            }, 2000);
        } catch {
            setState('idle');
            setShowRipple(false);
        }
    };

    const buttonVariants = {
        idle: {
            scale: 1,
            boxShadow: '0 0 30px rgba(139, 92, 246, 0.3)',
        },
        hover: {
            scale: 1.05,
            boxShadow: '0 0 50px rgba(139, 92, 246, 0.5)',
        },
        tap: {
            scale: 0.95,
        },
        disabled: {
            scale: 1,
            opacity: 0.5,
        },
    };

    const iconVariants = {
        idle: { rotate: 0 },
        loading: { rotate: 360 },
        success: { scale: [1, 1.2, 1] },
    };

    return (
        <div className="relative flex flex-col items-center">
            {/* Ripple effect */}
            <AnimatePresence>
                {showRipple && (
                    <motion.div
                        className="absolute inset-0 rounded-full bg-purple-500/30"
                        initial={{ scale: 0.8, opacity: 1 }}
                        animate={{ scale: 2, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6 }}
                    />
                )}
            </AnimatePresence>

            {/* Glow ring */}
            <motion.div
                className="absolute inset-0 rounded-full"
                animate={{
                    boxShadow: disabled
                        ? 'none'
                        : [
                            '0 0 20px rgba(139, 92, 246, 0.3)',
                            '0 0 40px rgba(139, 92, 246, 0.5)',
                            '0 0 20px rgba(139, 92, 246, 0.3)',
                        ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
            />

            {/* Main button */}
            <motion.button
                className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center text-white font-bold text-lg ${disabled
                        ? 'bg-gray-600 cursor-not-allowed'
                        : 'bg-gradient-to-br from-purple-500 via-violet-500 to-fuchsia-500 cursor-pointer'
                    }`}
                variants={buttonVariants}
                initial="idle"
                animate={disabled ? 'disabled' : 'idle'}
                whileHover={disabled ? undefined : 'hover'}
                whileTap={disabled ? undefined : 'tap'}
                onClick={handleClick}
                disabled={disabled || state !== 'idle'}
            >
                {/* Inner glow */}
                <div className="absolute inset-1 rounded-full bg-gradient-to-br from-white/20 to-transparent" />

                {/* Icon */}
                <AnimatePresence mode="wait">
                    {state === 'idle' && (
                        <motion.div
                            key="idle"
                            variants={iconVariants}
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                        >
                            <Zap size={28} className="sm:w-8 sm:h-8 relative z-10" />
                        </motion.div>
                    )}
                    {state === 'loading' && (
                        <motion.div
                            key="loading"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1, rotate: 360 }}
                            exit={{ opacity: 0 }}
                            transition={{ rotate: { duration: 1, repeat: Infinity, ease: 'linear' } }}
                        >
                            <Loader2 size={28} className="sm:w-8 sm:h-8 relative z-10" />
                        </motion.div>
                    )}
                    {state === 'success' && (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: [1, 1.3, 1] }}
                            exit={{ opacity: 0, scale: 0.5 }}
                        >
                            <Check size={28} className="sm:w-8 sm:h-8 relative z-10" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>

            {/* Label */}
            <motion.span
                className="mt-2 sm:mt-3 text-xs sm:text-sm font-semibold text-white/80"
                animate={{ opacity: disabled ? 0.5 : 1 }}
            >
                {state === 'idle' && 'DROP IT'}
                {state === 'loading' && 'MINTING...'}
                {state === 'success' && 'DROPPED! 🎉'}
            </motion.span>

            {/* Success actions */}
            <AnimatePresence>
                {state === 'success' && (
                    <motion.div
                        className="flex gap-2 mt-2 sm:mt-3"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                    >
                        <motion.button
                            className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 bg-white/10 rounded-full text-xs sm:text-sm text-white/80 hover:bg-white/20 transition-colors min-h-[36px]"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Share2 size={12} className="sm:w-[14px] sm:h-[14px]" />
                            Share
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
