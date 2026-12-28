"use client";

import { Icon } from "@/components/portfolio/Icons";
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
const PICKUP_ALERT = 0.8;
const eta = (km: number) => Math.max(1, Math.ceil(km * 2.5));
const DURATION = 36000;

type Msg = { who: "bot" | "me" | "tool"; text: string };

const QUESTIONS: { q: string; tool: string; allowed: boolean; reply: (km: number) => string }[] = [
  {
    q: "Driver kab tak aayega?",
    tool: "trip-info",
    allowed: true,
    reply: (km) =>
      km === 0
        ? "Driver pahunch chuka hai, pickup point par aapka intezaar kar raha hai."
        : `Driver lagbhag ${eta(km)} minute mein pahunch jayega.`,
  },
  {
    q: "Driver kaun hai?",
    tool: "trip-info",
    allowed: true,
    reply: () => "Aapke driver Ramesh hain, white Maruti Swift, number DL 3C AB 1234. Rating 4.8.",
  },
  {
    q: "Gaadi kahan khadi hai?",
    tool: "find-vehicle",
    allowed: true,
    reply: (km) =>
      km === 0
        ? "Gaadi Gate 2 ke saamne khadi hai, hazard lights on hain."
        : "Gaadi abhi raste mein hai. Pahunchte hi main location bata dunga.",
  },
  {
    q: "Traffic kaisa hai?",
    tool: "traffic-info",
    allowed: true,
    reply: (km) =>
      km === 0
        ? "Driver Gate 2 par hai."
        : km > 3
        ? "Aage thoda traffic hai. ETA mein delay shaamil hai."
        : "Ab raasta clear hai.",
  },
  {
    q: "Mera refund kar do",
    tool: "Refund",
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
    { who: "bot", text: "Namaste! Main Ritu hoon. Start the trip or ask me about your pickup." },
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
    if (p >= PICKUP_ALERT && p < 1 && !called.current.near) {
      called.current.near = true;
      push([
        { who: "tool", text: "Pickup call · ETA within 6 minutes" },
        {
          who: "bot",
          text: "Aapka driver kuch hi minute mein pahunchne wala hai. Aap Gate 2 par aa sakte hain?",
        },
      ]);
    }
    if (p >= 1 && !called.current.arrived) {
      called.current.arrived = true;
      push([
        { who: "tool", text: "Driver arrived · Gate 2" },
        { who: "bot", text: "Aapka driver pahunch gaya hai. White Swift, Gate 2 ke saamne." },
      ]);
    }
  }, [p]);

  useEffect(() => {
    logRef.current?.scrollTo?.({ top: logRef.current.scrollHeight, behavior: "auto" });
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
    setLog([{ who: "bot", text: "Namaste! Main Ritu hoon. Start the trip or ask me about your pickup." }]);
  };

  return (
    <div className="demo">
      <div className="d-bar">
        <strong>
          <Icon name="truck" /> Connaught Place · Gate 2
        </strong>
        <span style={{ display: "flex", gap: 8 }}>
          {p < 1 && (
            <button
              className="d-btn ghost"
              onClick={() => {
                const next = p < PICKUP_ALERT ? PICKUP_ALERT : 1;
                setRunning(false);
                elapsed.current = next * DURATION;
                setP(next);
              }}
            >
              {p < PICKUP_ALERT ? "Skip to call" : "Arrive"}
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
      <div className="demo-panes tr-body">
        <div className="tr-map demo-visual">
          <svg viewBox="0 0 400 340" preserveAspectRatio="xMidYMid meet" aria-hidden>
            <defs>
              <pattern
                id="street-grid"
                width="82"
                height="72"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(19)"
              >
                <rect width="82" height="72" fill="#e3ebe6" />
                <path d="M0 0H82V72H0ZM27 0V72M0 40H82M57 0V40" fill="none" stroke="#fff" strokeWidth="3" />
                <path d="M33 7h18v22H33Z" fill="#cddfd6" />
              </pattern>
            </defs>
            <rect x="-300" y="-180" width="1000" height="700" fill="url(#street-grid)" />
            <path
              d="M-150 32L110 75 230 150 330 230 500 250M-80 195 130 230 180 382M65 390 230 150 399-60"
              stroke="white"
              strokeWidth="9"
              fill="none"
            />
            <circle cx="330" cy="90" r="57" fill="#cfe4ce" stroke="white" strokeWidth="9" />
            <circle cx="330" cy="90" r="35" fill="none" stroke="white" strokeWidth="6" />
            {[60, 130, 200, 270].map((y) => (
              <line key={`h${y}`} x1="-300" x2="700" y1={y} y2={y} stroke="#fff" strokeWidth="10" />
            ))}
            {[40, 130, 230, 330].map((x) => (
              <line key={`v${x}`} y1="-200" y2="540" x1={x} x2={x} stroke="#fff" strokeWidth="10" />
            ))}
            <rect x="250" y="190" width="120" height="90" rx="8" fill="#c1dfc4" />
            <g fill="#638277" fontSize="11" textAnchor="middle">
              <text x="310" y="248">
                Central Park
              </text>
              <text x="176" y="189">
                Janpath
              </text>
              <text x="216" y="312" letterSpacing="2">
                NEW DELHI
              </text>
            </g>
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
            <circle cx="40" cy="300" r="6" fill="white" stroke="var(--tint)" strokeWidth="3" />
            <path fill="#152d28" d="M330 43q-15-14-15-24a15 15 0 0 1 30 0q0 10-15 24Z" />
            <circle cx="330" cy="19" r="6" fill="white" />
            <g transform={`translate(${pos.x},${pos.y}) rotate(${pos.a})`}>
              <circle r="15" fill="var(--tint)" stroke="white" strokeWidth="3" />
              <path d="M9,0 L-7,-7 L-3,0 L-7,7 Z" fill="white" />
            </g>
          </svg>
          <div className="tr-eta">
            <b>{p === 1 ? "Arrived" : `${km.toFixed(1)} km`}</b>
            <div style={{ color: "var(--muted)" }}>{p === 1 ? "Gate 2" : `ETA ${eta(km)} min`}</div>
          </div>
          <div className="tr-progress" style={{ transform: `scaleX(${p})` }} />
        </div>
        <div className="tr-chat">
          <div className="agent-title">
            <Icon name="audio" size={24} />
            <div>
              <b>Ritu · Pickup assistant</b>
              <small>Hindi · Simulated transcript</small>
            </div>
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
