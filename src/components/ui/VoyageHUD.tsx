import { PORTFOLIO_META, VOYAGE_PORTS } from '../../data';
import { useVoyageStore } from '../../store';
import { PortNavigation } from '../navigation';
import { AudioToggle } from './AudioToggle';

/**
 * Minimal Phase 1 HUD overlay presenting identity, audio control,
 * accessibility/device profile indicators, and the 8-port navigator.
 */
export function VoyageHUD() {
  const activePortIndex = useVoyageStore((state) => state.activePortIndex);
  const reducedMotion = useVoyageStore((state) => state.reducedMotion);
  const isMobile = useVoyageStore((state) => state.isMobile);
  const currentPort = VOYAGE_PORTS[activePortIndex] ?? VOYAGE_PORTS[0];

  return (
    <div className="voyage-hud">
      <header className="voyage-hud__top">
        <div className="voyage-brand">
          <p className="voyage-brand__eyebrow">{PORTFOLIO_META.ownerName}</p>
          <h1 className="voyage-brand__title">{PORTFOLIO_META.experienceTitle}</h1>
          <p className="voyage-brand__subtitle">{PORTFOLIO_META.phaseLabel}</p>
        </div>

        <div className="voyage-controls-bar" role="group" aria-label="Scene preferences">
          {reducedMotion && (
            <span className="voyage-status-badge">Reduced Motion</span>
          )}
          <span className="voyage-status-badge">
            {isMobile ? 'Mobile Tier' : 'Desktop Tier'}
          </span>
          <AudioToggle />
        </div>
      </header>

      <div className="voyage-hud__bottom">
        <section className="voyage-port-brief" aria-live="polite">
          <p className="voyage-port-brief__kicker">
            Port {currentPort.numberLabel} · {currentPort.harborName}
          </p>
          <h2 className="voyage-port-brief__title">{currentPort.title}</h2>
          <p className="voyage-port-brief__desc">{currentPort.summary}</p>
        </section>

        <PortNavigation />
      </div>
    </div>
  );
}
