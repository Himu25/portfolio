"use client";

import { useMemo, useState } from "react";

const MINUTES = 7 * 24 * 60;
const EVENTS = 1_200_000;
const BUCKETS = [
  { label: "1 min", m: 1 },
  { label: "5 min", m: 5 },
  { label: "15 min", m: 15 },
  { label: "1 hour", m: 60 },
];

function series() {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const out = new Float32Array(MINUTES);
  for (let t = 0; t < MINUTES; t++) {
    const hour = (t / 60) % 24;
    const day = Math.floor(t / 1440);
    const diurnal = 0.55 + 0.45 * Math.sin(((hour - 8) / 24) * Math.PI * 2);
    const weekend = day >= 5 ? 0.7 : 1;
    const spike = rnd() > 0.9985 ? 2.6 : 1;
    out[t] = diurnal * weekend * spike * (0.75 + rnd() * 0.5);
  }
  const sum = out.reduce((a, b) => a + b, 0);
  for (let t = 0; t < MINUTES; t++) out[t] = (out[t] / sum) * EVENTS;
  return out;
}

function Chart({ data, tint }: { data: number[]; tint: string }) {
  const W = 600;
  const H = 220;
  const max = Math.max(...data);
  const d = data
    .map(
      (v, k) =>
        `${k ? "L" : "M"}${((k / (data.length - 1)) * W).toFixed(1)},${(
          H -
          8 -
          (v / max) * (H - 24)
        ).toFixed(1)}`
    )
    .join("");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden>
      {[0.25, 0.5, 0.75].map((g) => (
        <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="rgba(0,0,0,.06)" />
      ))}
      <path d={`${d}L${W},${H}L0,${H}Z`} fill={tint} opacity=".08" />
      <path
        d={d}
        fill="none"
        stroke={tint}
        strokeWidth={data.length > 3000 ? 0.6 : 1.6}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function Bucketing() {
  const raw = useMemo(series, []);
  const [b, setB] = useState(3);
  const m = BUCKETS[b].m;
  const points = useMemo(() => {
    const out: number[] = [];
    for (let t = 0; t < MINUTES; t += m) {
      let s = 0;
      for (let k = t; k < t + m && k < MINUTES; k++) s += raw[k];
      out.push(s);
    }
    return out;
  }, [raw, m]);
  const ratio = Math.round(EVENTS / points.length);

  return (
    <div className="db-body">
      <div className="db-chart">
        <p className="d-label">Events per bucket · tenant “acme” · last 7 days</p>
        <Chart data={points} tint="var(--tint)" />
      </div>
      <div className="db-ctrl">
        <div>
          <p className="d-label">Server-side bucket size</p>
          <input
            type="range"
            min={0}
            max={3}
            step={1}
            value={b}
            onChange={(e) => setB(+e.target.value)}
            aria-label="Bucket size"
            aria-valuetext={BUCKETS[b].label}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 12,
              color: "var(--muted)",
            }}
          >
            {BUCKETS.map((x) => (
              <span key={x.label}>{x.label}</span>
            ))}
          </div>
        </div>
        <div className="db-stat">
          <b>1.2M</b>
          <span>raw events this week</span>
        </div>
        <div className="db-stat">
          <b>{points.length.toLocaleString("en-IN")}</b>
          <span>points sent to the chart</span>
        </div>
        <div className="db-stat">
          <b>{ratio.toLocaleString("en-IN")}</b>
          <span>average events per chart point</span>
        </div>
      </div>
    </div>
  );
}

function Splitting() {
  const [split, setSplit] = useState(true);
  const initial = split ? 87 : 205;
  return (
    <div className="bundle">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <p className="d-label">Initial JavaScript, gzipped</p>
        <div className="seg" role="group" aria-label="Build">
          <button aria-pressed={!split} onClick={() => setSplit(false)}>
            One bundle
          </button>
          <button aria-pressed={split} onClick={() => setSplit(true)}>
            Route splitting
          </button>
        </div>
      </div>
      <div className="bundle-row">
        <span>
          <b>First load</b>
        </span>
        <div className="bundle-bar">
          <i style={{ width: `${(initial / 205) * 100}%` }} />
        </div>
        <span className="mono">{initial} kB</span>
      </div>
      {["Overview", "Alerts", "Tenants", "Pipelines", "Reports", "Settings", "Audit log"].map((p) => (
        <div key={p} className="bundle-row lazy">
          <span style={{ color: "var(--muted)" }}>{p}</span>
          <div className="bundle-bar">
            <i style={{ width: split ? "100%" : "0%" }} />
          </div>
          <span className="mono" style={{ color: "var(--muted)", fontSize: 12 }}>
            {split ? "on visit" : "in bundle"}
          </span>
        </div>
      ))}
      <p style={{ fontSize: 13, color: "var(--muted)" }}>
        {split
          ? "React.lazy + Suspense per route, each wrapped in an error boundary so one failed chunk can't blank the app."
          : "Every page ships up front, even the ones most users never open."}
      </p>
    </div>
  );
}

export default function DashboardDemo() {
  const [tab, setTab] = useState<"bucket" | "split">("bucket");
  return (
    <>
      <div className="tabs" role="group" aria-label="Dashboard demo">
        <button aria-pressed={tab === "bucket"} onClick={() => setTab("bucket")}>
          <b>Time bucketing</b>
          <span>1.2M events → ~170 points</span>
        </button>
        <button aria-pressed={tab === "split"} onClick={() => setTab("split")}>
          <b>Code splitting</b>
          <span>205 kB → 87 kB</span>
        </button>
      </div>
      <p className="try">
        <span className="try-dot" />
        {tab === "bucket"
          ? "Drag the slider to see how grouping changes the number of chart points."
          : "Switch builds to see what the first visit downloads."}
      </p>
      <div className="stage">
        <div className="demo">
          <div className="d-bar">
            <span>
              <b>Monitoring</b>Multi-tenant telemetry
            </span>
            <span className="mono">Sample week</span>
          </div>
          {tab === "bucket" ? <Bucketing /> : <Splitting />}
        </div>
      </div>
    </>
  );
}
