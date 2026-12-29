import { allowCamera, type eventPriority } from '../sim/events/coordinator';
import type { Point } from '../content/world';
import type { CameraController } from '../view/CameraController';

// Simultaneous announcements may update their HUD but cannot steal the view.
export function requestFocus(
  camera: CameraController,
  priority: ReturnType<typeof eventPriority>,
  source: 'truck' | 'event' | 'player',
  target: Point,
) {
  if (!allowCamera(priority, source)) return false;
  camera.restoreDetail(target);
  return true;
}
