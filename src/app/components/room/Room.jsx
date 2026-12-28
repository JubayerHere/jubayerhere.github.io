// The room that appears in every research sketch: a window with a cat in it,
// a desk, a sofa and a rug. Its colors and light come from globals.css, so the
// same room is sunny in Butter, leafy in Matcha and lamplit in Black coffee.
import CatShape from "../CatShape";
import { ROOM, WINDOW, faces, iso, line, poly } from "./iso";

const WALL = 0.1; // wall thickness

export const Cuboid = ({ box, tone }) => {
  const f = faces(box);
  return (
    <g style={{ "--tone": `var(--${tone})` }}>
      <path className="face-right" d={f.right} />
      <path className="face-left" d={f.left} />
      <path className="face-top" d={f.top} />
    </g>
  );
};

const at = (x, y, z) => {
  const [sx, sy] = iso(x, y, z);
  return `translate(${sx.toFixed(1)} ${sy.toFixed(1)})`;
};

// A rectangle drawn on a surface that faces the viewer's left (y is fixed).
const onLeftFace = (y, x0, x1, z0, z1) =>
  poly([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]);

// A rectangle drawn on the window wall (x is fixed).
const onWindowWall = (x, y0, y1, z0, z1) =>
  poly([x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]);

/* ---------- Shell ---------- */

const { w: W, d: D, h: H } = ROOM;
const y0 = WINDOW.y;
const y1 = WINDOW.y + WINDOW.w;
const z0 = WINDOW.z;
const z1 = WINDOW.z + WINDOW.h;
const zMid = z0 + WINDOW.h * 0.48;

const Shell = () => (
  <g>
    <path
      fill="var(--slab)"
      d={poly([0, D, 0], [W, D, 0], [W, D, -0.14], [0, D, -0.14])}
    />
    <path
      fill="var(--slab-dark)"
      d={poly([W, 0, 0], [W, D, 0], [W, D, -0.14], [W, 0, -0.14])}
    />
    <path fill="var(--floor)" d={poly([0, 0], [W, 0], [W, D], [0, D])} />
    {[0.5, 1, 1.5, 2, 2.5, 3, 3.5].map((y) => (
      <path key={y} className="plank" d={line([0, y], [W, y])} />
    ))}

    {/* walls */}
    <path
      fill="var(--wall-window)"
      d={poly([0, 0, 0], [0, D, 0], [0, D, H], [0, 0, H])}
    />
    <path
      fill="var(--wall-desk)"
      d={poly([0, 0, 0], [W, 0, 0], [W, 0, H], [0, 0, H])}
    />
    <path
      fill="var(--wall-cap)"
      d={poly([-WALL, -WALL, H], [0, 0, H], [0, D, H], [-WALL, D, H])}
    />
    <path
      fill="var(--wall-cap)"
      d={poly([-WALL, -WALL, H], [W, -WALL, H], [W, 0, H], [0, 0, H])}
    />
    <path
      fill="var(--wall-edge)"
      d={poly([-WALL, D, 0], [0, D, 0], [0, D, H], [-WALL, D, H])}
    />
    <path
      fill="var(--wall-edge)"
      d={poly([W, -WALL, 0], [W, 0, 0], [W, 0, H], [W, -WALL, H])}
    />

    {/* skirting */}
    <path
      fill="var(--wall-cap)"
      d={poly([0, 0, 0], [0, D, 0], [0, D, 0.1], [0, 0, 0.1])}
    />
    <path
      fill="var(--wall-cap)"
      d={poly([0, 0, 0], [W, 0, 0], [W, 0, 0.1], [0, 0, 0.1])}
    />
  </g>
);

/* ---------- Window, daylight, cat ---------- */

