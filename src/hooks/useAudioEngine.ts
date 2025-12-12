'use client';

import { useEffect, useRef, useCallback } from 'react';
import * as Tone from 'tone';
import { useAudioStore } from '@/store/audioStore';

export function useAudioEngine() {
  const { 
    isPlaying, 
    activeStems, 
    vibeSettings, 
    masterVolume,
    setIsPlaying 
  } = useAudioStore();

  const playersRef = useRef<{
    vocals: Tone.Player | null;
    drums: Tone.Player | null;
    melody: Tone.Player | null;
  }>({
    vocals: null,
    drums: null,
    melody: null,
  });

  const effectsRef = useRef<{
    filter: Tone.Filter | null;
    reverb: Tone.Reverb | null;
    pitchShift: Tone.PitchShift | null;
  }>({
    filter: null,
    reverb: null,
    pitchShift: null,
  });

  // Initialize audio context and effects
  const initAudio = useCallback(async () => {
    if (Tone.getContext().state !== 'running') {
      await Tone.start();
    }

    // Create effects chain
    if (!effectsRef.current.filter) {
      effectsRef.current.filter = new Tone.Filter(vibeSettings.filterFreq, 'lowpass').toDestination();
      effectsRef.current.reverb = new Tone.Reverb({ decay: 2, wet: vibeSettings.reverbMix });
      effectsRef.current.pitchShift = new Tone.PitchShift({ pitch: vibeSettings.pitch });

      // Connect effects chain
      effectsRef.current.pitchShift.connect(effectsRef.current.reverb);
      effectsRef.current.reverb.connect(effectsRef.current.filter);
    }
  }, [vibeSettings.filterFreq, vibeSettings.reverbMix, vibeSettings.pitch]);

  // Update effects based on vibe settings
  useEffect(() => {
    if (effectsRef.current.filter) {
      effectsRef.current.filter.frequency.rampTo(vibeSettings.filterFreq, 0.1);
    }
    if (effectsRef.current.reverb) {
      effectsRef.current.reverb.wet.rampTo(vibeSettings.reverbMix, 0.1);
    }
    if (effectsRef.current.pitchShift) {
      effectsRef.current.pitchShift.pitch = vibeSettings.pitch;
    }
    
    // Update playback rate for tempo changes
    Object.values(playersRef.current).forEach(player => {
      if (player) {
        player.playbackRate = vibeSettings.tempo;
      }
    });
  }, [vibeSettings]);

  // Update master volume
  useEffect(() => {
    Tone.getDestination().volume.value = Tone.gainToDb(masterVolume);
  }, [masterVolume]);

  // Handle play/pause
  useEffect(() => {
    if (isPlaying) {
      initAudio().then(() => {
        Object.values(playersRef.current).forEach(player => {
          if (player && player.loaded) {
            player.start();
          }
        });
      });
    } else {
      Object.values(playersRef.current).forEach(player => {
        if (player) {
          player.stop();
        }
      });
    }
  }, [isPlaying, initAudio]);

  // Load stems when they change
  useEffect(() => {
    const loadStems = async () => {
      const stemTypes = ['vocals', 'drums', 'melody'] as const;
      
      for (const type of stemTypes) {
        const stem = activeStems[type];
        const currentPlayer = playersRef.current[type];
        
        if (stem && stem.audioUrl) {
          // Dispose of old player if exists
          if (currentPlayer) {
            currentPlayer.stop();
            currentPlayer.dispose();
          }
          
          // Create new player
          try {
            const player = new Tone.Player({
              url: stem.audioUrl,
              loop: true,
              playbackRate: vibeSettings.tempo,
              onload: () => {
                console.log(`Loaded ${type}: ${stem.title}`);
              },
            });
            
            // Connect to effects chain
            if (effectsRef.current.pitchShift) {
              player.connect(effectsRef.current.pitchShift);
            } else {
              player.toDestination();
            }
            
            playersRef.current[type] = player;
            
            // Start playing if currently playing
            if (isPlaying && player.loaded) {
              player.start();
            }
          } catch {
            console.error(`Failed to load ${type}`);
          }
        } else if (!stem && currentPlayer) {
          currentPlayer.stop();
          currentPlayer.dispose();
          playersRef.current[type] = null;
        }
      }
    };

    loadStems();
  }, [activeStems, isPlaying, vibeSettings.tempo]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      Object.values(playersRef.current).forEach(player => {
        if (player) {
          player.stop();
          player.dispose();
        }
      });
      Object.values(effectsRef.current).forEach(effect => {
        if (effect) {
          effect.dispose();
        }
      });
    };
  }, []);

  const play = useCallback(async () => {
    await initAudio();
    setIsPlaying(true);
  }, [initAudio, setIsPlaying]);

  const pause = useCallback(() => {
    setIsPlaying(false);
  }, [setIsPlaying]);

  const stop = useCallback(() => {
    setIsPlaying(false);
    Object.values(playersRef.current).forEach(player => {
      if (player) {
        player.seek(0);
      }
    });
  }, [setIsPlaying]);

  return {
    play,
    pause,
    stop,
    isPlaying,
  };
}
