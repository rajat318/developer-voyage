import { useEffect } from 'react';
import { TOTAL_PORTS } from '../../data';
import { useVoyageStore } from '../../store';

/**
 * Keyboard and scroll-ready navigation controller for stepping across the 8 ports.
 * Preserves OrbitControls wheel zoom while exposing keyboard & voyage progression hooks.
 */
export function ScrollController() {
  const stepPort = useVoyageStore((state) => state.stepPort);
  const setActivePortIndex = useVoyageStore((state) => state.setActivePortIndex);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault();
        stepPort(1);
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        stepPort(-1);
      } else if (event.key === 'Home') {
        event.preventDefault();
        setActivePortIndex(0, 'manual');
      } else if (event.key === 'End') {
        event.preventDefault();
        setActivePortIndex(TOTAL_PORTS - 1, 'manual');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setActivePortIndex, stepPort]);

  return null;
}
