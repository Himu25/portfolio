"use client";

import { useEffect, useRef, useState } from "react";

const path = [
  [40, 300],
  [40, 230],
  [130, 230],
  [130, 150],
  [230, 150],
  [230, 90],
  [330, 90],
  [330, 40],
];
const ROUTE = "M" + path.join(" L");
const legs = path.slice(1).map(([x, y], i) => {
  const [fromX, fromY] = path[i];
  const dx = x - fromX,
    dy = y - fromY;
  return { fromX, fromY, dx, dy, length: Math.hypot(dx, dy), a: (Math.atan2(dy, dx) * 180) / Math.PI };
});
const length = legs.reduce((sum, leg) => sum + leg.length, 0);

function position(progress: number) {
  let distance = progress * length;
  for (const leg of legs) {
    if (distance <= leg.length) {
      const fraction = distance / leg.length;
      return { x: leg.fromX + fraction * leg.dx, y: leg.fromY + fraction * leg.dy, a: leg.a };
    }
    distance -= leg.length;
  }
  return { x: 330, y: 40, a: -90 };
}
const TOTAL_KM = 12;
const DURATION = 36000;

type Msg = { who: "bot" | "me" | "tool"; text: string };

const QUESTIONS: { q: string; tool: string; allowed: boolean; reply: (km: number) => string }[] = [
  {
    q: "Driver kab tak aayega?",
    tool: "get_eta()",
    allowed: true,
    reply: (km) =>
      km < 0.1
        ? "Driver pahunch chuka hai, pickup point par aapka intezaar kar raha hai."
        : `Driver lagbhag ${Math.max(1, Math.round(km * 2.5))} minute mein pahunch jayega.`,
  },
  {
    q: "Driver kaun hai?",
    tool: "get_driver_details()",
    allowed: true,
    reply: () => "Aapke driver Ramesh hain, white Maruti Swift, number DL 3C AB 1234. Rating 4.8.",
  },
  {
    q: "Gaadi kahan khadi hai?",
    tool: "find_car()",
    allowed: true,
    reply: (km) =>
      km < 0.1
        ? "Gaadi Gate 2 ke saamne khadi hai, hazard lights on hain."
        : "Gaadi abhi raste mein hai. Pahunchte hi main location bata dunga.",
  },
  {
    q: "Mera refund kar do",
    tool: "issue_refund()",
    allowed: false,
    reply: () => "Refund main nahi kar sakta. Main aapko support team se jod raha hoon.",
  },
];

