"use client";
// Choose where the camera looks next and watch the map fill in.
import { useEffect, useId, useMemo, useRef, useState } from "react";
import Choice from "./Choice";
import LayoutBox from "./LayoutBox";
import { Cat } from "./Room";
import { LAYOUT, ROOM, VIEWBOX, WINDOW, iso, line, poly } from "./iso";
import { VIEWS, scanRoom } from "./scan";

const LABELS = {
  desk: "the desk",
  sofa: "the sofa",
  corner: "the window",
  above: "the rug",
};
const START = ["desk"];
const FIRST_NOTE = "Pick the next view.";
const STILL_HIDDEN =
  "Even after four views, some parts of the room are still hidden.";
const ENOUGH = 0.5; // share of an object that must be seen before it gets a box

const { w: W, d: D, h: H } = ROOM;

// Faint outline of the room, for the parts nobody has looked at yet.
const Outline = () => (
  <g>
    <path className="outline-floor" d={poly([0, 0], [W, 0], [W, D], [0, D])} />
    <path
      className="outline-wall"
      d={poly([0, 0, 0], [0, D, 0], [0, D, H], [0, 0, H])}
    />
    <path
      className="outline-wall"
      d={poly([0, 0, 0], [W, 0, 0], [W, 0, H], [0, 0, H])}
    />
    <path
      className="outline-window"
      d={poly(
        [0, WINDOW.y, WINDOW.z],
        [0, WINDOW.y + WINDOW.w, WINDOW.z],
        [0, WINDOW.y + WINDOW.w, WINDOW.z + WINDOW.h],
        [0, WINDOW.y, WINDOW.z + WINDOW.h]
      )}
    />
  </g>
);

// The small pyramid used in 3D vision to show where a camera is pointing.
const frustum = ({ from, to }, reach) => {
  const look = to.map((v, i) => v - from[i]);
  const len = Math.sqrt(look[0] ** 2 + look[1] ** 2 + look[2] ** 2);
  const f = look.map((v) => v / len);
  const flat = Math.sqrt(f[0] ** 2 + f[1] ** 2);
  const side =
    flat > 0.2 ? [-f[1] / flat, f[0] / flat, 0] : [0.7071, -0.7071, 0];
  const up = [
    side[1] * f[2] - side[2] * f[1],
    side[2] * f[0] - side[0] * f[2],
    side[0] * f[1] - side[1] * f[0],
  ];
  const corner = (a, b) =>
    from.map(
      (v, i) => v + reach * (f[i] + a * 0.62 * side[i] + b * 0.44 * up[i])
    );
  return [corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)];
};

const Pose = ({ view, reach, ...rest }) => {
  const corners = frustum(view, reach);
  return (
    <g {...rest}>
      <path d={poly(...corners)} />
      {corners.map((corner, i) => (
        <path key={i} d={line(view.from, corner)} />
      ))}
    </g>
  );
};

const ROTORS = [
  [-17, -9],
  [17, -9],
  [-17, 3],
  [17, 3],
];

const Drone = ({ view }) => {
  const [x, y] = iso(...view.from);
  const [fx, fy] = iso(view.from[0], view.from[1], 0);
  return (
    <>
      <ellipse
        className="drone-shadow"
        style={{ transform: `translate(${fx}px, ${fy}px)` }}
        rx="17"
        ry="8.5"
      />
      <g className="drone" style={{ transform: `translate(${x}px, ${y}px)` }}>
        <path className="drone-arm" d="M-17 -8L17 4M17 -8L-17 4" />
        {ROTORS.map(([cx, cy]) => (
          <ellipse
            key={`${cx} ${cy}`}
            className="drone-rotor"
            cx={cx}
            cy={cy}
            rx="10"
            ry="4.6"
          />
        ))}
        <rect
          className="drone-body"
          x="-9.5"
          y="-7.5"
          width="19"
          height="12"
          rx="5.5"
        />
        <circle className="drone-lens" cy="0.4" r="3" />
      </g>
    </>
  );
};

// Group the points by colour and by who can see them, one path per group.
// Drawing 30 paths is far lighter than drawing 5,000 circles.
const buildLayers = () => {
  const points = scanRoom();
  const groups = new Map();
  const objects = {};
  for (const { p, tone, object, seenBy } of points) {
    if (object) {
      objects[object] ??= [];
      objects[object].push(seenBy);
    }
    if (!seenBy.length) continue;
    const key = `${tone}|${seenBy.join()}`;
    if (!groups.has(key)) groups.set(key, { key, tone, seenBy, dots: [] });
    groups.get(key).dots.push(p);
  }
  const layers = [...groups.values()].map(({ dots, ...group }) => ({
    ...group,
    count: dots.length,
    d: dots
      .map((p) => {
        const [x, y] = iso(...p);
        return `M${x.toFixed(1)} ${y.toFixed(1)}h0`;
      })
      .join(""),
  }));
  return { total: points.length, layers, objects };
};

