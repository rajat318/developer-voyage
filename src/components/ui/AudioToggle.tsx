import { useVoyageAudioSync } from '../../audio';

/**
 * Optional maritime audio toggle; remains muted by default until activated.
 */
export function AudioToggle() {
  const { isMuted, toggleMute } = useVoyageAudioSync();

  return (
    <button
      type="button"
      className="voyage-pill-btn"
      aria-pressed={!isMuted}
      onClick={toggleMute}
    >
      <span>{isMuted ? 'Sound: Muted' : 'Sound: On'}</span>
    </button>
  );
}
