import { useEffect } from 'react';
import { useVoyageStore } from '../store';

/**
 * Synchronizes OS/browser `prefers-reduced-motion` preference with the Zustand store.
 */
export function useReducedMotionSync(): boolean {
  const reducedMotion = useVoyageStore((state) => state.reducedMotion);
  const setReducedMotion = useVoyageStore((state) => state.setReducedMotion);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const applyPreference = () => setReducedMotion(mediaQuery.matches);

    applyPreference();
    mediaQuery.addEventListener('change', applyPreference);
    return () => mediaQuery.removeEventListener('change', applyPreference);
  }, [setReducedMotion]);

  return reducedMotion;
}
