import gsap from 'gsap';
import type * as THREE from 'three';
import type { VoyagePort } from '../data';

export interface CameraTransitionOptions {
  camera: THREE.Camera;
  lookAtTarget: THREE.Vector3;
  port: VoyagePort;
  reducedMotion: boolean;
  onUpdate?: () => void;
}

/**
 * Transitions the camera position and lookAt target toward a port vantage point using GSAP.
 * Falls back to immediate placement when reduced motion is preferred.
 */
export function animateCameraToPort({
  camera,
  lookAtTarget,
  port,
  reducedMotion,
  onUpdate,
}: CameraTransitionOptions): gsap.core.Timeline {
  const [ax, ay, az] = port.worldAnchor;
  const [ox, oy, oz] = port.cameraOffset;

  const destinationPos = { x: ax + ox, y: ay + oy, z: az + oz };
  const destinationLook = { x: ax, y: ay + 1.2, z: az };

  gsap.killTweensOf(camera.position);
  gsap.killTweensOf(lookAtTarget);

  const duration = reducedMotion ? 0 : 1.35;
  const timeline = gsap.timeline({
    defaults: { duration, ease: 'power3.inOut' },
    onUpdate: () => {
      camera.lookAt(lookAtTarget);
      onUpdate?.();
    },
  });

  if (reducedMotion) {
    camera.position.set(destinationPos.x, destinationPos.y, destinationPos.z);
    lookAtTarget.set(destinationLook.x, destinationLook.y, destinationLook.z);
    camera.lookAt(lookAtTarget);
    onUpdate?.();
    return timeline;
  }

  timeline
    .to(camera.position, destinationPos, 0)
    .to(lookAtTarget, destinationLook, 0);

  return timeline;
}
