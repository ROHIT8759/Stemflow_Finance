// Demo stems data - simulating Sigma Music catalog
import { Stem, Artist, UserRemix, VibeSettings } from '@/types';
import { DEMO_IP_ASSETS } from '@/lib/demo-nft';

// Demo artists
export const DEMO_ARTISTS: Artist[] = [
  {
    id: 'artist-1',
    name: 'Luna Wave',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Luna',
    verified: true,
  },
  {
    id: 'artist-2',
    name: 'Midnight Echo',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Echo',
    verified: true,
  },
  {
    id: 'artist-3',
    name: 'Solar Beats',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Solar',
    verified: false,
  },
  {
    id: 'artist-4',
    name: 'Crystal Vibes',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Crystal',
    verified: true,
  },
  {
    id: 'artist-5',
    name: 'Neon Dreams',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Neon',
    verified: false,
  },
  {
    id: 'artist-6',
    name: 'Bass Theory',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bass',
    verified: true,
  },
];

// Generate fake waveform data
const generateWaveform = (length: number = 100): number[] => {
  return Array.from({ length }, () => Math.random() * 0.8 + 0.2);
};

// Demo vocal stems
// NOTE: Replace these audioUrl paths with your own audio files!
// Place audio files in /public/audio/vocals/ or use your own CDN URLs
export const VOCAL_STEMS: Stem[] = [
  {
    id: 'vocals-1',
    type: 'vocals',
    title: 'Midnight Serenade',
    artist: DEMO_ARTISTS[0],
    bpm: 120,
    key: 'Am',
    duration: 180,
    audioUrl: '/audio/vocals/midnight-serenade.mp3', // Replace with your audio file
    waveformData: generateWaveform(),
    color: '#FF6B6B',
    ipAssetId: DEMO_IP_ASSETS['vocals-1'],
  },
  {
    id: 'vocals-2',
    type: 'vocals',
    title: 'Summer Nights',
    artist: DEMO_ARTISTS[1],
    bpm: 128,
    key: 'C',
    duration: 195,
    audioUrl: '/audio/vocals/summer-nights.mp3', // Replace with your audio file
    waveformData: generateWaveform(),
    color: '#4ECDC4',
    ipAssetId: DEMO_IP_ASSETS['vocals-2'],
  },
  {
    id: 'vocals-3',
    type: 'vocals',
    title: 'Electric Dreams',
    artist: DEMO_ARTISTS[4],
    bpm: 132,
    key: 'F#m',
    duration: 210,
    audioUrl: '/audio/vocals/electric-dreams.mp3', // Replace with your audio file
    waveformData: generateWaveform(),
    color: '#A855F7',
    ipAssetId: DEMO_IP_ASSETS['vocals-3'],
  },
  {
    id: 'vocals-4',
    type: 'vocals',
    title: 'Lost in You',
    artist: DEMO_ARTISTS[3],
    bpm: 118,
    key: 'Dm',
    duration: 168,
    audioUrl: '/audio/vocals/lost-in-you.mp3', // Replace with your audio file
    waveformData: generateWaveform(),
    color: '#F472B6',
    ipAssetId: DEMO_IP_ASSETS['vocals-4'],
  },
];

// Demo drum stems
export const DRUM_STEMS: Stem[] = [
  {
    id: 'drums-1',
    type: 'drums',
    title: 'Trap Essentials',
    artist: DEMO_ARTISTS[2],
    bpm: 140,
    key: '-',
    duration: 180,
    audioUrl: '/audio/drums/trap-essentials.mp3', // Replace with your audio file
    waveformData: generateWaveform(),
    color: '#FFE66D',
    ipAssetId: DEMO_IP_ASSETS['drums-1'],
  },
  {
    id: 'drums-2',
    type: 'drums',
    title: 'Lo-Fi Grooves',
    artist: DEMO_ARTISTS[5],
    bpm: 85,
    key: '-',
    duration: 192,
    audioUrl: '/audio/drums/lofi-grooves.mp3', // Replace with your audio file
    waveformData: generateWaveform(),
    color: '#45B7D1',
    ipAssetId: DEMO_IP_ASSETS['drums-2'],
  },
  {
    id: 'drums-3',
    type: 'drums',
    title: 'Future Bass Kit',
    artist: DEMO_ARTISTS[2],
    bpm: 150,
    key: '-',
    duration: 175,
    audioUrl: '/audio/drums/future-bass.mp3', // Replace with your audio file
    waveformData: generateWaveform(),
    color: '#96F2D7',
    ipAssetId: DEMO_IP_ASSETS['drums-3'],
  },
  {
    id: 'drums-4',
    type: 'drums',
    title: 'House Rhythm',
    artist: DEMO_ARTISTS[5],
    bpm: 125,
    key: '-',
    duration: 200,
    audioUrl: '/audio/drums/house-rhythm.mp3', // Replace with your audio file
    waveformData: generateWaveform(),
    color: '#FFA94D',
    ipAssetId: DEMO_IP_ASSETS['drums-4'],
  },
];

