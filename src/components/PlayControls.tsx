'use client';

import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, SkipBack, SkipForward } from 'lucide-react';
import { useAudioStore } from '@/store/audioStore';
import { useState, useEffect } from 'react';
import { getAudioEngine } from '@/lib/audioEngine';

export function PlayControls() {
    const { isPlaying, setIsPlaying, masterVolume, setMasterVolume, activeStems } = useAudioStore();
    const [isMuted, setIsMuted] = useState(false);
    const audioEngine = getAudioEngine();

    const togglePlay = async () => {
        const activeStemIds = Object.values(activeStems)
            .filter(stem => stem !== null)
            .map(stem => stem!.id);

        if (activeStemIds.length === 0) {
            alert('🎵 Please select at least one stem to play!\n\nSwipe left or right on the stem cards to choose tracks.');
            return;
        }

        try {
            if (isPlaying) {
                audioEngine.pause();
                setIsPlaying(false);
            } else {
                // Load stems if not already loaded
                for (const stem of Object.values(activeStems)) {
                    if (stem) {
                        try {
                            await audioEngine.loadStem(stem);
                        } catch (error) {
                            const errorMsg = error instanceof Error ? error.message : 'Failed to load audio';
                            alert(`❌ ${errorMsg}\n\nSee ADD_AUDIO_FILES.md for instructions on adding audio files.`);
                            return;
                        }
                    }
                }

                await audioEngine.play(activeStemIds);
                setIsPlaying(true);
            }
        } catch (error) {
            console.error('Playback error:', error);
            const errorMsg = error instanceof Error ? error.message : 'Unknown playback error';
            alert(`❌ Playback Error\n\n${errorMsg}\n\nPlease add audio files to /public/audio/ directory.\nSee ADD_AUDIO_FILES.md for instructions.`);
        }
    };

    const toggleMute = () => {
        if (isMuted) {
            setMasterVolume(0.8);
            audioEngine.setMasterVolume(0.8);
        } else {
            setMasterVolume(0);
            audioEngine.setMasterVolume(0);
        }
        setIsMuted(!isMuted);
    };

    // Update audio engine volume when master volume changes
    useEffect(() => {
        audioEngine.setMasterVolume(masterVolume);
    }, [masterVolume]);

    return (
        <div className="flex items-center justify-center gap-4">
            {/* Skip Back */}
            <motion.button
                className="p-2 rounded-full text-white/50 hover:text-white/80 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
            >
                <SkipBack size={20} />
            </motion.button>

            {/* Play/Pause Button */}
            <motion.button
                className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-black"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={togglePlay}
            >
                {isPlaying ? (
                    <Pause size={24} fill="black" />
                ) : (
                    <Play size={24} fill="black" className="ml-1" />
                )}
            </motion.button>

            {/* Skip Forward */}
            <motion.button
                className="p-2 rounded-full text-white/50 hover:text-white/80 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
            >
                <SkipForward size={20} />
            </motion.button>

            {/* Volume Control */}
            <motion.button
                className="p-2 rounded-full text-white/50 hover:text-white/80 transition-colors ml-4"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleMute}
            >
                {isMuted || masterVolume === 0 ? (
                    <VolumeX size={20} />
                ) : (
                    <Volume2 size={20} />
                )}
            </motion.button>
        </div>
    );
}
