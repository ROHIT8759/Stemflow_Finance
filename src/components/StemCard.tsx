'use client';

import { motion } from 'framer-motion';
import { Stem, StemType } from '@/types';
import { STEM_CONFIG } from '@/data/stems';
import { BadgeCheck, Music } from 'lucide-react';
import { Waveform } from './Waveform';

interface StemCardProps {
  stem: Stem | null;
  type: StemType;
  isActive: boolean;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
}

export function StemCard({ stem, type, isActive, onSwipeLeft, onSwipeRight }: StemCardProps) {
  const config = STEM_CONFIG[type];

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: { offset: { x: number } }
  ) => {
    const threshold = 100;
    if (info.offset.x > threshold) {
      onSwipeRight();
    } else if (info.offset.x < -threshold) {
      onSwipeLeft();
    }
  };

  if (!stem) {
    return (
      <motion.div
        className={`relative h-28 sm:h-32 md:h-36 rounded-xl sm:rounded-2xl border border-white/10 flex items-center justify-center overflow-hidden backdrop-blur-md bg-white/5 group`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${config.bgGradient} opacity-10 group-hover:opacity-20 transition-opacity duration-500`} />

        <div className="text-center relative z-10">
          <span className="text-3xl sm:text-4xl md:text-5xl mb-1 sm:mb-2 block opacity-50 group-hover:opacity-80 transition-opacity duration-300 scale-90 group-hover:scale-100 transform transition-transform">{config.icon}</span>
          <p className="text-white/40 group-hover:text-white/60 text-xs sm:text-sm font-medium tracking-wide transition-colors">Swipe to add {config.label}</p>
        </div>

        {/* Swipe hints */}
        <motion.div
          className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20"
          animate={{ x: [-5, 0, -5], opacity: [0.2, 0.5, 0.2] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          ←
        </motion.div>
        <motion.div
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30"
          animate={{ x: [5, 0, 5] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          →
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className={`relative h-28 sm:h-32 md:h-36 rounded-xl sm:rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing border border-white/10 backdrop-blur-xl bg-black/40 shadow-lg ${isActive ? 'ring-1 ring-white/30 shadow-[0_0_30px_-10px_rgba(255,255,255,0.1)]' : ''
        }`}
      style={{ backgroundColor: isActive ? `${stem.color}10` : 'rgba(0,0,0,0.4)' }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragEnd={handleDragEnd}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
    >
      {/* Gradient overlay */}
      <div
        className="absolute inset-0 opacity-20 transition-opacity duration-500"
        style={{
          background: `linear-gradient(135deg, ${stem.color}40, transparent)`
        }}
      />

      {/* Waveform background */}
      <div className="absolute inset-0 opacity-30 mix-blend-screen">
        <Waveform data={stem.waveformData} color={stem.color} isPlaying={isActive} />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-between p-3 sm:p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="text-xl sm:text-2xl filter drop-shadow-lg">{config.icon}</span>
            <span className="text-[10px] sm:text-xs font-bold text-white/80 uppercase tracking-wider drop-shadow-md">
              {config.label}
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs text-white/60 font-medium bg-black/20 px-2 py-0.5 rounded-full backdrop-blur-sm">
            <Music size={12} />
            <span>{stem.bpm} BPM</span>
            {stem.key !== '-' && <span>• {stem.key}</span>}
          </div>
        </div>

        <div>
          <h3 className="font-bold text-white text-lg leading-tight drop-shadow-md">{stem.title}</h3>
          <div className="flex items-center gap-1.5 mt-1">
            <img
              src={stem.artist.avatar}
              alt={stem.artist.name}
              className="w-5 h-5 rounded-full bg-white/10 ring-1 ring-white/20"
            />
            <span className="text-sm text-white/80 font-medium">{stem.artist.name}</span>
            {stem.artist.verified && (
              <BadgeCheck size={14} className="text-blue-400 drop-shadow-sm" />
            )}
          </div>
        </div>
      </div>

      {/* Swipe indicators */}
      <motion.div
        className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/20 backdrop-blur-sm border border-white/5 flex items-center justify-center text-white/50 opacity-0 group-hover:opacity-100 transition-opacity"
        whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.1)' }}
      >
        ←
      </motion.div>
      <motion.div
        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/20 backdrop-blur-sm border border-white/5 flex items-center justify-center text-white/50 opacity-0 group-hover:opacity-100 transition-opacity"
        whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.1)' }}
      >
        →
      </motion.div>
    </motion.div>
  );
}
