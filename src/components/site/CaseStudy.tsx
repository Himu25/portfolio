"use client";

import { useRef, useState } from "react";

const studies: Record<string, string[]> = {
  "MAQ Software": [
    "The monitoring dashboard served several tenants. A single tenant could generate more than 1.2 million events per week. Loading all eight routes up front delayed the first screen, and slow requests could replace newer data.",
    "I split routes with React.lazy and Suspense. Recharts displayed time buckets from the server. A shared hook cancelled stale requests during 30-second background refreshes, while a shared token refresh prevented duplicate requests.",
    "The initial JavaScript bundle dropped from 205 kB to 87 kB gzipped. Weekly charts used at most 170 points. Each group of concurrent requests triggered one token refresh instead of four to six.",
  ],
  MobiGuest: [
    "Hotel check-in involved guest details, ID, a room choice, preferences and payment. A guest changing rooms needed to keep their earlier choices.",
    "I kept the five steps in one Redux store and connected the Next.js portal to more than 30 REST APIs. I added loading states, error handling and request cancellation so an old response could not overwrite a new choice.",
    "The new check-in flow reduced manual front-desk work by 60%. In the demo, select a room, move on to preferences, then go back to see how the selection persists.",
  ],
  ShipGoods: [
    "Riders waiting at a pickup point need a reliable ETA and a way to find their driver. An outlier GPS update could place the driver kilometres away from the route.",
    "I used Leaflet and Socket.IO for the map, Redis to share updates between servers, and Kafka to stream validated locations into MongoDB. The system filters GPS jumps over five kilometres. Groq uses six approved tools to answer trip questions in Hindi.",
    "The app calls the rider when the driver is five kilometres away and again on arrival. In this simulation, an ETA request reads the current trip state. A refund request demonstrates the boundary of the assistant’s permissions.",
  ],
};
const parts = ["Problem", "Approach", "Outcome"];

export default function CaseStudy({ company }: { company: string }) {
  const modal = useRef<HTMLDialogElement>(null);
  const [part, setPart] = useState(0);
  return (
    <>
      <button
        className="pill pill-dark"
        aria-haspopup="dialog"
        onClick={() => {
          setPart(0);
          modal.current?.showModal();
        }}
      >
        Case study ↗
      </button>
      <dialog
        ref={modal}
        aria-label={company + " case study"}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <div className="dialog-in">
          <button className="dismiss" aria-label="Close case study" onClick={() => modal.current?.close()}>
            ✕
          </button>
          <small>Engineering case study</small>
          <h2>{company}</h2>
          <div className="seg" role="group" aria-label="Case study section">
            {parts.map((label, index) => (
              <button key={label} aria-pressed={part === index} onClick={() => setPart(index)}>
                {label}
              </button>
            ))}
          </div>
          <p aria-live="polite">{studies[company][part]}</p>
        </div>
      </dialog>
    </>
  );
}
