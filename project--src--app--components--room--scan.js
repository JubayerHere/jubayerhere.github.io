// A small simulation for the mapping sketch: sample points on the
// room's surfaces, then work out which ones each camera position can see.
import { ROOM, WINDOW } from "./iso";

const { w: W, d: D, h: H } = ROOM;

// [box, colour token, which object it belongs to]
const SOLIDS = [
  [[0.35, 0.03, 0, 0.95, 0.36, 1.85], "walnut", "shelf"],
  [[2.15, 0.05, 0.7, 1.6, 0.72, 0.05], "walnut", "desk"],
  [[3.2, 0.1, 0, 0.5, 0.6, 0.7], "walnut", "desk"],
  [[2.55, 0.28, 0.86, 0.85, 0.05, 0.5], "screen", "desk"],
  [[2.7, 1.02, 0.42, 0.5, 0.5, 0.06], "slate", "chair"],
  [[2.72, 1.46, 0.5, 0.46, 0.05, 0.42], "slate", "chair"],
  [[0.05, 2.45, 0.08, 0.92, 1.5, 0.3], "sofa", "sofa"],
  [[0.05, 2.45, 0.38, 0.22, 1.5, 0.42], "sofa", "sofa"],
  [[0.05, 2.45, 0.38, 0.88, 0.16, 0.2], "sofa", "sofa"],
  [[0.05, 3.79, 0.38, 0.88, 0.16, 0.2], "sofa", "sofa"],
  [[1.9, 2.05, 0.34, 0.95, 0.66, 0.06], "walnut", "table"],
  [[4.25, 0.29, 0, 0.34, 0.34, 0.34], "leaf-dark", "plant"],
  [[4.2, 0.24, 0.42, 0.44, 0.44, 0.72], "leaf-dark", "plant"],
];

export const VIEWS = [
  { id: "desk", from: [4.35, 3.3, 1.5], to: [3.75, 0.3, 0.8] },
  { id: "sofa", from: [2.5, 3.5, 1.8], to: [0.2, 2.75, 0.5] },
  { id: "corner", from: [2.05, 2.15, 1.85], to: [0.35, 0.65, 1.1] },
  { id: "above", from: [3.35, 2.9, 2.4], to: [3.2, 2.8, 0] },
];

const COS_HALF_FOV = 0.77; // about 40 degrees either side
const RANGE = 3.6; // metres

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const length = (a) => Math.sqrt(dot(a, a));

// Does the ray p + t * dir (0 < t < limit) pass through the box?
const blocked = (p, dir, [x, y, z, w, d, h], limit) => {
  const min = [x, y, z];
  const max = [x + w, y + d, z + h];
  let near = 0.01;
  let far = limit;
  for (let i = 0; i < 3; i++) {
    if (Math.abs(dir[i]) < 1e-9) {
      if (p[i] <= min[i] || p[i] >= max[i]) return false;
      continue;
    }
    const a = (min[i] - p[i]) / dir[i];
    const b = (max[i] - p[i]) / dir[i];
    near = Math.max(near, Math.min(a, b));
    far = Math.min(far, Math.max(a, b));
  }
  return near < far - 1e-4;
};

// Repeatable random numbers, so the sketch looks the same on every visit.
const generator = (seed) => () => {
  seed = (seed * 48271) % 2147483647;
  return seed / 2147483647;
};

const within = (v, from, to) => v > from && v < to;

const floorTone = (x, y) =>
  within(x, 1.35, 3.45) && within(y, 1.65, 3.35) ? "rug" : "bare";
const deskWallTone = (x, z) =>
  within(x, 2.2, 2.95) && within(z, 1.55, 2.12) ? "screen" : "bare";
// Glass gives a scanner nothing to hold on to, so the window stays empty.
const isGlass = (y, z) =>
  within(y, WINDOW.y, WINDOW.y + WINDOW.w) &&
  within(z, WINDOW.z, WINDOW.z + WINDOW.h);

const sampleRoom = () => {
  const random = generator(20260727);
  const points = [];

  // Walk a rectangle on a loose grid and add a point in each cell.
  const cover = (a, b, step, normal, object, place, tone) => {
    const across = Math.max(1, Math.round(a / step));
    const down = Math.max(1, Math.round(b / step));
    for (let i = 0; i < across; i++) {
      for (let j = 0; j < down; j++) {
        const u = ((i + 0.2 + 0.6 * random()) / across) * a;
        const v = ((j + 0.2 + 0.6 * random()) / down) * b;
        points.push({ p: place(u, v), normal, object, tone: tone(u, v) });
      }
    }
  };

  cover(W, D, 0.092, [0, 0, 1], null, (u, v) => [u, v, 0], floorTone);
  cover(
    D,
    H,
    0.115,
    [1, 0, 0],
    null,
    (u, v) => [0, u, v],
    (u, v) => (isGlass(u, v) ? null : "bare")
  );
  cover(W, H, 0.115, [0, 1, 0], null, (u, v) => [u, 0, v], deskWallTone);
  for (const [[x, y, z, w, d, h], tone, object] of SOLIDS) {
    const same = () => tone;
    cover(
      w,
      d,
      0.062,
      [0, 0, 1],
      object,
      (u, v) => [x + u, y + v, z + h],
      same
    );
    cover(
      d,
      h,
      0.062,
      [1, 0, 0],
      object,
      (u, v) => [x + w, y + u, z + v],
      same
    );
    cover(
      w,
      h,
      0.062,
      [0, 1, 0],
      object,
      (u, v) => [x + u, y + d, z + v],
      same
    );
  }

  // Leave out points hidden from the person looking at the drawing.
  return points.filter(
    ({ p, tone }) =>
      tone && !SOLIDS.some(([box]) => blocked(p, [1, 1, 1], box, 10))
  );
};

const canSee = (view, { p, normal }) => {
  const toCamera = sub(view.from, p);
  if (dot(toCamera, normal) <= 0) return false;
  const distance = length(toCamera);
  if (distance > RANGE) return false;
  const look = sub(view.to, view.from);
  if (-dot(toCamera, look) / (distance * length(look)) < COS_HALF_FOV) {
    return false;
  }
  const dir = toCamera.map((c) => c / distance);
  return !SOLIDS.some(([box]) => blocked(p, dir, box, distance));
};

let cached;

/** Every point, with the list of views that can see it. */
export const scanRoom = () => {
  cached ??= sampleRoom().map((point) => ({
    p: point.p,
    tone: point.tone,
    object: point.object,
    seenBy: VIEWS.filter((view) => canSee(view, point)).map((view) => view.id),
  }));
  return cached;
};
