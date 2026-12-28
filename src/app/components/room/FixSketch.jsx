"use client";
// Say what is wrong with the layout and only that box changes.
import { useEffect, useId, useRef, useState } from "react";
import Choice from "./Choice";
import LayoutBox from "./LayoutBox";
import Room from "./Room";
import { LAYOUT, VIEWBOX } from "./iso";

const MISTAKES = [
  {
    id: "sofa",
    wrong: [0.85, 2.3, 0, 0.96, 1.56, 0.84],
    says: "The sofa is right against the wall.",
    done: "Moved the sofa back.",
  },
  {
    id: "desk",
    wrong: [2.12, 0.03, 0, 1.66, 0.77, 1.42],
    says: "The desk is lower than that.",
    done: "Lowered the desk.",
  },
  {
    id: "window",
    wrong: [0, 0.75, 0.9, 0.06, 0.72, 1.3],
    says: "The window is wider than that.",
    done: "Widened the window.",
  },
];
const isMistake = (name) => MISTAKES.some((m) => m.id === name);
const CORRECT_BOXES = Object.keys(LAYOUT).filter((name) => !isMistake(name));

const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);

// A layout box that slides to its new size and place when `box` changes.
const MovingBox = ({ box, ...rest }) => {
  const [shown, setShown] = useState(box);
  const latest = useRef(box);

  useEffect(() => {
    const from = latest.current;
    if (from === box) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = calm ? 1 : 850;
    const start = performance.now();
    let frame;
    const step = (now) => {
      const t = Math.min(1, Math.max(0, now - start) / duration);
      const next =
        t === 1 ? box : from.map((v, i) => v + (box[i] - v) * ease(t));
      latest.current = next;
      setShown(next);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [box]);

  return <LayoutBox box={shown} {...rest} />;
};

export default function FixSketch() {
  const id = useId();
  const [fixed, setFixed] = useState([]);
  const last = MISTAKES.find((m) => m.id === fixed.at(-1));
  const allFixed = fixed.length === MISTAKES.length;

  return (
    <div className="sketch">
      <svg viewBox={VIEWBOX} role="img" aria-labelledby={`${id}-title`}>
        <title id={`${id}-title`}>
          {`Sketch of a room with a labelled box around each object. ${MISTAKES.length - fixed.length} of the boxes do not fit.`}
        </title>
        <g className="room-behind">
          <Room id={id} />
        </g>
        {CORRECT_BOXES.map((name) => (
          <LayoutBox key={name} box={LAYOUT[name]} />
        ))}
        {MISTAKES.map((m) => (
          <MovingBox
            key={m.id}
            box={fixed.includes(m.id) ? LAYOUT[m.id] : m.wrong}
            label={m.id}
            className={fixed.includes(m.id) ? "" : "is-wrong"}
          />
        ))}
      </svg>

      <div className="sketch-controls">
        <p aria-live="polite">
          {last
            ? `${last.done} Nothing else changed.`
            : "Three boxes don’t fit the room. Say what’s wrong with one."}
        </p>
        <div className="sketch-buttons">
          {MISTAKES.map((m) => (
            <Choice
              key={m.id}
              className="is-speech"
              done={fixed.includes(m.id)}
              onClick={() => setFixed([...fixed, m.id])}
            >
              “{m.says}”
            </Choice>
          ))}
          {allFixed && (
            <button type="button" onClick={() => setFixed([])}>
              Start over
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