// Leaves outside the window, measured in metres on the plane of the glass:
// across from its right edge, up from the sill, turn, length.
const LEAVES = [
  [0.02, 1.12, -8, 0.3],
  [0.2, 1.1, -62, 0.27],
  [0.3, 1.05, 28, 0.3],
  [0.5, 1, -78, 0.27],
  [0.6, 0.98, 12, 0.26],
  [0.78, 0.9, -44, 0.24],
  [0.02, 0.74, -40, 0.26],
  [0.04, 0.76, 22, 0.24],
];

const Leaves = () => {
  const [right, sill] = iso(-WALL, y0, z0);
  return (
    <g
      className="only-matcha"
      transform={`matrix(-64.09 37 0 -74 ${right} ${sill})`}
    >
      <path
        className="twig"
        style={{ strokeWidth: 0.025 }}
        d="M0 1.14C0.3 1.1 0.55 1 0.8 0.9"
      />
      {LEAVES.map(([across, up, turn, length], i) => (
        <path
          key={`${across} ${up}`}
          fill={`var(--${i % 2 ? "leaf-dark" : "leaf"})`}
          d="M0 0C0.26 -0.34 0.74 -0.34 1 0C0.74 0.34 0.26 0.34 0 0Z"
          transform={`translate(${across} ${up}) rotate(${turn}) scale(${length})`}
        />
      ))}
    </g>
  );
};

const Window = ({ id }) => (
  <g>
    <clipPath id={`${id}-opening`}>
      <path d={onWindowWall(0, y0, y1, z0, z1)} />
    </clipPath>
    <path
      fill="var(--wall-cap)"
      d={onWindowWall(0, y0 - 0.09, y1 + 0.09, z0 - 0.06, z1 + 0.09)}
    />
    <g clipPath={`url(#${id}-opening)`}>
      <path fill="var(--sky)" d={onWindowWall(-WALL, y0, y1, z0, z1)} />
      <path
        fill="var(--hedge)"
        d={`${line(
          [-WALL, y0, z0],
          [-WALL, y0, z0 + 0.34],
          [-WALL, y0 + 0.3, z0 + 0.42],
          [-WALL, y0 + 0.62, z0 + 0.3],
          [-WALL, y0 + 1, z0 + 0.44],
          [-WALL, y0 + 1.32, z0 + 0.34],
          [-WALL, y1, z0 + 0.4],
          [-WALL, y1, z0]
        )}Z`}
      />
      <g transform={at(-WALL, y0 + 1.22, z0 + 0.94)} fill="var(--sun)">
        <circle className="only-butter only-matcha" r="8" />
        <g className="only-black-coffee">
          <path d="M0.1 -8A8 8 0 1 0 6.9 4A7.2 7.2 0 0 1 0.1 -8Z" />
          <circle cx="34" cy="-22" r="1.3" />
          <circle cx="52" cy="4" r="1.1" />
          <circle cx="71" cy="-29" r="1.4" />
        </g>
      </g>
      <Leaves />
      {/* reveals */}
      <path
        fill="var(--wall-edge)"
        d={poly([-WALL, y0, z0], [0, y0, z0], [0, y0, z1], [-WALL, y0, z1])}
      />
      <path
        fill="var(--wall-cap)"
        d={poly([-WALL, y0, z0], [0, y0, z0], [0, y1, z0], [-WALL, y1, z0])}
      />
      {/* sashes */}
      <path
        className="sash"
        d={line([-0.05, y0, zMid], [-0.05, y1, zMid])}
        strokeWidth="5"
      />
      {[1 / 3, 2 / 3].map((t) => (
        <path
          key={t}
          className="sash"
          d={line(
            [-0.05, y0 + WINDOW.w * t, zMid],
            [-0.05, y0 + WINDOW.w * t, z1]
          )}
          strokeWidth="2.4"
        />
      ))}
    </g>
  </g>
);

// Everywhere in the room except the glass, so indoor light never dims the view.
const Inside = ({ id }) => (
  <clipPath id={`${id}-inside`}>
    <path
      clipRule="evenodd"
      d={
        poly([0, D, 0], [0, D, H], [0, 0, H], [W, 0, H], [W, 0, 0], [W, D, 0]) +
        onWindowWall(0, y0, y1, z0, z1)
      }
    />
  </clipPath>
);

