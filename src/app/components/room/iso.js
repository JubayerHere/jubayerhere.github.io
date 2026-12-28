// Isometric drawing helpers for the room sketches.
// Units are metres: x runs down-right, y runs down-left, z is up.

const SCALE = 74;
const COS30 = 0.8660254;
const ORIGIN_X = 322;
const ORIGIN_Y = 206;

export const VIEWBOX = "0 0 720 566";

export const iso = (x, y, z = 0) => [
  ORIGIN_X + (x - y) * COS30 * SCALE,
  ORIGIN_Y + ((x + y) * 0.5 - z) * SCALE,
];

const fmt = ([sx, sy]) => `${sx.toFixed(1)} ${sy.toFixed(1)}`;

/** Closed outline through 3D points. */
export const poly = (...points) =>
  `M${points.map((p) => fmt(iso(...p))).join("L")}Z`;

/** Open line through 3D points. */
export const line = (...points) =>
  `M${points.map((p) => fmt(iso(...p))).join("L")}`;

/** The three faces of a box that the viewer can see. */
export const faces = ([x, y, z, w, d, h]) => ({
  top: poly(
    [x, y, z + h],
    [x + w, y, z + h],
    [x + w, y + d, z + h],
    [x, y + d, z + h]
  ),
  right: poly(
    [x + w, y, z],
    [x + w, y + d, z],
    [x + w, y + d, z + h],
    [x + w, y, z + h]
  ),
  left: poly(
    [x, y + d, z],
    [x + w, y + d, z],
    [x + w, y + d, z + h],
    [x, y + d, z + h]
  ),
});

export const ROOM = { w: 5, d: 4, h: 2.45 };

// The window sits in the left wall (x = 0).
export const WINDOW = { y: 0.8, w: 1.6, z: 0.95, h: 1.2 };

// One layout box per object: x, y, z of the near corner, then width, depth, height.
export const LAYOUT = {
  window: [
    0,
    WINDOW.y - 0.05,
    WINDOW.z - 0.05,
    0.06,
    WINDOW.w + 0.1,
    WINDOW.h + 0.1,
  ],
  shelf: [0.32, 0.02, 0, 1.01, 0.4, 1.9],
  desk: [2.12, 0.03, 0, 1.66, 0.77, 0.79],
  chair: [2.67, 0.99, 0, 0.56, 0.56, 0.96],
  sofa: [0.04, 2.42, 0, 0.96, 1.56, 0.84],
  table: [1.87, 2.02, 0, 1.01, 0.72, 0.44],
  plant: [4.2, 0.24, 0, 0.44, 0.44, 1.16],
};
