import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useVoyageStore } from '../store';
import { VOYAGE_TOKENS } from '../styles/tokens';

/**
 * Animated deep-ocean 3D mesh with responsive mobile tessellation and reduced-motion support.
 */
export function OceanSurface() {
  const meshRef = useRef<THREE.Mesh>(null);
  const reducedMotion = useVoyageStore((state) => state.reducedMotion);
  const isMobile = useVoyageStore((state) => state.isMobile);

  const segments = isMobile ? 32 : 72;

  const geometry = useMemo(() => {
    const plane = new THREE.PlaneGeometry(340, 380, segments, segments);
    plane.rotateX(-Math.PI / 2);
    return plane;
  }, [segments]);

  const basePositions = useMemo(() => {
    const attr = geometry.attributes.position as THREE.BufferAttribute;
    return new Float32Array(attr.array);
  }, [geometry]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh || reducedMotion) return;

    const currentGeom = mesh.geometry;
    const posAttr = currentGeom.attributes.position as THREE.BufferAttribute;
    const array = posAttr.array as Float32Array;

    const t = clock.getElapsedTime();
    for (let i = 0; i < array.length; i += 3) {
      const bx = basePositions[i];
      const bz = basePositions[i + 2];
      array[i + 1] =
        Math.sin(bx * 0.14 + t * 1.1) * 0.12 +
        Math.cos(bz * 0.11 + t * 0.85) * 0.11;
    }
    posAttr.needsUpdate = true;
    currentGeom.computeVertexNormals();
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      position={[0, -0.04, -95]}
      receiveShadow
      name="ocean-surface"
    >
      <meshStandardMaterial
        color={VOYAGE_TOKENS.colors.navyPrimary}
        emissive={VOYAGE_TOKENS.colors.tealDeep}
        emissiveIntensity={0.22}
        roughness={0.26}
        metalness={0.62}
      />
    </mesh>
  );
}
