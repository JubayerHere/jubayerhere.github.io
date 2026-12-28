import { faces, iso } from "./iso";

// Where along its lid an object's name sits. The middle, unless listed here.
const NAME_SPOT = { desk: 0.74 };

// A see-through box with a name on it: how a 3D layout describes an object.
export default function LayoutBox({ box, label, className = "" }) {
  const f = faces(box);
  const [x, y, z, w, d, h] = box;
  const [cx, cy] = iso(x + w * (NAME_SPOT[label] ?? 0.5), y + d / 2, z + h);
  const [, topY] = iso(x, y, z + h);
  const isNarrow = w + d < 1.2; // no room for the name on the lid
  return (
    <g className={`layout-box ${className}`}>
      <path d={f.right} />
      <path d={f.left} />
      <path d={f.top} />
      {label && (
        <text x={cx} y={isNarrow ? topY - 8 : cy + 5}>
          {label}
        </text>
      )}
    </g>
  );
}
