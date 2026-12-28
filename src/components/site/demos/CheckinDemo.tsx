"use client";

import { useState } from "react";

type State = {
  guest: string;
  idDoc: string | null;
  room: string | null;
  prefs: string[];
  payment: string | null;
};

const STEPS = ["Guest", "ID upload", "Room", "Preferences", "Payment"];
const ROOMS = [
  { id: "deluxe", name: "Deluxe King", note: "City view · ₹6,400" },
  { id: "twin", name: "Superior Twin", note: "Garden view · ₹5,200" },
  { id: "suite", name: "Junior Suite", note: "Lounge access · ₹9,800" },
];
const PREFS = [
  "Early check-in",
  "High floor",
  "Extra pillows",
  "Airport pickup",
  "Late checkout",
  "Vegetarian breakfast",
];
const PAY = [
  { id: "upi", name: "UPI", note: "Pay now" },
  { id: "card", name: "Card", note: "Pre-authorise" },
  { id: "desk", name: "At desk", note: "Pay on arrival" },
];

const INITIAL: State = { guest: "Aarav Mehta", idDoc: null, room: null, prefs: [], payment: null };

export default function CheckinDemo() {
  const [step, setStep] = useState(0);
  const [s, setS] = useState<State>(INITIAL);
  const done = step === STEPS.length;

  const canNext = [s.guest.trim().length > 1, !!s.idDoc, !!s.room, true, !!s.payment][step] ?? false;
  const set = (patch: Partial<State>) => setS((p) => ({ ...p, ...patch }));

  return (
    <div className="demo">
      <div className="d-bar">
        <span>
          <b>Guest check-in</b>Hotel portal · Booking #MG-20418
        </span>
        <span className="mono">{done ? "complete" : `step ${step + 1} of 5`}</span>
      </div>
      <div className="ci-steps" aria-hidden>
        {STEPS.map((x, k) => (
          <i key={x} className={k < step || done ? "on" : k === step ? "on cur" : ""} />
        ))}
      </div>
      <div className="ci-body">
        <div className="ci-main">
          {done ? (
            <div className="ci-done">
              <b>Checked in. Key card is ready.</b>
              <p style={{ color: "var(--muted)", marginTop: 8 }}>
                Your sample booking is complete. No payment was taken.
              </p>
              <button
                className="d-btn ghost"
                style={{ marginTop: 20 }}
                onClick={() => {
                  setS(INITIAL);
                  setStep(0);
                }}
              >
                Replay
              </button>
            </div>
          ) : (
            <>
              <h4>
                {
                  [
                    "Who's checking in?",
                    "Select a sample ID",
                    "Pick your room",
                    "Anything we should know?",
                    "How would you like to pay?",
                  ][step]
                }
              </h4>
              {step === 0 && (
                <input
                  value={s.guest}
                  onChange={(e) => set({ guest: e.target.value })}
                  aria-label="Guest name"
                  maxLength={60}
                  style={{
                    height: 44,
                    padding: "0 14px",
                    borderRadius: 12,
                    border: "1px solid var(--line-2)",
                    fontSize: 15,
                  }}
                />
              )}
              {step === 1 && (
                <div className="ci-opts">
                  {["Aadhaar", "Passport", "Driving licence"].map((d) => (
                    <button
                      key={d}
                      className="ci-opt"
                      aria-pressed={s.idDoc === d}
                      onClick={() => set({ idDoc: d })}
                    >
                      <b>{d}</b>
                      <span>{s.idDoc === d ? "Selected ✓" : "Use sample"}</span>
                    </button>
                  ))}
                </div>
              )}
              {step === 2 && (
                <div className="ci-opts">
                  {ROOMS.map((r) => (
                    <button
                      key={r.id}
                      className="ci-opt"
                      aria-pressed={s.room === r.id}
                      onClick={() => set({ room: r.id })}
                    >
                      <b>{r.name}</b>
                      <span>{r.note}</span>
                    </button>
                  ))}
                </div>
              )}
              {step === 3 && (
                <div className="ci-opts">
                  {PREFS.map((p) => {
                    const on = s.prefs.includes(p);
                    return (
                      <button
                        key={p}
                        className="ci-opt"
                        aria-pressed={on}
                        onClick={() =>
                          set({ prefs: on ? s.prefs.filter((x) => x !== p) : [...s.prefs, p] })
                        }
                      >
                        <b style={{ fontSize: 14 }}>{p}</b>
                      </button>
                    );
                  })}
                </div>
              )}
              {step === 4 && (
                <div className="ci-opts">
                  {PAY.map((p) => (
                    <button
                      key={p.id}
                      className="ci-opt"
                      aria-pressed={s.payment === p.id}
                      onClick={() => set({ payment: p.id })}
                    >
                      <b>{p.name}</b>
                      <span>{p.note}</span>
                    </button>
                  ))}
                </div>
              )}
              <div className="ci-nav">
                <button className="d-btn ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>
                  Back
                </button>
                <button className="d-btn" disabled={!canNext} onClick={() => setStep(step + 1)}>
                  {step === 4 ? "Finish check-in" : "Continue"}
                </button>
              </div>
            </>
          )}
        </div>
        <div className="ci-state">
          <p className="d-label">Form state · checkIn</p>
          <pre className="mono">{JSON.stringify({ step: done ? "done" : STEPS[step], ...s }, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
}
