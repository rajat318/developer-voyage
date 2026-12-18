import { useVoyageStore } from '../../store';
import { VOYAGE_TOKENS } from '../../styles/tokens';

/**
 * Golden-hour maritime lighting rig and atmospheric fog.
 */
export function OceanLighting() {
  const isMobile = useVoyageStore((state) => state.isMobile);
  const shadowSize = isMobile ? 1024 : 2048;

  return (
    <>
      <color attach="background" args={[VOYAGE_TOKENS.colors.navyDeep]} />
      <fog attach="fog" args={[VOYAGE_TOKENS.lighting.fogColor, 26, 155]} />

      {/* Warm golden-hour key sunlight */}
      <directionalLight
        position={[18, 22, -24]}
        color={VOYAGE_TOKENS.lighting.sunKeyColor}
        intensity={VOYAGE_TOKENS.lighting.sunKeyIntensity}
        castShadow={!isMobile}
        shadow-mapSize-width={shadowSize}
        shadow-mapSize-height={shadowSize}
        shadow-camera-near={1}
        shadow-camera-far={90}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={22}
        shadow-camera-bottom={-22}
        shadow-bias={-0.0005}
      />

      {/* Golden sky / deep-teal water hemisphere fill */}
      <hemisphereLight
        args={[
          VOYAGE_TOKENS.lighting.skyHemisphereColor,
          VOYAGE_TOKENS.lighting.oceanBounceColor,
          VOYAGE_TOKENS.lighting.hemisphereIntensity,
        ]}
      />

      {/* Subtle cool teal rim light for vessel hull separation */}
      <directionalLight
        position={[-14, 9, 18]}
        color={VOYAGE_TOKENS.lighting.rimFillColor}
        intensity={VOYAGE_TOKENS.lighting.rimFillIntensity}
      />
    </>
  );
}
