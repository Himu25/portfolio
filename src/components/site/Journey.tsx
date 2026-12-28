"use client";

import { useState } from "react";
import { Icon } from "@/components/portfolio/Icons";
import SectionTitle from "./SectionTitle";

const stops = [
  {
    short: "IIIT Una",
    logo: "/images/companies/iiit-una.png",
    when: "2021 – 2025",
    title: "A place for campus stories",
    body: "While studying computer science at IIIT Una, I built a blog where students could draft stories, publish them and find posts from around campus.",
    tools: "Next.js · Prisma · MongoDB · Gemini",
    project: "#ai-blog",
  },
  {
    short: "Nixon Bit",
    logo: "/images/companies/nixonbit.png",
    when: "Jul – Oct 2023",
    title: "From spreadsheets to maps",
    body: "At my first internship, I worked on a tool for exploring call records. My part was turning CSV files into data that investigators could browse and map.",
    tools: "React · Redux · Formik · Yup",
  },
  {
    short: "MobiGuest",
    logo: "/images/companies/mobiguest-icon.png",
    when: "Nov 2023 – Dec 2024",
    title: "Checking in from a phone",
    body: "During my internship at MobiGuest, I built a hotel check-in flow. Guests could go back to change a room without losing the preferences they’d already picked.",
    tools: "Next.js · React · Redux · REST APIs",
  },
  {
    short: "MAQ Software",
    logo: "/images/companies/maq-software.png",
    when: "Jun 2025 – May 2026",
    title: "Watching a system in motion",
    body: "In my first full-time role, I built monitoring dashboards. I liked the challenge of keeping charts current while someone was still reading them.",
    tools: "React · TypeScript · Recharts · Azure",
  },
  {
    short: "ShipGoods",
    logo: "/images/companies/shipgoods.svg",
    when: "Now",
    title: "A map you can talk to",
    body: "I’m now building ShipGoods as a personal project. A rider can ask “Driver kab tak aayega?” and the voice assistant uses the driver’s latest location to answer in Hindi.",
    tools: "Next.js · Socket.IO · Leaflet · Groq",
    project: "#shipgoods",
  },
];

export default function Journey() {
  const [i, setI] = useState(stops.length - 1);
  const s = stops[i];
  return (
    <section className="wrap section" id="journey">
      <SectionTitle index="03" label="Journey">
        Along <span>the way.</span>
      </SectionTitle>
      <p className="duration reveal">
        I spent 18 months interning at Nixon Bit and MobiGuest, then a year at MAQ Software.
      </p>
      <div
        className="track reveal"
        role="tablist"
        aria-label="Journey"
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
              <img src={st.logo} width={48} height={48} alt="" />
            </picture>
            <b>{st.short}</b>
          </button>
        ))}
        <span className="travel-ring" aria-hidden="true" />
      </div>
      <div
        className="panel reveal"
        role="tabpanel"
        tabIndex={0}
        id="journey-panel"
        aria-labelledby={`stop-${i}`}
      >
        <div key={s.short} className="story">
          <small>{s.when}</small>
          <h3>{s.title}</h3>
          <p>{s.body}</p>
          <div className="tools">{s.tools}</div>
          {s.project && (
            <a href={s.project}>
              View project <Icon name="up" size={14} />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