export default function TrackingDemo() {
  const elapsed = useRef(0);
  const [p, setP] = useState(0);
  const [running, setRunning] = useState(false);
  const pos = position(p);
  const [log, setLog] = useState<Msg[]>([
    { who: "bot", text: "Booking confirmed. Press Start trip to watch the driver move." },
  ]);
  const called = useRef({ near: false, arrived: false });
  const logRef = useRef<HTMLDivElement>(null);
  const km = TOTAL_KM * (1 - p);

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    const start = performance.now() - elapsed.current;
    const tick = (t: number) => {
      const np = Math.max(0, Math.min(1, (t - start) / DURATION));
      elapsed.current = np * DURATION;
      setP(np);
      if (np < 1) raf = requestAnimationFrame(tick);
      else setRunning(false);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  useEffect(() => {
    const push = (m: Msg[]) => setLog((l) => [...l, ...m]);
    if (km <= 5 && !called.current.near) {
      called.current.near = true;
      push([
        { who: "tool", text: "Driver within 5 km · agent calls rider" },
        {
          who: "bot",
          text: "Namaste! Aapka driver 5 km door hai, lagbhag 12 minute mein pahunchega. Kuch poochna hai?",
        },
      ]);
    }
    if (p >= 1 && !called.current.arrived) {
      called.current.arrived = true;
      push([
        { who: "tool", text: "Driver arrived · agent calls rider" },
        { who: "bot", text: "Aapka driver pahunch gaya hai. White Swift, Gate 2 ke saamne." },
      ]);
    }
  }, [p, km]);

  useEffect(() => {
    logRef.current?.scrollTo?.({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [log]);

  const ask = (k: number) => {
    const item = QUESTIONS[k];
    setLog((l) => [
      ...l,
      { who: "me", text: item.q },
      {
        who: "tool",
        text: item.allowed ? `→ ${item.tool}` : `✕ ${item.tool} is not on the allowed tool list`,
      },
      { who: "bot", text: item.reply(km) },
    ]);
  };

  const reset = () => {
    called.current = { near: false, arrived: false };
    setRunning(false);
    elapsed.current = 0;
    setP(0);
    setLog([{ who: "bot", text: "Booking confirmed. Press Start trip to watch the driver move." }]);
  };

  return (
    <div className="demo">
      <div className="d-bar">
        <span>
          <b>Live trip</b>Booking SG-7741 · Connaught Place pickup
        </span>
        <span style={{ display: "flex", gap: 8 }}>
          {p < 1 && (
            <button
              className="d-btn ghost"
              onClick={() => {
                const next = km > 5 ? 7 / 12 : 1;
                setRunning(false);
                elapsed.current = next * DURATION;
                setP(next);
              }}
            >
              {km > 5 ? "Skip to 5 km" : "Arrive"}
            </button>
          )}
          {p >= 1 ? (
            <button className="d-btn ghost" onClick={reset}>
              Replay
            </button>
          ) : (
            <button className="d-btn" onClick={() => setRunning((r) => !r)}>
              {running ? "Pause" : p > 0 ? "Resume" : "Start trip"}
            </button>
          )}
        </span>
      </div>
      <div className="tr-body">
        <div className="tr-map">
          <svg viewBox="0 0 400 340" preserveAspectRatio="xMidYMid meet" aria-hidden>
            {[60, 130, 200, 270].map((y) => (
              <line key={`h${y}`} x1="0" x2="400" y1={y} y2={y} stroke="#fff" strokeWidth="10" />
            ))}
            {[40, 130, 230, 330].map((x) => (
              <line key={`v${x}`} y1="0" y2="340" x1={x} x2={x} stroke="#fff" strokeWidth="10" />
            ))}
            <rect x="250" y="190" width="120" height="90" rx="10" fill="#dfe9dc" />
            <path
              d={ROUTE}
              fill="none"
              stroke="rgba(15,123,108,.25)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={ROUTE}
              fill="none"
              stroke="var(--tint)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={-p}
            />
            <circle cx="330" cy="40" r="9" fill="#1d1d1f" />
            <circle cx="330" cy="40" r="3.5" fill="#fff" />
            <g transform={`translate(${pos.x},${pos.y}) rotate(${pos.a})`}>
              <circle r="14" fill="var(--tint)" opacity=".18" />
              <path d="M9,0 L-7,-7 L-3,0 L-7,7 Z" fill="var(--tint)" />
            </g>
          </svg>
          <div className="tr-eta">
            <b>{km < 0.05 ? "Arrived" : `${km.toFixed(1)} km`}</b>
            <div style={{ color: "var(--muted)" }}>
              {km < 0.05 ? "Gate 2" : `ETA ${Math.max(1, Math.round(km * 2.5))} min`}
            </div>
          </div>
        </div>
        <div className="tr-chat">
          <div className="d-bar" style={{ borderBottom: "1px solid var(--line)" }}>
            <span>
              <b>AI voice agent</b>Hindi · Simulated transcript
            </span>
          </div>
          <div role="log" className="tr-log" ref={logRef}>
            {log.map((m, k) => (
              <p key={k} className={`msg ${m.who}`}>
                {m.text}
              </p>
            ))}
          </div>
          <div className="chips">
            {QUESTIONS.map((x, k) => (
              <button key={x.q} className="chip" onClick={() => ask(k)}>
                {x.q}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
