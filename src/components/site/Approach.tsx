"use client";

import { useState } from "react";

const items = [
  {
    q: "What does the first screen need?",
    a: "I check the initial bundle and network requests. On the monitoring dashboard, a user opening the overview was also downloading code for pages they might never visit. I moved that code behind route boundaries.",
    where: "MAQ Software · Initial JavaScript dropped from 205 kB to 87 kB.",
  },
  {
    q: "How much data belongs in the browser?",
    a: "For a weekly chart, hourly totals make a pattern easier to see. I designed the charts around data grouped by time on the server. The slider in the dashboard demo shows what changes at each interval.",
    where: "MAQ Software · About 170 points represent 1.2 million weekly events.",
  },
  {
    q: "What happens when responses arrive out of order?",
    a: "A guest can switch rooms while the first room’s details are still loading. I cancel the earlier request with AbortController so its response cannot replace the latest selection.",
    where: "MobiGuest · Booking and guest-service screens in the hotel portal.",
  },
  {
    q: "How should simultaneous requests handle an expired session?",
    a: "I had pending requests wait for one shared token refresh. When it completed, those requests could continue with the same new access token.",
    where: "MAQ Software · One refresh request replaced four to six simultaneous calls.",
  },
  {
    q: "Which actions should the voice assistant be able to take?",
    a: "I restricted the agent to six tools for tasks like reading trip details and checking the driver’s ETA. The refund question in the demo shows how a request outside that list goes to support.",
    where: "ShipGoods · Hindi voice assistant with Groq function calling.",
  },
];

export default function Approach() {
  const [open, setOpen] = useState(0);
  return (
    <section className="sec s-dark" id="approach">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2>How I work.</h2>
          <p>Habits I bring to every codebase, from hotel portals to telemetry dashboards.</p>
        </div>
        <div className="acc reveal">
          {items.map((it, k) => (
            <div key={it.q} className={`acc-item${open === k ? " open" : ""}`}>
              <button
                className="acc-q"
                aria-expanded={open === k}
                onClick={() => setOpen(open === k ? -1 : k)}
              >
                <span>{it.q}</span>
                <i />
              </button>
              <div className="acc-a" aria-hidden={open !== k}>
                <div>
                  <p>{it.a}</p>
                  <p className="acc-where">{it.where}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
