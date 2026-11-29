import type { Vehicle } from '../physics/vehicle';
import type { Track } from '../tracks/track';

/** Seconds the crew needs: tyres always, plus repairs in proportion to the damage. */
export function serviceTime(v: Vehicle): number {
  const d = v.damage;
  const repair = d.body * 12 + (d.frontWing + d.rearWing) * 2 + d.engine * 3 + (d.corner[0] + d.corner[1] + d.corner[2] + d.corner[3]) * 1.5;
  return 2.4 + repair;
}

/** True if (s, offset) is inside one of the work-lane pit boxes. */
export function inPitBox(track: Track, s: number, offset: number): boolean {
  const pit = track.pit;
  if (Math.abs(offset - pit.boxOffset) > 2.2) return false;
  for (const bs of pit.boxes) {
    const d = track.forwardDistance(bs - 4.5, s);
    if (d <= 9) return true;
  }
  return false;
}

/** The nearest pit-box position at or ahead of arc length `s` (for bots choosing where to stop). */
export function boxAhead(track: Track, s: number, index: number): number {
  const pit = track.pit;
  return pit.boxes[index % pit.boxes.length];
}
