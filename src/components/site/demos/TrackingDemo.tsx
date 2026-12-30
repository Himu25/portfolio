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
const NEAR_PICKUP = 0.8;
// The second gate adds a short eastbound leg to the sample map.
const EXTRA_LEG = 22;
const GATE_OFFSET_KM = 0.4;
const eta = (km: number) => Math.max(1, Math.ceil(km * 2.5));
const DURATION = 36000;

type Msg = { who: "bot" | "me" | "tool"; text: string };

const greeting: Msg = {
  who: "bot",
  text: "Namaste! I’m Shubh from ShipGoods. How can I help with your pickup?",
};
const QUESTIONS = [
  {
    q: "Driver kab tak aayega?",
    tool: "trip_status",
    reply: (km: number) =>
      km === 0
        ? "Driver pickup point par aapka intezaar kar raha hai."
        : `Driver lagbhag ${eta(km)} minute mein pahunch jayega.`,
  },
  { q: "Who’s my driver?", tool: "trip_status", reply: () => "Ramesh is driving a white pickup truck." },
  {
    q: "Traffic kaisa hai?",
    tool: "trip_status",
    reply: (km: number) =>
      km === 0
        ? "Driver pahunch gaya hai."
        : km > 3
        ? "Aage thoda traffic hai. ETA mein delay shaamil hai."
        : "Ab raasta clear hai.",
  },
  {
    q: "What’s the fare?",
    tool: "booking_details",
    reply: () => "The fare is ₹480. Pay in the app after delivery.",
  },
];

export default function TrackingDemo() {
  const elapsed = useRef(0);
  const [p, setP] = useState(0);
  const [running, setRunning] = useState(false);

  const [log, setLog] = useState<Msg[]>([greeting]);
  const [change, setChange] = useState<"idle" | "verify" | "confirm" | "moved">("idle");
  const moved = change === "moved";
  const progress = moved ? (p * (length + EXTRA_LEG)) / length : p;
  const nearPickup = progress >= NEAR_PICKUP - Number.EPSILON;
  const pos = progress > 1 ? { x: 330 + (progress - 1) * length, y: 40, a: 0 } : position(progress);
  const gate = moved ? "Gate 3" : "Gate 2";
  const pending = change === "verify" || change === "confirm";
  const logRef = useRef<HTMLDivElement>(null);
  const km = (TOTAL_KM + (moved ? GATE_OFFSET_KM : 0)) * (1 - p);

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
    logRef.current?.scrollTo?.({ top: logRef.current.scrollHeight, behavior: "auto" });
  }, [log]);

  function exchange(question: string, tool: string, answer: string) {
    setLog((previous) => [
      ...previous,
      { who: "me", text: question },
      { who: "tool", text: tool },
      { who: "bot", text: answer },
    ]);
  }

  function requestMove() {
    if (p >= 1) {
      exchange(
        "Move my pickup",
        "trip_status",
        "The driver has already arrived. Please meet them at Gate 2."
      );
      return;
    }
    setRunning(false);
    setChange("verify");
    exchange("Move my pickup", "trip_status", "First, verify the booking using the sample support code.");
  }

  const reset = () => {
    setChange("idle");
    setRunning(false);
    elapsed.current = 0;
    setP(0);
    setLog([greeting]);
  };

  return (
    <div className="demo">
      <div className="d-bar">
        <strong>
          <Icon name="truck" /> Connaught Place · {gate}
        </strong>
        <span style={{ display: "flex", gap: 8 }}>
          {p < 1 && (
            <button
              className="d-btn ghost"
              disabled={pending}
              onClick={() => {
                const next = nearPickup ? 1 : NEAR_PICKUP;
                setRunning(false);
                elapsed.current = next * DURATION;
                setP(next);
              }}
            >
              {nearPickup ? "Arrive" : "Skip ahead"}
            </button>
          )}
          {p >= 1 ? (
            <button className="d-btn ghost" onClick={reset}>
              Replay
            </button>
          ) : (
            <button className="d-btn" disabled={pending} onClick={() => setRunning((r) => !r)}>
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
              d={moved ? ROUTE + " L352,40" : ROUTE}
              fill="none"
              stroke="rgba(15,123,108,.25)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={moved ? ROUTE + " L352,40" : ROUTE}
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
            <g transform={moved ? "translate(22 0)" : undefined}>
              <path fill="#152d28" d="M330 43q-15-14-15-24a15 15 0 0 1 30 0q0 10-15 24Z" />
              <circle cx="330" cy="19" r="6" fill="white" />
            </g>
            <g transform={`translate(${pos.x},${pos.y}) rotate(${pos.a})`}>
              <circle r="15" fill="var(--tint)" stroke="white" strokeWidth="3" />
              <path d="M9,0 L-7,-7 L-3,0 L-7,7 Z" fill="white" />
            </g>
          </svg>
          <div className="tr-eta">
            <b>{p === 1 ? "Arrived" : `${km.toFixed(1)} km`}</b>
            <div style={{ color: "var(--muted)" }}>{p === 1 ? gate : `ETA ${eta(km)} min`}</div>
          </div>
          <div className="tr-progress" style={{ transform: `scaleX(${p})` }} />
        </div>
        <div className="tr-chat">
          <div className="agent-title">
            <Icon name="audio" size={24} />
            <div>
              <b>Shubh · ShipGoods Support</b>
              <small>Hindi & English · Simulated call</small>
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
            {pending ? (
              <>
                {change === "verify" ? (
                  <button
                    className="chip"
                    onClick={() => {
                      setChange("confirm");
                      exchange(
                        "Verify sample code",
                        "verify_code → pickup_quote",
                        "Gate 3 is 400 m away. The fare stays ₹480. Confirm the change?"
                      );
                    }}
                  >
                    Verify sample code
                  </button>
                ) : (
                  <button
                    className="chip"
                    onClick={() => {
                      // Preserve the truck position as the route gains a final leg.
                      const rerouted = (p * length) / (length + EXTRA_LEG);
                      setP(rerouted);
                      elapsed.current = rerouted * DURATION;
                      setChange("moved");
                      exchange(
                        "Confirm Gate 3",
                        "pickup_confirm",
                        "Pickup changed to Gate 3. Your driver has the new location."
                      );
                    }}
                  >
                    Confirm Gate 3
                  </button>
                )}
                <button
                  className="chip"
                  onClick={() => {
                    setChange("idle");
                    exchange("Keep Gate 2", "booking_details", "Your pickup is still at Gate 2.");
                  }}
                >
                  Keep Gate 2
                </button>
              </>
            ) : (
              <>
                {QUESTIONS.map((x) => (
                  <button key={x.q} className="chip" onClick={() => exchange(x.q, x.tool, x.reply(km))}>
                    {x.q}
                  </button>
                ))}
                {!moved && (
                  <button className="chip" onClick={requestMove}>
                    Move my pickup
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