// Where light through the window lands on the floor.
const land = (y, z) => [z * 1.02, y + z * 0.3, 0];
const Daylight = ({ id }) => (
  <g className="daylight">
    <linearGradient
      id={`${id}-shaft`}
      gradientUnits="userSpaceOnUse"
      x1="213"
      y1="147"
      x2="291"
      y2="341"
    >
      <stop className="daylight-stop" offset="0" stopOpacity="0.5" />
      <stop className="daylight-stop" offset="1" stopOpacity="0.12" />
    </linearGradient>
    <path
      style={{ fill: `url(#${id}-shaft)` }}
      clipPath={`url(#${id}-inside)`}
      d={poly(
        [0, y0, z1],
        land(y0, z1),
        land(y1, z1),
        land(y1, z0),
        [0, y1, z0],
        [0, y1, z1]
      )}
    />
    {[0, 1, 2].map((c) => {
      const a = y0 + (WINDOW.w / 3) * c + 0.03;
      const b = y0 + (WINDOW.w / 3) * (c + 1) - 0.03;
      return (
        <path
          key={c}
          d={poly(
            land(a, zMid + 0.05),
            land(b, zMid + 0.05),
            land(b, z1),
            land(a, z1)
          )}
        />
      );
    })}
    <path
      d={poly(
        land(y0 + 0.03, z0),
        land(y1 - 0.03, z0),
        land(y1 - 0.03, zMid - 0.05),
        land(y0 + 0.03, zMid - 0.05)
      )}
    />
  </g>
);

export const Cat = () => (
  <g transform={`${at(0.12, 1.34, z0)} scale(1.12)`}>
    <CatShape />
  </g>
);

const Sill = () => (
  <g>
    <Cuboid
      box={[0, y0 - 0.12, z0 - 0.07, 0.2, WINDOW.w + 0.24, 0.07]}
      tone="wall-cap"
    />
    {/* the little cactus from the photo */}
    <g transform={at(0.1, 2.1, z0)}>
      <circle fill="var(--leaf)" cx="-3.2" cy="-11.5" r="3.8" />
      <circle fill="var(--leaf)" cx="3" cy="-12" r="4" />
      <circle fill="var(--leaf)" cx="0" cy="-14.4" r="4" />
      <path fill="var(--rug)" d="M-7 -10H7L5.6 0.6C2.4 2 -2.4 2 -5.6 0.6Z" />
    </g>
    <Cat />
  </g>
);

/* ---------- Furniture ---------- */

const BOOKS = [
  // shelf level, x start, width, height, colour
  [0.66, 0.42, 0.09, 0.32, "sofa"],
  [0.66, 0.52, 0.07, 0.38, "rug"],
  [0.66, 0.6, 0.1, 0.34, "paper"],
  [0.66, 0.71, 0.07, 0.36, "slate"],
  [0.66, 0.95, 0.22, 0.12, "rug"],
  [1.24, 0.45, 0.2, 0.2, "paper"],
  [1.24, 0.82, 0.08, 0.36, "sofa"],
  [1.24, 0.91, 0.08, 0.33, "slate"],
  [1.24, 1, 0.1, 0.38, "rug"],
  [1.24, 1.11, 0.08, 0.35, "paper"],
  [0.08, 0.44, 0.34, 0.3, "paper"],
  [0.08, 0.86, 0.34, 0.3, "sofa"],
];

const Shelf = () => (
  <g>
    <Cuboid box={[0.35, 0.03, 0, 0.95, 0.36, 1.85]} tone="oak" />
    {[0.06, 0.64, 1.22].map((z) => (
      <path
        key={z}
        fill="var(--walnut)"
        d={onLeftFace(0.39, 0.4, 1.25, z, z + (z > 1 ? 0.56 : 0.52))}
      />
    ))}
    {BOOKS.map(([z, x, w, h, tone]) => (
      <path
        key={`${z}-${x}`}
        fill={`var(--${tone})`}
        d={onLeftFace(0.39, x, x + w, z, z + h)}
      />
    ))}
  </g>
);

