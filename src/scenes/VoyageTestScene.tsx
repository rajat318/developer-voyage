import { PortEnvironmentHost } from '../ports';
import { VoyageShip } from '../ship';
import { VOYAGE_TOKENS } from '../styles/tokens';
import { OceanSurface } from './OceanSurface';

/**
 * Phase 1 Test Scene:
 * Deep blue ocean, golden horizon atmosphere, a starter wooden dock pier fixture,
 * the teal-and-cream test vessel, and modular port anchor buoys.
 */
export function VoyageTestScene() {
  const plankOffsets = [-2.2, -1.6, -1.0, -0.4, 0.2, 0.8, 1.4, 2.0];

  return (
    <group name="voyage-test-scene">
      {/* Horizon Golden Glow Backdrop */}
      <mesh position={[18, 22, -245]}>
        <sphereGeometry args={[14, 24, 24]} />
        <meshBasicMaterial color={VOYAGE_TOKENS.colors.goldBright} />
      </mesh>

      {/* Deep Ocean Water */}
      <OceanSurface />

      {/* Starter Wooden Pier Test Fixture (Port 01 Departure Pier) */}
      <group position={[-2.6, 0, -0.4]} name="departure-pier-fixture">
        {/* Pier Deck Beams */}
        <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 0.1, 5.2]} />
          <meshStandardMaterial color={VOYAGE_TOKENS.colors.timberDark} roughness={0.82} />
        </mesh>

        {/* Individual Timber Planks */}
        {plankOffsets.map((zOffset) => (
          <mesh key={zOffset} position={[0, 0.44, zOffset]} castShadow receiveShadow>
            <boxGeometry args={[2.35, 0.06, 0.46]} />
            <meshStandardMaterial color={VOYAGE_TOKENS.colors.timberWarm} roughness={0.78} />
          </mesh>
        ))}

        {/* Mooring Pilings */}
        {[
          [-0.95, -2.1],
          [0.95, -2.1],
          [-0.95, 0],
          [0.95, 0],
          [-0.95, 2.1],
          [0.95, 2.1],
        ].map(([px, pz], idx) => (
          <mesh key={idx} position={[px, 0.25, pz]} castShadow receiveShadow>
            <cylinderGeometry args={[0.14, 0.16, 1.4, 12]} />
            <meshStandardMaterial color={VOYAGE_TOKENS.colors.timberDark} roughness={0.85} />
          </mesh>
        ))}

        {/* Brass Pier Post Lantern */}
        <group position={[0.95, 1.15, 2.1]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.04, 0.06, 0.55, 10]} />
            <meshStandardMaterial
              color={VOYAGE_TOKENS.colors.goldAntique}
              metalness={0.72}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0, 0.34, 0]}>
            <sphereGeometry args={[0.11, 14, 14]} />
            <meshStandardMaterial
              color={VOYAGE_TOKENS.colors.goldBright}
              emissive={VOYAGE_TOKENS.colors.goldAntique}
              emissiveIntensity={2.0}
            />
          </mesh>
          <pointLight
            position={[0, 0.36, 0]}
            color={VOYAGE_TOKENS.colors.goldBright}
            intensity={2.4}
            distance={10}
            decay={2}
          />
        </group>
      </group>

      {/* Teal-and-Cream Vessel */}
      <VoyageShip />

      {/* Modular 8-Port Anchor Host */}
      <PortEnvironmentHost />
    </group>
  );
}
