import { useEffect } from 'react';
import { useVoyageStore } from '../store';
import { voyageAudioManager } from './audioManager';

/**
 * Keeps the optional audio manager synchronized with store mute state.
 */
export function useVoyageAudioSync(): { isMuted: boolean; toggleMute: () => void } {
  const isMuted = useVoyageStore((state) => state.isMuted);
  const toggleMute = useVoyageStore((state) => state.toggleMute);

  useEffect(() => {
    void voyageAudioManager.setMuted(isMuted);
  }, [isMuted]);

  useEffect(() => {
    return () => {
      voyageAudioManager.dispose();
    };
  }, []);

  return { isMuted, toggleMute };
}
