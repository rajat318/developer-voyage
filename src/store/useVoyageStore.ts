import { create } from 'zustand';
import { TOTAL_PORTS } from '../data/ports';

export type NavigationMode = 'scroll' | 'manual' | 'port-select';
export type QualityTier = 'high' | 'balanced';

export interface VoyageState {
  activePortIndex: number;
  voyageProgress: number;
  navigationMode: NavigationMode;
  isLoading: boolean;
  loadProgress: number;
  webglSupported: boolean;
  contextLost: boolean;
  isMuted: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
  qualityTier: QualityTier;

  setActivePortIndex: (index: number, mode?: NavigationMode) => void;
  stepPort: (delta: -1 | 1) => void;
  setVoyageProgress: (progress: number) => void;
  setNavigationMode: (mode: NavigationMode) => void;
  setLoadingState: (isLoading: boolean, loadProgress?: number) => void;
  setWebglSupported: (supported: boolean) => void;
  setContextLost: (lost: boolean) => void;
  toggleMute: () => void;
  setMuted: (muted: boolean) => void;
  setReducedMotion: (reduced: boolean) => void;
  setViewportProfile: (isMobile: boolean) => void;
}

const clampPortIndex = (index: number): number =>
  Math.max(0, Math.min(TOTAL_PORTS - 1, Math.round(index)));

export const useVoyageStore = create<VoyageState>((set, get) => ({
  activePortIndex: 0,
  voyageProgress: 0,
  navigationMode: 'port-select',
  isLoading: true,
  loadProgress: 0,
  webglSupported: true,
  contextLost: false,
  isMuted: true, // Always muted by default
  reducedMotion: false,
  isMobile: false,
  qualityTier: 'high',

  setActivePortIndex: (index, mode = 'port-select') => {
    const clamped = clampPortIndex(index);
    set({
      activePortIndex: clamped,
      voyageProgress: TOTAL_PORTS > 1 ? clamped / (TOTAL_PORTS - 1) : 0,
      navigationMode: mode,
    });
  },

  stepPort: (delta) => {
    const next = clampPortIndex(get().activePortIndex + delta);
    get().setActivePortIndex(next, 'manual');
  },

  setVoyageProgress: (progress) => {
    const clampedProgress = Math.max(0, Math.min(1, progress));
    const nearestPort = clampPortIndex(clampedProgress * (TOTAL_PORTS - 1));
    set({
      voyageProgress: clampedProgress,
      activePortIndex: nearestPort,
      navigationMode: 'scroll',
    });
  },

  setNavigationMode: (navigationMode) => set({ navigationMode }),

  setLoadingState: (isLoading, loadProgress) =>
    set((state) => ({
      isLoading,
      loadProgress: loadProgress ?? (isLoading ? state.loadProgress : 100),
    })),

  setWebglSupported: (webglSupported) => set({ webglSupported }),
  setContextLost: (contextLost) => set({ contextLost }),

  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
  setMuted: (isMuted) => set({ isMuted }),

  setReducedMotion: (reducedMotion) => set({ reducedMotion }),

  setViewportProfile: (isMobile) =>
    set({
      isMobile,
      qualityTier: isMobile ? 'balanced' : 'high',
    }),
}));
