import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { applyShipMotion } from '../animations';
import { VOYAGE_PORTS } from '../data';
import { useVoyageStore } from '../store';
import { VOYAGE_TOKENS } from '../styles/tokens';

/**
 * Phase 1 stylized teal-and-cream maritime vessel constructed from real 3D geometry.
 * Serves as the foundational ship rig before full multi-part naval modeling in later phases.
 */
export function VoyageShip() {
  const shipGroupRef = useRef<THREE.Group>(null);
  const activePortIndex = useVoyageStore((state) => state.activePortIndex);
  const reducedMotion = useVoyageStore((state) => state.reducedMotion);

  // Extruded tapered ship hull geometry (teal lower hull + cream upper band)
  const hullGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 2.35); // Bow point
    shape.quadraticCurveTo(0.88, 1.2, 0.92, -0.35);
    shape.quadraticCurveTo(0.88, -1.65, 0.62, -2.05);
    shape.lineTo(-0.62, -2.05);
    shape.quadraticCurveTo(-0.88, -1.65, -0.92, -0.35);
    shape.quadraticCurveTo(-0.88, 1.2, 0, 2.35);

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 0.72,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.1,
      bevelThickness: 0.1,
    });
    geom.rotateX(Math.PI / 2);
    geom.center();
    return geom;
  }, []);

  useEffect(() => {
    return () => {
      hullGeometry.dispose();
    };
  }, [hullGeometry]);

  // Smoothly sail the ship toward the active port's offshore mooring coordinate
  useEffect(() => {
    const group = shipGroupRef.current;
    if (!group) return;

    const port = VOYAGE_PORTS[activePortIndex] ?? VOYAGE_PORTS[0];
    const [ax, , az] = port.worldAnchor;
    const targetX = ax + 2.4;
    const targetZ = az + 3.2;

    gsap.killTweensOf(group.position, 'x,z');
    if (reducedMotion) {
      group.position.x = targetX;
      group.position.z = targetZ;
      return;
    }

    gsap.to(group.position, {
      x: targetX,
      z: targetZ,
      duration: 1.5,
      ease: 'power2.inOut',
    });
  }, [activePortIndex, reducedMotion]);

  useFrame(({ clock }) => {
    if (!shipGroupRef.current) return;
    applyShipMotion(shipGroupRef.current, clock.getElapsedTime(), reducedMotion, 0.18);
  });

  return (
    <group ref={shipGroupRef} position={[2.4, 0.18, 3.2]} rotation={[0, -0.35, 0]} name="voyage-ship">
      {/* Main Deep Teal Hull */}
      <mesh geometry={hullGeometry} position={[0, 0.05, 0]} castShadow receiveShadow>
        <meshStandardMaterial
          color={VOYAGE_TOKENS.colors.tealDeep}
          roughness={0.42}
          metalness={0.18}
        />
      </mesh>

      {/* Cream / Warm Ivory Upper Freeboard Trim */}
      <mesh geometry={hullGeometry} position={[0, 0.36, 0]} scale={[0.96, 0.34, 0.96]} castShadow receiveShadow>
        <meshStandardMaterial
          color={VOYAGE_TOKENS.colors.ivoryWarm}
          roughness={0.48}
          metalness={0.08}
        />
      </mesh>

      {/* Timber Main Deck */}
      <mesh position={[0, 0.49, -0.08]} castShadow receiveShadow>
        <boxGeometry args={[1.38, 0.08, 3.25]} />
        <meshStandardMaterial color={VOYAGE_TOKENS.colors.timberWarm} roughness={0.72} />
      </mesh>

      {/* Cream Wheelhouse Cabin */}
      <group position={[0, 0.86, -0.78]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.98, 0.66, 1.15]} />
          <meshStandardMaterial color={VOYAGE_TOKENS.colors.ivoryCream} roughness={0.45} />
        </mesh>
        {/* Teal Cabin Roof */}
        <mesh position={[0, 0.37, 0]} castShadow>
          <boxGeometry args={[1.1, 0.1, 1.28]} />
          <meshStandardMaterial color={VOYAGE_TOKENS.colors.tealPrimary} roughness={0.38} />
        </mesh>
        {/* Antique Gold Porthole Accents */}
        <mesh position={[0.5, 0.04, 0.22]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.1, 0.1, 0.04, 16]} />
          <meshStandardMaterial color={VOYAGE_TOKENS.colors.goldAntique} metalness={0.75} roughness={0.28} />
        </mesh>
        <mesh position={[-0.5, 0.04, 0.22]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.1, 0.1, 0.04, 16]} />
          <meshStandardMaterial color={VOYAGE_TOKENS.colors.goldAntique} metalness={0.75} roughness={0.28} />
        </mesh>
      </group>

      {/* Main Mast & Cream Sail */}
      <group position={[0, 1.65, 0.45]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.045, 0.065, 2.35, 12]} />
          <meshStandardMaterial color={VOYAGE_TOKENS.colors.timberDark} roughness={0.65} />
        </mesh>
        {/* Yardarm */}
        <mesh position={[0, 0.72, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 1.5, 10]} />
          <meshStandardMaterial color={VOYAGE_TOKENS.colors.timberDark} roughness={0.65} />
        </mesh>
        {/* Warm Ivory Sail */}
        <mesh position={[0, 0.06, 0.06]} castShadow>
          <boxGeometry args={[1.28, 1.22, 0.04]} />
          <meshStandardMaterial
            color={VOYAGE_TOKENS.colors.ivoryWarm}
            roughness={0.75}
            metalness={0.02}
          />
        </mesh>
        {/* Antique Gold Pennant */}
        <mesh position={[0, 1.22, -0.14]} rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.08, 0.34, 4]} />
          <meshStandardMaterial color={VOYAGE_TOKENS.colors.goldBright} metalness={0.4} roughness={0.35} />
        </mesh>
      </group>

      {/* Bow Gold Crest & Stern Warm Lantern */}
      <mesh position={[0, 0.48, 2.02]} rotation={[Math.PI / 5, 0, 0]}>
        <cylinderGeometry args={[0.03, 0.05, 0.65, 10]} />
        <meshStandardMaterial color={VOYAGE_TOKENS.colors.goldAntique} metalness={0.72} roughness={0.28} />
      </mesh>
      <mesh position={[0, 1.15, -1.78]}>
        <sphereGeometry args={[0.11, 14, 14]} />
        <meshStandardMaterial
          color={VOYAGE_TOKENS.colors.goldBright}
          emissive={VOYAGE_TOKENS.colors.goldAntique}
          emissiveIntensity={1.6}
        />
      </mesh>
      <pointLight
        position={[0, 1.25, -1.85]}
        color={VOYAGE_TOKENS.colors.goldBright}
        intensity={1.5}
        distance={7}
        decay={2}
      />
    </group>
  );
}