const Pictures = () => (
  <g>
    <path fill="var(--walnut)" d={onLeftFace(0, 2.2, 2.95, 1.55, 2.12)} />
    <path fill="var(--sky)" d={onLeftFace(0, 2.25, 2.9, 1.6, 2.07)} />
    <path
      fill="var(--sofa)"
      d={poly(
        [2.25, 0, 1.6],
        [2.9, 0, 1.6],
        [2.9, 0, 1.7],
        [2.72, 0, 1.86],
        [2.62, 0, 1.76],
        [2.46, 0, 1.96],
        [2.25, 0, 1.7]
      )}
    />
    <path
      fill="var(--paper)"
      d={poly(
        [2.46, 0, 1.96],
        [2.52, 0, 1.885],
        [2.46, 0, 1.87],
        [2.4, 0, 1.895]
      )}
    />
    <path fill="var(--paper)" d={onLeftFace(0, 3.15, 3.55, 1.62, 2.02)} />
    <path fill="var(--rug)" d={onLeftFace(0, 3.21, 3.49, 1.68, 1.96)} />
  </g>
);

const LAMP = [0.3, 0.62];

// The glow on the walls, shelf and floor. Only Black coffee has the lamp on.
const Lamplight = ({ id }) => {
  const [x, y] = iso(...LAMP, 1.3);
  return (
    <g className="only-black-coffee">
      <radialGradient id={`${id}-lamplight`}>
        <stop className="lamplight" offset="0" stopOpacity="0.8" />
        <stop className="lamplight" offset="0.4" stopOpacity="0.36" />
        <stop className="lamplight" offset="1" stopOpacity="0" />
      </radialGradient>
      <circle
        cx={x}
        cy={y}
        r="290"
        fill={`url(#${id}-lamplight)`}
        clipPath={`url(#${id}-inside)`}
      />
    </g>
  );
};

const Lamp = () => {
  const [bx, by] = iso(...LAMP, 0);
  const [, ty] = iso(...LAMP, 1.42);
  return (
    <g>
      <ellipse cx={bx} cy={by} rx="10" ry="5" fill="var(--slate)" />
      <path d={`M${bx} ${by}V${ty}`} stroke="var(--slate)" strokeWidth="2.6" />
      <path
        className="lampshade"
        d={`M${bx - 9} ${ty - 20}H${bx + 9}L${bx + 15} ${ty + 5}C${bx + 8} ${ty + 9} ${bx - 8} ${ty + 9} ${bx - 15} ${ty + 5}Z`}
      />
    </g>
  );
};

const Desk = () => (
  <g>
    <Cuboid box={[2.2, 0.1, 0, 0.06, 0.06, 0.7]} tone="walnut" />
    <Cuboid box={[3.2, 0.1, 0, 0.5, 0.6, 0.7]} tone="walnut" />
    {[0.24, 0.47].map((z) => (
      <path
        key={z}
        className="drawer"
        d={line([3.24, 0.7, z], [3.66, 0.7, z])}
      />
    ))}
    <Cuboid box={[2.2, 0.68, 0, 0.06, 0.06, 0.7]} tone="walnut" />
    <Cuboid box={[2.15, 0.05, 0.7, 1.6, 0.72, 0.05]} tone="oak" />
    <Cuboid box={[2.84, 0.24, 0.75, 0.26, 0.2, 0.02]} tone="slate" />
    <Cuboid box={[2.94, 0.3, 0.77, 0.06, 0.04, 0.14]} tone="slate" />
    <Cuboid box={[2.55, 0.28, 0.86, 0.85, 0.05, 0.5]} tone="slate" />
    <path fill="var(--screen)" d={onLeftFace(0.33, 2.58, 3.37, 0.89, 1.33)} />
    <path
      fill="var(--paper)"
      opacity="0.85"
      d={onLeftFace(0.33, 2.98, 3.3, 1.03, 1.27)}
    />
    <Cuboid box={[2.66, 0.5, 0.75, 0.52, 0.17, 0.02]} tone="slate" />
    <Cuboid box={[3.42, 0.46, 0.75, 0.1, 0.1, 0.12]} tone="paper" />
  </g>
);

