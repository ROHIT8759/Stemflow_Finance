'use client';

import { motion } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { getAudioEngine } from '@/lib/audioEngine';
import { useAudioStore } from '@/store/audioStore';

interface VibeSliderProps {
  value: number;
  onChange: (value: number) => void;
}

export function VibeSlider({ value, onChange }: VibeSliderProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const { vibeSettings } = useAudioStore();
  const audioEngine = getAudioEngine();

  const handleInteraction = (clientX: number) => {
    if (!sliderRef.current) return;

    const rect = sliderRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    onChange(percentage);
  };

  // Apply vibe settings to audio engine when they change
  useEffect(() => {
    audioEngine.applyVibeSettings(vibeSettings);
  }, [vibeSettings]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    handleInteraction(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleInteraction(e.clientX);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    handleInteraction(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging) {
      handleInteraction(e.touches[0].clientX);
    }
  };

  // Determine vibe label and color based on value
  const getVibeInfo = () => {
    if (value < 25) return { label: 'Chill', emoji: '🌙', color: '#4ECDC4' };
    if (value < 50) return { label: 'Mellow', emoji: '☀️', color: '#45B7D1' };
    if (value < 75) return { label: 'Groovy', emoji: '🔥', color: '#FFE66D' };
    return { label: 'Hype', emoji: '⚡', color: '#FF6B6B' };
  };

  const vibeInfo = getVibeInfo();

  return (
    <div className="w-full px-2 sm:px-4">
      {/* Vibe Label */}
      <motion.div
        className="flex items-center justify-center gap-1.5 sm:gap-2 mb-3 sm:mb-4"
        animate={{ scale: isDragging ? 1.05 : 1 }}
      >
        <Sparkles size={16} className="sm:w-[18px] sm:h-[18px]" style={{ color: vibeInfo.color }} />
        <span className="text-xs sm:text-sm font-medium text-white/60">VIBE</span>
        <motion.span
          className="text-base sm:text-lg font-bold"
          style={{ color: vibeInfo.color }}
          key={vibeInfo.label}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {vibeInfo.emoji} {vibeInfo.label}
        </motion.span>
      </motion.div>

      {/* Slider Track */}
      <div
        ref={sliderRef}
        className="relative h-12 sm:h-14 rounded-full cursor-pointer select-none overflow-hidden backdrop-blur-md bg-black/40 border border-white/10 shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
      >
        {/* Gradient background */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background: 'linear-gradient(90deg, #4ECDC4, #45B7D1, #FFE66D, #FF6B6B)',
          }}
        />

        {/* Glass reflection */}
        <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent opacity-50" />

        {/* Active fill glow */}
        <motion.div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-transparent to-white/20"
          style={{ width: `${value}%` }}
          animate={{ opacity: isDragging ? 0.8 : 0.4 }}
        />

        {/* Draggable Thumb */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-[0_0_20px_rgba(255,255,255,0.3)] flex items-center justify-center border border-white/50 z-10"
          style={{ left: `${value}%`, x: '-50%' }}
          animate={{
            scale: isDragging ? 1.1 : 1,
            boxShadow: isDragging
              ? '0 0 30px rgba(255,255,255,0.6)'
              : '0 4px 15px rgba(0,0,0,0.3)',
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        >
          <span className="text-xl sm:text-2xl select-none pointer-events-none">{vibeInfo.emoji}</span>
        </motion.div>

        {/* Endpoints labels */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[10px] sm:text-xs font-bold text-white/50 uppercase tracking-wider pointer-events-none">
          Chill
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] sm:text-xs font-bold text-white/50 uppercase tracking-wider pointer-events-none">
          Hype
        </div>
      </div>

      {/* Vibe effect description */}
      <motion.p
        className="text-center text-xs text-white/40 mt-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {value < 50 ? 'Slower tempo • More reverb • Dreamy vibes' : 'Faster tempo • Crisp sounds • High energy'}
      </motion.p>
    </div>
  );
}
