import type * as THREE from 'three';

/**
 * Applies gentle maritime heave, roll, and pitch to the ship group.
 * Settles to a neutral horizon when reducedMotion is enabled.
 */
export function applyShipMotion(
  shipGroup: THREE.Group,
  elapsedTime: number,
  reducedMotion: boolean,
  baseY = 0.16,
): void {
  if (reducedMotion) {
    shipGroup.position.y = baseY;
    shipGroup.rotation.x = 0;
    shipGroup.rotation.z = 0;
    return;
  }

  shipGroup.position.y = baseY + Math.sin(elapsedTime * 1.15) * 0.08;
  shipGroup.rotation.z = Math.sin(elapsedTime * 0.9) * 0.028;
  shipGroup.rotation.x = Math.cos(elapsedTime * 0.75) * 0.018;
}
