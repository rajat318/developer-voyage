import { Suspense, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { VoyageTestScene } from '../../scenes';
import { useVoyageStore } from '../../store';
import { detectWebGLSupport } from '../../utils';
import { CameraRig } from './CameraRig';
import { OceanLighting } from './OceanLighting';
import { CanvasErrorBoundary, WebGLFallback } from './WebGLFallback';

/**
 * Full-screen responsive WebGL canvas configured with maritime camera,
 * golden-hour lighting, mobile quality scaling, and graceful fallbacks.
 */
export function VoyageCanvas() {
  const webglSupported = useVoyageStore((state) => state.webglSupported);
  const contextLost = useVoyageStore((state) => state.contextLost);
  const isMobile = useVoyageStore((state) => state.isMobile);
  const setWebglSupported = useVoyageStore((state) => state.setWebglSupported);
  const setContextLost = useVoyageStore((state) => state.setContextLost);
  const setLoadingState = useVoyageStore((state) => state.setLoadingState);
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const supported = detectWebGLSupport();
    setWebglSupported(supported);
    if (!supported) {
      setLoadingState(false, 100);
    }
  }, [setLoadingState, setWebglSupported]);

  useEffect(() => {
    return () => {
      cleanupRef.current?.();
    };
  }, []);

  if (!webglSupported) {
    return <WebGLFallback reason="unsupported" />;
  }

  if (contextLost) {
    return <WebGLFallback reason="context-lost" />;
  }

  return (
    <div className="voyage-canvas-layer" aria-label="Interactive 3D maritime ocean scene">
      <CanvasErrorBoundary onError={() => setLoadingState(false, 100)}>
        <Canvas
          shadows={!isMobile}
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          camera={{
            position: [11, 5.5, 13],
            fov: isMobile ? 52 : 44,
            near: 0.2,
            far: 450,
          }}
          gl={{
            antialias: !isMobile,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;

            const handleContextLost = (event: Event) => {
              event.preventDefault();
              setContextLost(true);
            };
            const handleContextRestored = () => {
              setContextLost(false);
            };

            canvas.addEventListener('webglcontextlost', handleContextLost);
            canvas.addEventListener('webglcontextrestored', handleContextRestored);

            cleanupRef.current = () => {
              canvas.removeEventListener('webglcontextlost', handleContextLost);
              canvas.removeEventListener('webglcontextrestored', handleContextRestored);
            };

            // Mark foundation canvas ready after initial frame commit
            requestAnimationFrame(() => {
              setLoadingState(false, 100);
            });
          }}
        >
          <OceanLighting />
          <CameraRig />
          <Suspense fallback={null}>
            <VoyageTestScene />
          </Suspense>
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
