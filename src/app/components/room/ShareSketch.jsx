"use client";
// Spatial anchor registry: a shared anchor goes live once both teams approve it.
import { useId, useState } from "react";
import Choice from "./Choice";
import Room from "./Room";
import { VIEWBOX, iso } from "./iso";

const TEAMS = ["A", "B"];

const at = (x, y, z) => {
  const [sx, sy] = iso(x, y, z);
  return `translate(${sx.toFixed(1)} ${sy.toFixed(1)})`;
};

// Eye positions in room coordinates, so sight lines start from the right place.
const EYES = { A: [4.15, 2.75, 1.5], B: [0.62, 3.1, 1.16] };
const PIN = [0.12, 1.34, 1.62];

const Head = () => (
  <g>
    <circle className="skin" r="12" />
    <path
      className="hair"
      d="M-12.2 -2.2C-11.4 -12.6 -4 -15 2 -14.2C10 -13.2 13.4 -7 12.4 2.4C8 -1 -4 -5 -12.2 -2.2Z"
    />
    <path className="headset-strap" d="M-8 -1.6L12.2 1.6" />
    <rect
      className="headset"
      x="-15"
      y="-5.6"
      width="16"
      height="10.4"
      rx="4.4"
      transform="rotate(8)"
    />
    <path
      className="headset-lens"
      d="M-11.6 -4.2V1.2M-8.3 -3.7V1.7M-5 -3.2V2.2"
    />
  </g>
);

const Standing = () => {
  const [x, floor] = iso(EYES.A[0], EYES.A[1], 0);
  const [, head] = iso(...EYES.A);
  const hip = floor - 52;
  const shoulder = head + 13;
  return (
    <g className="person-a">
      <ellipse className="drone-shadow" cx={x} cy={floor + 1} rx="22" ry="10" />
      <path
        className="limb trousers"
        d={`M${x - 5} ${hip}L${x - 7} ${floor - 3}`}
      />
      <path
        className="limb trousers"
        d={`M${x + 5} ${hip}L${x + 8} ${floor}`}
      />
      <path
        className="torso"
        d={`M${x - 11} ${shoulder + 6}Q${x - 11} ${shoulder - 2} ${x - 3} ${shoulder - 2}H${x + 4}Q${x + 13} ${shoulder - 2} ${x + 13} ${shoulder + 8}L${x + 12} ${hip + 4}Q${x} ${hip + 9} ${x - 11} ${hip + 3}Z`}
      />
      <path
        className="limb sleeve"
        d={`M${x - 7} ${shoulder + 5}L${x - 22} ${shoulder + 11}L${x - 32} ${shoulder - 3}`}
      />
      <circle className="skin" cx={x - 33} cy={shoulder - 6} r="4.6" />
      <g transform={`translate(${x} ${head})`}>
        <Head />
      </g>
    </g>
  );
};

const Seated = () => {
  const [ex, ey] = EYES.B;
  const [x, hip] = iso(ex, ey, 0.56);
  const [, head] = iso(...EYES.B);
  const [kneeX, kneeY] = iso(1.06, ey, 0.55);
  const [footX, footY] = iso(1.12, ey, 0.06);
  const shoulder = head + 13;
  const leg = (dx, dy) =>
    `M${x + dx} ${hip + dy}L${kneeX + dx} ${kneeY + dy}L${footX + dx} ${footY + dy}`;
  return (
    <g className="person-b">
      <path className="limb trousers" d={leg(5, -4)} />
      <path className="limb trousers" d={leg(-4, 1)} />
      <path
        className="torso"
        d={`M${x - 12} ${shoulder + 7}Q${x - 12} ${shoulder - 2} ${x - 3} ${shoulder - 2}H${x + 4}Q${x + 12} ${shoulder - 2} ${x + 12} ${shoulder + 7}L${x + 11} ${hip + 1}Q${x} ${hip + 8} ${x - 12} ${hip + 2}Z`}
      />
      <path
        className="limb sleeve"
        d={`M${x + 5} ${shoulder + 6}L${x + 8} ${shoulder + 20}L${kneeX - 4} ${kneeY - 7}`}
      />
      <circle className="skin" cx={kneeX - 2} cy={kneeY - 7} r="4.2" />
      <g transform={`translate(${x} ${head})`}>
        <Head />
      </g>
    </g>
  );
};

const Pin = ({ spot, label, className = "", flip }) => (
  <g transform={at(...spot)} className={`anchor ${className}`}>
    <path
      className="anchor-pin"
      d="M0 0C-3.4 -7 -9.4 -10.6 -9.4 -17.4A9.4 9.4 0 0 1 9.4 -17.4C9.4 -10.6 3.4 -7 0 0Z"
    />
    <circle className="anchor-hole" cy="-17.4" r="3.4" />
    <text x={flip ? -15 : 15} y="-12.4" textAnchor={flip ? "end" : "start"}>
      {label}
    </text>
  </g>
);

const Sight = ({ from, className }) => {
  const [x1, y1] = iso(...from);
  const [x2, y2] = iso(...PIN);
  return (
    <path
      className={`sight ${className}`}
      d={`M${x1 - 12} ${y1}L${x2 + 6} ${y2 - 10}`}
    />
  );
};

export default function ShareSketch() {
  const id = useId();
  const [approvals, setApprovals] = useState([]);
  const live = approvals.length === TEAMS.length;

  const status = live
    ? "Both teams agreed, so now everyone sees it."
    : approvals.length
      ? `Team ${approvals[0]} said yes. Team ${approvals[0] === "A" ? "B" : "A"} still has to agree.`
      : "Team A wants to pin a note where the cat sits. Only Team A can see it so far.";

  return (
    <div className="sketch">
      <svg viewBox={VIEWBOX} role="img" aria-labelledby={`${id}-title`}>
        <title id={`${id}-title`}>
          {`Sketch of two people in mixed reality headsets sharing a room. The note pinned above the cat is ${live ? "visible to both" : "waiting for approval"}.`}
        </title>
        <Room id={id} />
        <Sight from={EYES.A} className={live ? "is-live" : ""} />
        <Sight from={EYES.B} className={live ? "is-live" : "is-hidden"} />
        <Seated />
        <Standing />
        <Pin spot={[3.98, 0.02, 1.72]} label="notes" />
        <Pin spot={[4.42, 0.46, 1.24]} label="water me" />
        <Pin
          spot={PIN}
          label="cat’s spot"
          flip
          className={live ? "" : "is-proposed"}
        />
      </svg>

      <div className="sketch-controls">
        <p aria-live="polite">{status}</p>
        <ol className="ledger" aria-label="The shared record">
          <li>Team A proposed “cat’s spot”</li>
          {approvals.map((team) => (
            <li key={team}>Team {team} approved</li>
          ))}
          {live && <li>Live for everyone</li>}
        </ol>
        <div className="sketch-buttons">
          {TEAMS.map((team) => (
            <Choice
              key={team}
              done={approvals.includes(team)}
              onClick={() => setApprovals([...approvals, team])}
            >
              Approve as Team {team}
            </Choice>
          ))}
          {live && (
            <button type="button" onClick={() => setApprovals([])}>
              Start over
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
