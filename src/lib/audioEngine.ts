// Real-time Audio Engine using Web Audio API
import { Stem, VibeSettings } from '@/types';

export class AudioEngine {
  private audioContext: AudioContext | null = null;
  private sources: Map<string, { buffer: AudioBuffer; source: AudioBufferSourceNode | null; gainNode: GainNode; startTime: number }> = new Map();
  private masterGain: GainNode | null = null;
  private isInitialized = false;
  private currentTime = 0;
  private playbackRate = 1.0;

  async initialize() {
    if (this.isInitialized) return;

    this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    this.masterGain = this.audioContext.createGain();
    this.masterGain.connect(this.audioContext.destination);
    this.masterGain.gain.value = 0.8;

    this.isInitialized = true;
  }

  async loadStem(stem: Stem): Promise<void> {
    if (!this.audioContext) await this.initialize();
    if (!this.audioContext) throw new Error('AudioContext not initialized');

    try {
      // Check if already loaded
      if (this.sources.has(stem.id)) {
        return;
      }

      const response = await fetch(stem.audioUrl);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const arrayBuffer = await response.arrayBuffer();
      const audioBuffer = await this.audioContext.decodeAudioData(arrayBuffer);

      const gainNode = this.audioContext.createGain();
      gainNode.connect(this.masterGain!);
      gainNode.gain.value = 1.0;

      this.sources.set(stem.id, {
        buffer: audioBuffer,
        source: null,
        gainNode,
        startTime: 0
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      console.error(`Failed to load stem ${stem.id} from ${stem.audioUrl}:`, errorMessage);
      throw new Error(`Audio file not found: ${stem.title}. Please add audio files to /public/audio/ directory. See AUDIO_SETUP_GUIDE.md for instructions.`);
    }
  }

  async play(stemIds: string[]) {
    if (!this.audioContext) await this.initialize();
    if (!this.audioContext) throw new Error('AudioContext not initialized');

    // Resume context if suspended (for autoplay policies)
    if (this.audioContext.state === 'suspended') {
      await this.audioContext.resume();
    }

    const currentTime = this.audioContext.currentTime;

    // Start all loaded stems in sync
    for (const stemId of stemIds) {
      const stemData = this.sources.get(stemId);
      if (!stemData) continue;

      // Create new source node
      const source = this.audioContext.createBufferSource();
      source.buffer = stemData.buffer;
      source.playbackRate.value = this.playbackRate;
      source.loop = true;
      source.connect(stemData.gainNode);

      // Start from current position
      source.start(0, this.currentTime % stemData.buffer.duration);
      
      stemData.source = source;
      stemData.startTime = currentTime - this.currentTime;
    }
  }

  pause() {
    if (!this.audioContext) return;

    const currentTime = this.audioContext.currentTime;

    // Stop all sources and calculate current position
    for (const [_, stemData] of this.sources) {
      if (stemData.source) {
        const elapsed = currentTime - stemData.startTime;
        this.currentTime = elapsed % stemData.buffer.duration;
        stemData.source.stop();
        stemData.source = null;
      }
    }
  }

  stop() {
    this.pause();
    this.currentTime = 0;
  }

  setMasterVolume(volume: number) {
    if (!this.masterGain) return;
    this.masterGain.gain.value = Math.max(0, Math.min(1, volume));
  }

  setStemVolume(stemId: string, volume: number) {
    const stemData = this.sources.get(stemId);
    if (!stemData) return;
    stemData.gainNode.gain.value = Math.max(0, Math.min(1, volume));
  }

  applyVibeSettings(vibeSettings: VibeSettings) {
    // Update playback rate based on tempo
    this.playbackRate = vibeSettings.tempo;

    // Apply to all active sources
    for (const [_, stemData] of this.sources) {
      if (stemData.source) {
        stemData.source.playbackRate.value = this.playbackRate;
      }
    }

    // TODO: Implement pitch shifting, filters, and reverb
    // This would require additional audio nodes and processing
  }

  removeStem(stemId: string) {
    const stemData = this.sources.get(stemId);
    if (!stemData) return;

    if (stemData.source) {
      stemData.source.stop();
      stemData.source.disconnect();
    }
    stemData.gainNode.disconnect();
    this.sources.delete(stemId);
  }

  async unloadAll() {
    for (const [stemId] of this.sources) {
      this.removeStem(stemId);
    }
    this.sources.clear();
    this.currentTime = 0;
  }

  getCurrentTime(): number {
    if (!this.audioContext) return 0;
    
    for (const [_, stemData] of this.sources) {
      if (stemData.source && stemData.buffer) {
        const elapsed = this.audioContext.currentTime - stemData.startTime;
        return elapsed % stemData.buffer.duration;
      }
    }
    
    return this.currentTime;
  }

  getDuration(stemId: string): number {
    const stemData = this.sources.get(stemId);
    return stemData?.buffer.duration || 0;
  }

  isPlaying(): boolean {
    for (const [_, stemData] of this.sources) {
      if (stemData.source) return true;
    }
    return false;
  }
}

// Singleton instance
let audioEngineInstance: AudioEngine | null = null;

export function getAudioEngine(): AudioEngine {
  if (!audioEngineInstance) {
    audioEngineInstance = new AudioEngine();
  }
  return audioEngineInstance;
}
