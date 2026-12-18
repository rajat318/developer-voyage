import { VOYAGE_PORTS } from '../data';
import { useVoyageStore } from '../store';
import { VOYAGE_TOKENS } from '../styles/tokens';

/**
 * Phase 1 modular port anchor host.
 * Places subtle nautical channel buoys at each port coordinate without building the 8 ports yet.
 */
export function PortEnvironmentHost() {
  const activePortIndex = useVoyageStore((state) => state.activePortIndex);

  return (
    <group name="port-environment-host">
      {VOYAGE_PORTS.map((port) => {
        const isActive = port.index === activePortIndex;
        const [x, y, z] = port.worldAnchor;

        return (
          <group key={port.id} position={[x, y, z]} name={`port-anchor-${port.id}`}>
            {/* Nautical Harbor Buoy Base */}
            <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.55, 0.72, 0.34, 16]} />
              <meshStandardMaterial
                color={isActive ? VOYAGE_TOKENS.colors.tealPrimary : VOYAGE_TOKENS.colors.navyElevated}
                roughness={0.45}
                metalness={0.25}
              />
            </mesh>

            {/* Brass Beacon Spire */}
            <mesh position={[0, 0.68, 0]} castShadow>
              <cylinderGeometry args={[0.08, 0.14, 0.85, 12]} />
              <meshStandardMaterial
                color={VOYAGE_TOKENS.colors.goldAntique}
                metalness={0.75}
                roughness={0.28}
              />
            </mesh>

            {/* Glowing Harbor Lantern */}
            <mesh position={[0, 1.18, 0]}>
              <sphereGeometry args={[0.14, 16, 16]} />
              <meshStandardMaterial
                color={VOYAGE_TOKENS.colors.goldBright}
                emissive={VOYAGE_TOKENS.colors.goldAntique}
                emissiveIntensity={isActive ? 2.1 : 0.45}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
