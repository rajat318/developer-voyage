import { Component, type ErrorInfo, type ReactNode } from 'react';
import { PORTFOLIO_META, VOYAGE_PORTS } from '../../data';

interface WebGLFallbackProps {
  reason: 'unsupported' | 'context-lost' | 'render-error';
}

/**
 * Accessible fallback rendered when WebGL is unavailable, context is lost, or initialization fails.
 */
export function WebGLFallback({ reason }: WebGLFallbackProps) {
  const reasonMessage =
    reason === 'context-lost'
      ? 'The 3D WebGL graphics context was interrupted by your device or browser.'
      : reason === 'render-error'
        ? 'The 3D maritime canvas encountered a rendering error on this device.'
        : 'WebGL is unavailable or disabled in this browser environment.';

  return (
    <section className="voyage-fallback" aria-labelledby="fallback-heading">
      <div className="voyage-fallback__card">
        <p className="voyage-brand__eyebrow">{PORTFOLIO_META.ownerName}</p>
        <h1 id="fallback-heading" className="voyage-fallback__title">
          {PORTFOLIO_META.experienceTitle}
        </h1>
        <p className="voyage-fallback__text">
          {reasonMessage} You can still review the planned 8-port voyage itinerary below.
        </p>
        <ul className="voyage-fallback__ports">
          {VOYAGE_PORTS.map((port) => (
            <li key={port.id} className="voyage-fallback__port">
              <span className="voyage-port-nav__num">{port.numberLabel}</span> {port.title}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

interface CanvasErrorBoundaryProps {
  children: ReactNode;
  onError?: () => void;
}

interface CanvasErrorBoundaryState {
  hasError: boolean;
}

export class CanvasErrorBoundary extends Component<
  CanvasErrorBoundaryProps,
  CanvasErrorBoundaryState
> {
  public state: CanvasErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): CanvasErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(_error: Error, _info: ErrorInfo): void {
    this.props.onError?.();
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return <WebGLFallback reason="render-error" />;
    }
    return this.props.children;
  }
}