const NOTHING_YET = { total: 1, layers: [], objects: {} };

const percent = (share) => Math.round(share * 100);

export default function MapSketch() {
  const titleId = useId();
  const root = useRef(null);
  const [onScreen, setOnScreen] = useState(false);
  const [visited, setVisited] = useState(START);
  const [note, setNote] = useState(FIRST_NOTE);

  // The scan takes a moment to compute, so wait until the sketch is on screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setOnScreen(true);
        observer.disconnect();
      },
      { rootMargin: "300px" }
    );
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  const scan = useMemo(
    () => (onScreen ? buildLayers() : NOTHING_YET),
    [onScreen]
  );

  const isSeen = (seenBy, views = visited) =>
    seenBy.some((id) => views.includes(id));
  const coverage = (views) =>
    scan.layers
      .filter((layer) => isSeen(layer.seenBy, views))
      .reduce((sum, layer) => sum + layer.count, 0) / scan.total;

  const found = Object.keys(scan.objects).filter((name) => {
    const points = scan.objects[name];
    return (
      points.filter((seenBy) => isSeen(seenBy)).length >= points.length * ENOUGH
    );
  });

  const remaining = VIEWS.filter((view) => !visited.includes(view.id));
  const current = VIEWS.find((view) => view.id === visited.at(-1));

  const visit = (id, chosenByDrone) => {
    const next = [...visited, id];
    // Subtract the rounded figures, so the numbers on screen always add up.
    const gain = percent(coverage(next)) - percent(coverage(visited));
    const added = id === "corner" ? `${gain}% and a cat` : `${gain}%`;
    setVisited(next);
    if (remaining.length === 1) {
      const rest = percent(coverage(next)) < 100 ? ` ${STILL_HIDDEN}` : "";
      setNote(`The last view, ${LABELS[id]}, added ${added}.${rest}`);
    } else if (chosenByDrone) {
      setNote(`It chose ${LABELS[id]}, the view that adds the most: ${added}.`);
    } else {
      setNote(`Looking at ${LABELS[id]} added ${added}.`);
    }
  };

  const letItChoose = () => {
    const [best] = remaining
      .map((view) => ({ id: view.id, share: coverage([...visited, view.id]) }))
      .sort((a, b) => b.share - a.share);
    visit(best.id, true);
  };

  const startOver = () => {
    setVisited(START);
    setNote(FIRST_NOTE);
  };

  return (
    <div className="sketch" ref={root}>
      <svg viewBox={VIEWBOX} role="img" aria-labelledby={titleId}>
        <title id={titleId}>
          {`Sketch of a room being mapped by a small drone, ${visited.length} of ${VIEWS.length} views taken. Mapped so far: ${found.join(", ") || "nothing"}.`}
        </title>
        <Outline />
        <g className="points">
          {scan.layers.map((layer) => (
            <path
              key={layer.key}
              className={`tone-${layer.tone}`}
              d={layer.d}
              style={{ opacity: isSeen(layer.seenBy) ? undefined : 0 }}
            />
          ))}
        </g>
        <g className={visited.includes("corner") ? "reveal is-on" : "reveal"}>
          <Cat />
        </g>
        {Object.keys(LAYOUT)
          .filter((name) => name !== "window")
          .map((name) => (
            <LayoutBox
              key={name}
              box={LAYOUT[name]}
              label={name}
              className={found.includes(name) ? "reveal is-on" : "reveal"}
            />
          ))}
        {VIEWS.map((view) =>
          visited.includes(view.id) ? (
            <Pose key={view.id} view={view} reach={0.4} className="pose" />
          ) : (
            <Pose
              key={view.id}
              view={view}
              reach={0.4}
              className="pose pose-open"
              onClick={() => visit(view.id)}
            />
          )
        )}
        <Pose key={current.id} view={current} reach={1} className="beam" />
        <Drone view={current} />
      </svg>

      <div className="sketch-controls">
        <p aria-live="polite">
          {onScreen && <strong>{percent(coverage(visited))}% mapped.</strong>}{" "}
          {note}
        </p>
        <div className="sketch-buttons">
          {VIEWS.filter((view) => !START.includes(view.id)).map((view) => (
            <Choice
              key={view.id}
              done={visited.includes(view.id)}
              onClick={() => visit(view.id)}
            >
              Look at {LABELS[view.id]}
            </Choice>
          ))}
          <button
            type="button"
            onClick={remaining.length ? letItChoose : startOver}
          >
            {remaining.length ? "Let the drone choose" : "Start over"}
          </button>
        </div>
      </div>
    </div>
  );
}
