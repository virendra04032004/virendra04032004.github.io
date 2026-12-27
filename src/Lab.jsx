import { useState, useEffect, useRef } from "react";
import { sample, start, advance } from "./kmeans";
const colors = [
  "#ff995f",
  "#8fb3df",
  "#ded08b",
  "#c49acb",
  "#93c4ad",
  "#f28d97",
];
export default function Lab() {
  const [state, set] = useState(() => start(sample(37), 4)),
    [running, run] = useState(false),
    [angle, rotate] = useState(0.3);
  const drag = useRef(),
    k = state.centers.length;
  useEffect(() => {
    if (!running || state.done) return;
    const id = setTimeout(() => set(advance), 480);
    return () => clearTimeout(id);
  }, [state, running]);
  function reset(data = state.data, count = k) {
    run(false);
    set(start(data, count));
  }
  function point([x, y, z]) {
    const a = x * Math.cos(angle) + z * Math.sin(angle),
      b = z * Math.cos(angle) - x * Math.sin(angle);
    return [240 + 143 * a, 170 + 132 * y - 35 * b, b];
  }
  const projected = state.data
    .map((p, i) => [...point(p), i])
    .sort((a, b) => a[2] - b[2]);
  return (
    <div className="experiment">
      <svg
        viewBox="0 0 480 350"
        aria-label="Three-dimensional scatter plot. Drag horizontally or use arrow keys to rotate."
        tabIndex={0}
        onKeyDown={(e) => {
          if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
            e.preventDefault();
            rotate(angle + (e.key === "ArrowLeft" ? -0.2 : 0.2));
          }
        }}
        onPointerDown={(e) => {
          drag.current = [e.clientX, angle];
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (drag.current)
            rotate(drag.current[1] + (e.clientX - drag.current[0]) * 0.012);
        }}
        onLostPointerCapture={() => (drag.current = null)}
      >
        {projected.map(([x, y, z, i]) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={3.7 + z}
            fill={colors[state.labels[i]] || "#e1ddd3"}
            opacity={0.76 + z * 0.19}
          />
        ))}
        {state.centers.map((p, i) => {
          const [x, y] = point(p);
          return (
            <g key={i} transform={"translate(" + x + " " + y + ")"}>
              <circle r="9" fill="#111" stroke={colors[i]} strokeWidth="2" />
              <path d="M-4 0h8M0 -4v8" stroke="white" strokeWidth="2" />
            </g>
          );
        })}
      </svg>
      <div className="readout" aria-live="polite">
        {state.done
          ? "Converged"
          : running
            ? "Running"
            : state.steps
              ? "Paused"
              : "240 sample points"}{" "}
        · Step {state.steps}{" "}
        {state.steps > 0 && " · SSE " + state.error.toFixed(2)}
      </div>
      <div className="controls">
        <label>
          Clusters{" "}
          <select
            value={k}
            onChange={(e) => reset(state.data, +e.target.value)}
          >
            {[2, 3, 4, 5, 6].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <button onClick={() => (state.done ? reset() : run(!running))}>
          {state.done ? "Reset" : running ? "Pause" : "Run"}
        </button>
        <button disabled={state.done || running} onClick={() => set(advance)}>
          Step
        </button>
        <button onClick={() => reset(sample(Date.now()))}>New data</button>
      </div>
    </div>
  );
}
