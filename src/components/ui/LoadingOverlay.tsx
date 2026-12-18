import { PORTFOLIO_META } from '../../data';
import { useVoyageStore } from '../../store';

/**
 * Semantic loading curtain displayed while WebGL initializes.
 */
export function LoadingOverlay() {
  const isLoading = useVoyageStore((state) => state.isLoading);

  return (
    <div
      className="voyage-loading"
      data-ready={!isLoading}
      aria-hidden={!isLoading}
    >
      <div className="voyage-loading__card">
        <progress
          aria-label="Preparing maritime 3D scene"
          className="voyage-spinner"
        />
        <h2 className="voyage-loading__title">{PORTFOLIO_META.experienceTitle}</h2>
        <p className="voyage-loading__status">
          {isLoading ? 'Charting WebGL horizon…' : 'Ready to set sail'}
        </p>
      </div>
    </div>
  );
}