const Chair = () => (
  <g>
    {[
      [2.72, 1.04],
      [3.14, 1.04],
      [2.72, 1.46],
      [3.14, 1.46],
    ].map(([x, y]) => (
      <Cuboid
        key={`${x}-${y}`}
        box={[x, y, 0, 0.05, 0.05, 0.42]}
        tone="walnut"
      />
    ))}
    <Cuboid box={[2.7, 1.02, 0.42, 0.5, 0.5, 0.06]} tone="slate" />
    <Cuboid box={[2.72, 1.46, 0.5, 0.46, 0.05, 0.42]} tone="slate" />
  </g>
);

export const Sofa = () => (
  <g>
    <Cuboid box={[0.05, 2.45, 0.08, 0.9, 1.5, 0.3]} tone="sofa" />
    <Cuboid box={[0.05, 2.45, 0.38, 0.22, 1.5, 0.42]} tone="sofa" />
    <Cuboid box={[0.05, 2.45, 0.38, 0.88, 0.16, 0.2]} tone="sofa" />
    <Cuboid box={[0.27, 2.62, 0.38, 0.7, 0.57, 0.1]} tone="sofa-seat" />
    <Cuboid box={[0.27, 3.21, 0.38, 0.7, 0.57, 0.1]} tone="sofa-seat" />
    <Cuboid box={[0.05, 3.79, 0.38, 0.88, 0.16, 0.2]} tone="sofa" />
  </g>
);

const LowTable = () => (
  <g>
    {[
      [1.95, 2.1],
      [2.74, 2.1],
      [1.95, 2.6],
      [2.74, 2.6],
    ].map(([x, y]) => (
      <Cuboid
        key={`${x}-${y}`}
        box={[x, y, 0, 0.05, 0.05, 0.34]}
        tone="walnut"
      />
    ))}
    <Cuboid box={[1.9, 2.05, 0.34, 0.95, 0.66, 0.06]} tone="oak" />
  </g>
);

const Plant = () => (
  <g>
    <g transform={at(4.42, 0.46, 0.3)}>
      <path
        fill="var(--leaf)"
        d="M0 0C-4 -26 -20 -40 -30 -42C-28 -24 -16 -8 0 0ZM0 0C2 -30 12 -50 24 -58C28 -38 18 -14 0 0ZM0 0C-6 -30 -4 -58 4 -74C12 -54 10 -24 0 0Z"
      />
      <path
        fill="var(--leaf-dark)"
        d="M0 0C8 -18 22 -28 34 -28C30 -12 16 -2 0 0ZM0 0C-8 -14 -20 -20 -30 -18C-26 -6 -12 1 0 0Z"
      />
    </g>
    <Cuboid box={[4.25, 0.29, 0, 0.34, 0.34, 0.34]} tone="paper" />
  </g>
);

const Rug = () => (
  <g>
    <path
      fill="var(--rug)"
      d={poly([1.35, 1.65], [3.45, 1.65], [3.45, 3.35], [1.35, 3.35])}
    />
    <path
      className="rug-line"
      d={poly([1.47, 1.77], [3.33, 1.77], [3.33, 3.23], [1.47, 3.23])}
    />
  </g>
);

export default function Room({ id }) {
  return (
    <g className="room">
      <Shell />
      <Inside id={id} />
      <Window id={id} />
      <Pictures />
      <Rug />
      <Daylight id={id} />
      <Shelf />
      <Lamplight id={id} />
      <Lamp />
      <Desk />
      <Plant />
      <Sill />
      <Chair />
      <Sofa />
      <LowTable />
    </g>
  );
}
