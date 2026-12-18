import { TOTAL_PORTS, VOYAGE_PORTS } from '../../data';
import { useVoyageStore } from '../../store';

/**
 * Direct 8-port selector bar with Previous / Next manual voyage controls.
 */
export function PortNavigation() {
  const activePortIndex = useVoyageStore((state) => state.activePortIndex);
  const setActivePortIndex = useVoyageStore((state) => state.setActivePortIndex);
  const stepPort = useVoyageStore((state) => state.stepPort);

  return (
    <nav className="voyage-port-nav" aria-label="Voyage Ports">
      <button
        type="button"
        className="voyage-step-btn"
        onClick={() => stepPort(-1)}
        disabled={activePortIndex === 0}
        aria-label="Previous port"
      >
        Prev
      </button>

      <ol className="voyage-port-nav__list">
        {VOYAGE_PORTS.map((port) => {
          const isCurrent = port.index === activePortIndex;
          return (
            <li key={port.id}>
              <button
                type="button"
                className="voyage-port-nav__btn"
                aria-current={isCurrent ? 'step' : undefined}
                onClick={() => setActivePortIndex(port.index, 'port-select')}
              >
                <span className="voyage-port-nav__num">{port.numberLabel}</span>
                <span>{port.title}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <button
        type="button"
        className="voyage-step-btn"
        onClick={() => stepPort(1)}
        disabled={activePortIndex === TOTAL_PORTS - 1}
        aria-label="Next port"
      >
        Next
      </button>
    </nav>
  );
}
