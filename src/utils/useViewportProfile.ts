import { useEffect } from 'react';
import { useVoyageStore } from '../store';

/**
 * Tracks mobile viewport breakpoints and coarse pointers to tune DPR and geometry density.
 */
export function useViewportProfileSync(): boolean {
  const isMobile = useVoyageStore((state) => state.isMobile);
  const setViewportProfile = useVoyageStore((state) => state.setViewportProfile);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const widthQuery = window.matchMedia('(max-width: 768px)');
    const pointerQuery = window.matchMedia('(pointer: coarse)');

    const applyProfile = () => {
      setViewportProfile(widthQuery.matches || pointerQuery.matches);
    };

    applyProfile();
    widthQuery.addEventListener('change', applyProfile);
    pointerQuery.addEventListener('change', applyProfile);

    return () => {
      widthQuery.removeEventListener('change', applyProfile);
      pointerQuery.removeEventListener('change', applyProfile);
    };
  }, [setViewportProfile]);

  return isMobile;
}