// Demo melody stems
export const MELODY_STEMS: Stem[] = [
  {
    id: 'melody-1',
    type: 'melody',
    title: 'Synth Wave',
    artist: DEMO_ARTISTS[4],
    bpm: 120,
    key: 'Am',
    duration: 180,
    audioUrl: '/audio/melody/synth-wave.mp3', // Replace with your audio file
    waveformData: generateWaveform(),
    color: '#BE4BDB',
    ipAssetId: DEMO_IP_ASSETS['melody-1'],
  },
  {
    id: 'melody-2',
    type: 'melody',
    title: 'Piano Dreams',
    artist: DEMO_ARTISTS[0],
    bpm: 90,
    key: 'C',
    duration: 210,
    audioUrl: '/audio/melody/piano-dreams.mp3', // Replace with your audio file
    waveformData: generateWaveform(),
    color: '#748FFC',
    ipAssetId: DEMO_IP_ASSETS['melody-2'],
  },
  {
    id: 'melody-3',
    type: 'melody',
    title: 'Guitar Sunset',
    artist: DEMO_ARTISTS[3],
    bpm: 95,
    key: 'G',
    duration: 188,
    audioUrl: '/audio/melody/guitar-sunset.mp3', // Replace with your audio file
    waveformData: generateWaveform(),
    color: '#F783AC',
    ipAssetId: DEMO_IP_ASSETS['melody-3'],
  },
  {
    id: 'melody-4',
    type: 'melody',
    title: 'EDM Arps',
    artist: DEMO_ARTISTS[1],
    bpm: 128,
    key: 'Em',
    duration: 165,
    audioUrl: '/audio/melody/edm-arps.mp3', // Replace with your audio file
    waveformData: generateWaveform(),
    color: '#69DB7C',
    ipAssetId: DEMO_IP_ASSETS['melody-4'],
  },
];

// All stems grouped
export const ALL_STEMS = {
  vocals: VOCAL_STEMS,
  drums: DRUM_STEMS,
  melody: MELODY_STEMS,
};

// Default vibe settings
export const DEFAULT_VIBE: VibeSettings = {
  value: 50,
  tempo: 1.0,
  pitch: 0,
  filterFreq: 20000,
  reverbMix: 0.2,
};

// Demo remixes for the feed
export const DEMO_REMIXES: UserRemix[] = [
  {
    id: 'remix-1',
    mashup: {
      id: 'mashup-1',
      vocals: VOCAL_STEMS[0],
      drums: DRUM_STEMS[1],
      melody: MELODY_STEMS[0],
      createdAt: new Date(Date.now() - 3600000),
      likes: 234,
      plays: 1820,
      parentIpIds: [],
      royaltySplit: { vocalistShare: 45, producerShare: 45, remixerShare: 10 },
    },
    creator: {
      address: '0xABC...123',
      username: 'VibeCreator',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=VibeCreator',
    },
    timestamp: new Date(Date.now() - 3600000),
    vibeSettings: { ...DEFAULT_VIBE, value: 75 },
  },
  {
    id: 'remix-2',
    mashup: {
      id: 'mashup-2',
      vocals: VOCAL_STEMS[2],
      drums: DRUM_STEMS[0],
      melody: MELODY_STEMS[3],
      createdAt: new Date(Date.now() - 7200000),
      likes: 567,
      plays: 4230,
      parentIpIds: [],
      royaltySplit: { vocalistShare: 45, producerShare: 45, remixerShare: 10 },
    },
    creator: {
      address: '0xDEF...456',
      username: 'BeatMaster',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=BeatMaster',
    },
    timestamp: new Date(Date.now() - 7200000),
    vibeSettings: { ...DEFAULT_VIBE, value: 30 },
  },
  {
    id: 'remix-3',
    mashup: {
      id: 'mashup-3',
      vocals: VOCAL_STEMS[1],
      drums: DRUM_STEMS[2],
      melody: MELODY_STEMS[1],
      createdAt: new Date(Date.now() - 14400000),
      likes: 892,
      plays: 6780,
      parentIpIds: [],
      royaltySplit: { vocalistShare: 45, producerShare: 45, remixerShare: 10 },
    },
    creator: {
      address: '0xGHI...789',
      username: 'SoundWave',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=SoundWave',
    },
    timestamp: new Date(Date.now() - 14400000),
    vibeSettings: { ...DEFAULT_VIBE, value: 60 },
  },
];

// Stem type configuration
export const STEM_CONFIG = {
  vocals: {
    label: 'Vocals',
    icon: '🎤',
    gradient: 'from-pink-500 to-rose-500',
    bgGradient: 'from-pink-500/20 to-rose-500/20',
  },
  drums: {
    label: 'Drums',
    icon: '🥁',
    gradient: 'from-amber-500 to-orange-500',
    bgGradient: 'from-amber-500/20 to-orange-500/20',
  },
  melody: {
    label: 'Melody',
    icon: '🎹',
    gradient: 'from-violet-500 to-purple-500',
    bgGradient: 'from-violet-500/20 to-purple-500/20',
  },
};
