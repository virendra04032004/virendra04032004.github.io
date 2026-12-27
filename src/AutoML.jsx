import { useState } from "react";
import { samples, rows, compare } from "./models";
function Plot({ id, model, value }) {
  const data = rows(id),
    s = samples[id],
    max = Math.max(...data.map((p) => p.y)) * 1.12;
  const X = (x) => 32 + (376 * (x - s.min)) / (s.max - s.min),
    Y = (y) => 190 - (166 * y) / max;
  return (
    <svg
      className="plot"
      viewBox="0 0 440 224"
      role="img"
      aria-label={
        s.target +
        " by " +
        s.input +
        (model ? " with " + model.name : " across 60 synthetic observations")
      }
    >
      {[0, 1, 2, 3].map((i) => {
        const n = Math.round((max * i) / 3);
        return (
          <g key={i}>
            <path
              d={"M32 " + Y(n) + "H410"}
              stroke="currentColor"
              opacity=".17"
            />
            <text x="25" y={Y(n) + 4} textAnchor="end">
              {n}
            </text>
          </g>
        );
      })}
      {data.map((p) => (
        <circle
          key={p.x}
          cx={X(p.x)}
          cy={Y(p.y)}
          r="3"
          fill={p.test ? "var(--paper)" : "currentColor"}
          stroke="currentColor"
          opacity=".75"
        />
      ))}
      {[s.min, s.max].map((x) => (
        <text key={x} x={X(x)} y="211" textAnchor="middle">
          {x}
          {s.unit}
        </text>
      ))}
      {model && (
        <>
          <polyline
            points={data
              .map((p) => X(p.x) + "," + Y(model.predict(p.x)))
              .join(" ")}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.5"
          />
          <circle
            cx={X(value)}
            cy={Y(model.predict(value))}
            r="6"
            fill="var(--accent)"
            stroke="var(--ink)"
            strokeWidth="2"
          />
        </>
      )}
    </svg>
  );
}
export function AutoCover({ open }) {
  return (
    <div className="autoPanel">
      <small>Café orders · Sample data</small>
      <Plot id={0} model={compare(rows(0))[0]} value={27} />
      <button className="fill" onClick={() => open("AutoML demo")}>
        Try AutoML demo
      </button>
    </div>
  );
}
export function AutoDemo() {
  const [id, select] = useState(0),
    [results, set] = useState(null),
    [value, change] = useState(25);
  const s = samples[id],
    best = results?.[0];
  return (
    <div className="autoDemo">
      <small>Dynamic AutoML · Browser demo</small>
      <h3>Predict {s.target}</h3>
      <p className="note">
        A small example using synthetic data. All calculations run in your
        browser.
      </p>
      <div className="choices">
        {samples.map((option, i) => (
          <button
            key={i}
            aria-pressed={id === i}
            onClick={() => {
              select(i);
              set(null);
              change(option.min + 15);
            }}
          >
            {option.title}
          </button>
        ))}
      </div>
      <Plot id={id} model={best} value={value} />
      {!results ? (
        <>
          <p>
            Fit four configurations on 48 observations. Compare their
            predictions against the 12 held-out observations shown as hollow
            circles.
          </p>
          <button className="fill" onClick={() => set(compare(rows(id)))}>
            Compare models
          </button>
        </>
      ) : (
        <>
          <div role="status">
            <strong>Lowest mean absolute error</strong>
            <div className="ranking">
              {results.map((r) => (
                <div key={r.name}>
                  <span>{r.name}</span>
                  <b>
                    {r.mae.toFixed(2)} {s.target}
                  </b>
                </div>
              ))}
            </div>
          </div>
          <label>
            {s.input} · {value} {s.unit}
            <input
              type="range"
              min={s.min}
              max={s.max}
              value={value}
              onChange={(e) => change(+e.target.value)}
            />
          </label>
          <output>
            Prediction · {Math.round(best.predict(value))} {s.target}
          </output>
          <button className="line" onClick={() => set(null)}>
            Reset demo
          </button>
        </>
      )}
    </div>
  );
}
