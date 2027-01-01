// What the camera must never be inside: buildings, big trees, rocks, a boat. Each is a box that may be turned.
//
//   { name: 'boat house', x: 12, z: -30, w: 9, d: 6, y0: 0, y1: 5, turn: 20 }
//
// x and z are its middle, w its width along x and d its depth along z before it is turned.
import { RAD } from './maths.mjs';

export function holds(box, x, y, z, room = 0) {
  if (y < box.y0 - room || y > box.y1 + room) return false;
  const a = (box.turn ?? 0) * RAD, dx = x - box.x, dz = z - box.z;
  return Math.abs(dx * Math.cos(a) + dz * Math.sin(a)) < box.w / 2 + room && Math.abs(dz * Math.cos(a) - dx * Math.sin(a)) < box.d / 2 + room;
}

// The name of the first thing a point is inside, or null. `room` is how close counts as inside.
export const insideOf = (solids, { x, y, z }, room = .25) => solids.find(s => holds(s, x, y, z, room))?.name ?? null;
