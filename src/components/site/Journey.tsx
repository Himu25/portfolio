"use client";

import { useState } from "react";

const stops = [
  {
    short: "IIIT Una",
    logo: "/images/companies/iiit-una.png",
    when: "2021 – 2025",
    kicker: "B.Tech, Computer Science",
    title: "Building a publishing platform for IIIT Una.",
    stat: { b: "B.Tech", s: "Computer Science and Engineering" },
    body: "Four years of CS fundamentals at the Indian Institute of Information Technology Una. Outside class I built AI Blog, a publishing platform for IIIT Una students with category browsing, a trending rail and NextAuth login.",
    lesson: "I learned to connect an editor, sign-in and a database in a single publishing flow.",
  },
  {
    short: "Nixon Bit",
    logo: "/images/companies/nixonbit.png",
    when: "Jul – Oct 2023",
    kicker: "Frontend Intern · Remote",
    title: "Mapping call records for investigators.",
    stat: { b: "CDR / IPDR", s: "large multi-format files parsed into structured data" },
    body: "I built the frontend architecture for a call-detail-record analysis platform for law enforcement. I added protected routes, built case workflows and parsed CSV files into Redux datasets for mapping.",
    lesson: "A precise error next to a form field saves users from repeating a long workflow.",
  },
  {
    short: "MobiGuest",
    logo: "/images/companies/mobiguest-icon.png",
    logoClass: "guest-logo",
    when: "Nov 2023 – Dec 2024",
    kicker: "Software Development Intern · Remote",
    title: "Hotel check-in without the front-desk queue.",
    stat: { b: "60%", s: "less manual front-desk work" },
    body: "I built a 5-step guest check-in flow in React and Redux, integrated 30+ REST APIs into the Next.js hotel portal, and shipped an OpenAI-powered drag-and-resize QR page builder for branded menus.",
    lesson:
      "If a guest changes rooms while a request is in flight, the earlier response should never overwrite their new choice.",
  },
  {
    short: "MAQ Software",
    logo: "/images/companies/maq-software.png",
    when: "Jun 2025 – May 2026",
    kicker: "Software Engineer I · Noida",
    title: "A monitoring dashboard sized for 17M+ events a day.",
    stat: { b: "58%", s: "less initial JavaScript (205 kB → 87 kB)" },
    body: "I split the dashboard by route, used Recharts to show weekly telemetry and built a shared React hook that refreshes eight pages every 30 seconds. I also combined concurrent requests to refresh the login token.",
    lesson: "Loading only the code needed for the first route saved 118 kB before the user even clicked.",
  },
  {
    short: "ShipGoods",
    logo: "/images/companies/shipgoods.svg",
    logoClass: "shipment-logo",
    when: "Now",
    kicker: "Personal project",
    title: "Logistics with a voice agent that speaks Hindi.",
    stat: { b: "6", s: "guarded tools behind the LLM voice agent" },
    body: "I built booking screens in Next.js, streamed driver locations over Socket.IO to Leaflet maps and connected a Hindi voice assistant to trip data.",
    lesson:
      "The assistant can look up an arrival time. If a rider asks for a refund, the app keeps that decision with support.",
  },
];

const kit = [
  {
    title: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "Recharts",
      "Leaflet",
      "Vite",
      "Code splitting",
      "Web performance",
      "Jest",
      "React Testing Library",
    ],
  },
  {
    title: "Backend and AI",
    items: [
      "Node.js",
      "REST APIs",
      "Socket.IO",
      "MongoDB",
      "Redis",
      "Kafka",
      "SQL",
      "LLM function calling",
      "OpenAI API",
      "Groq",
    ],
  },
  {
    title: "Tools and infrastructure",
    items: ["Git", "GitHub", "Docker", "Kubernetes", "Azure", "Firebase", "Linux", "Java"],
  },
];

export default function Journey() {
  const [i, setI] = useState(3);
  const s = stops[i];
  return (
    <section className="sec s-soft" id="journey">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2>How I got here.</h2>
          <p>Select a stop to explore what I built and what I learned.</p>
        </div>
        <div
          className="track reveal"
          role="tablist"
          aria-label="Career timeline"
          style={{ "--stop": i } as React.CSSProperties}
          onKeyDown={(e) => {
            const next = (
              {
                ArrowRight: (i + 1) % stops.length,
                ArrowLeft: (i + stops.length - 1) % stops.length,
                Home: 0,
                End: stops.length - 1,
              } as Record<string, number>
            )[e.key];
            if (typeof next !== "number") return;
            e.preventDefault();
            setI(next);
            e.currentTarget.querySelectorAll("button")[next].focus();
          }}
        >
          {stops.map((st, k) => (
            <button
              key={st.short}
              role="tab"
              id={`stop-${k}`}
              tabIndex={k === i ? 0 : -1}
              aria-controls="journey-panel"
              aria-selected={k === i}
              onClick={() => setI(k)}
            >
              <picture className="stop-mark">
                <img className={st.logoClass} src={st.logo} width={56} height={56} alt="" />
              </picture>
              <b>{st.short}</b>
              <span className="stop-date">{st.when}</span>
            </button>
          ))}
          <span className="travel-ring" aria-hidden="true" />
        </div>
        <div
          className="panel reveal"
          role="tabpanel"
          id="journey-panel"
          aria-labelledby={`stop-${i}`}
          aria-live="polite"
        >
          <div className="panel-l" key={s.short}>
            <div>
              <p className="kicker">
                {s.kicker} · {s.when}
              </p>
              <h3>{s.title}</h3>
            </div>
            <div className="stat">
              <b>{s.stat.b}</b>
              <span>{s.stat.s}</span>
            </div>
          </div>
          <div className="panel-r">
            <p key={s.short}>{s.body}</p>
            <div className="lesson" key={s.lesson}>
              <b>What I took away</b>
              {s.lesson}
            </div>
            <div className="step-arrows">
              <button disabled={i === 0} onClick={() => setI(i - 1)} aria-label="Previous stop">
                ←
              </button>
              <button disabled={i === stops.length - 1} onClick={() => setI(i + 1)} aria-label="Next stop">
                →
              </button>
            </div>
          </div>
        </div>
        <div className="kit reveal">
          {kit.map((k) => (
            <div key={k.title}>
              <h3>{k.title}</h3>
              <ul>
                {k.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
