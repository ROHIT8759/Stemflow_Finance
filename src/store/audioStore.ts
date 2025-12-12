// Audio Engine Store - Manages Tone.js audio state
import { create } from 'zustand';
import { Stem, VibeSettings, StemType } from '@/types';
import { DEFAULT_VIBE } from '@/data/stems';

interface AudioState {
  isPlaying: boolean;
  isLoaded: boolean;
  masterVolume: number;
  bpm: number;
  
  // Active stems
  activeStems: {
    vocals: Stem | null;
    drums: Stem | null;
    melody: Stem | null;
  };
  
  // Vibe settings
  vibeSettings: VibeSettings;
  
  // Actions
  setActiveStem: (type: StemType, stem: Stem | null) => void;
  setVibeSettings: (settings: Partial<VibeSettings>) => void;
  setVibeValue: (value: number) => void;
  setIsPlaying: (playing: boolean) => void;
  setMasterVolume: (volume: number) => void;
  setBpm: (bpm: number) => void;
  resetStems: () => void;
}

export const useAudioStore = create<AudioState>((set) => ({
  isPlaying: false,
  isLoaded: false,
  masterVolume: 0.8,
  bpm: 120,
  
  activeStems: {
    vocals: null,
    drums: null,
    melody: null,
  },
  
  vibeSettings: DEFAULT_VIBE,
  
  setActiveStem: (type, stem) =>
    set((state) => ({
      activeStems: {
        ...state.activeStems,
        [type]: stem,
      },
    })),
  
  setVibeSettings: (settings) =>
    set((state) => ({
      vibeSettings: {
        ...state.vibeSettings,
        ...settings,
      },
    })),
  
  setVibeValue: (value) =>
    set(() => {
      // Map vibe value (0-100) to audio parameters
      // 0 = Chill, 100 = Hype
      const tempo = 0.8 + (value / 100) * 0.4; // 0.8x to 1.2x speed
      const pitch = Math.round((value - 50) / 25); // -2 to +2 semitones
      const filterFreq = 2000 + (value / 100) * 18000; // 2kHz to 20kHz
      const reverbMix = 0.4 - (value / 100) * 0.3; // 0.4 to 0.1 (more reverb when chill)
      
      return {
        vibeSettings: {
          value,
          tempo,
          pitch,
          filterFreq,
          reverbMix,
        },
      };
    }),
  
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  
  setMasterVolume: (volume) => set({ masterVolume: volume }),
  
  setBpm: (bpm) => set({ bpm }),
  
  resetStems: () =>
    set({
      activeStems: {
        vocals: null,
        drums: null,
        melody: null,
      },
      vibeSettings: DEFAULT_VIBE,
    }),
}));
