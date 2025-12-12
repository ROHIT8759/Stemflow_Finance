// Types for StemFlow - The "Tinder" for Music Production

export type StemType = 'vocals' | 'drums' | 'melody';

export interface Artist {
  id: string;
  name: string;
  avatar: string;
  verified: boolean;
}

export interface Stem {
  id: string;
  type: StemType;
  title: string;
  artist: Artist;
  bpm: number;
  key: string;
  duration: number; // in seconds
  audioUrl: string;
  waveformData: number[];
  color: string;
  ipAssetId?: string; // Story Protocol IP Asset ID
}

export interface Mashup {
  id: string;
  vocals: Stem | null;
  drums: Stem | null;
  melody: Stem | null;
  createdAt: Date;
  creatorAddress?: string;
  ipAssetId?: string;
  parentIpIds: string[];
  royaltySplit: {
    vocalistShare: number;
    producerShare: number;
    remixerShare: number;
  };
  likes: number;
  plays: number;
  tiktokUrl?: string;
}

export interface VibeSettings {
  value: number; // 0-100, 0 = Chill, 100 = Hype
  tempo: number; // BPM modifier
  pitch: number; // Semitones
  filterFreq: number; // Hz for low-pass filter
  reverbMix: number; // 0-1
}

export interface UserRemix {
  id: string;
  mashup: Mashup;
  creator: {
    address: string;
    username: string;
    avatar: string;
  };
  timestamp: Date;
  vibeSettings: VibeSettings;
}

export interface StoryProtocolConfig {
  chainId: number;
  ipAssetRegistryAddress: string;
  licenseRegistryAddress: string;
  royaltyModuleAddress: string;
}

export interface LicenseTerms {
  commercialUse: boolean;
  commercialRevShare: number;
  derivativesAllowed: boolean;
  derivativesRevShare: number;
  attribution: boolean;
}
