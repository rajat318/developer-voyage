import { useEffect, useRef } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { animateCameraToPort } from '../../animations';
import { VOYAGE_PORTS } from '../../data';
import { useVoyageStore } from '../../store';

/**
 * Coordinates manual orbit controls with GSAP port-to-port camera transitions.
 */
export function CameraRig() {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();
  const activePortIndex = useVoyageStore((state) => state.activePortIndex);
  const reducedMotion = useVoyageStore((state) => state.reducedMotion);

  useEffect(() => {
    const controls = controlsRef.current;
    const port = VOYAGE_PORTS[activePortIndex] ?? VOYAGE_PORTS[0];
    if (!controls) return;

    const timeline = animateCameraToPort({
      camera,
      lookAtTarget: controls.target,
      port,
      reducedMotion,
      onUpdate: () => controls.update(),
    });

    return () => {
      timeline.kill();
    };
  }, [activePortIndex, camera, reducedMotion]);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping={!reducedMotion}
      dampingFactor={0.06}
      enablePan={false}
      enableZoom
      minDistance={6}
      maxDistance={26}
      minPolarAngle={0.25}
      maxPolarAngle={Math.PI / 2 - 0.08}
    />
  );
}
