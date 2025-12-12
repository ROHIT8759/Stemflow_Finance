// UI Store - Manages UI state and navigation
import { create } from 'zustand';

type View = 'mixer' | 'feed' | 'profile';

interface UIState {
  currentView: View;
  isDropModalOpen: boolean;
  isLicenseModalOpen: boolean;
  isExporting: boolean;
  showOnboarding: boolean;
  
  // Actions
  setCurrentView: (view: View) => void;
  setDropModalOpen: (open: boolean) => void;
  setLicenseModalOpen: (open: boolean) => void;
  setIsExporting: (exporting: boolean) => void;
  setShowOnboarding: (show: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  currentView: 'mixer',
  isDropModalOpen: false,
  isLicenseModalOpen: false,
  isExporting: false,
  showOnboarding: true,
  
  setCurrentView: (view) => set({ currentView: view }),
  setDropModalOpen: (open) => set({ isDropModalOpen: open }),
  setLicenseModalOpen: (open) => set({ isLicenseModalOpen: open }),
  setIsExporting: (exporting) => set({ isExporting: exporting }),
  setShowOnboarding: (show) => set({ showOnboarding: show }),
}));
