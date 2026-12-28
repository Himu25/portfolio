"use client";

import { useState } from "react";
import { Icon } from "@/components/portfolio/Icons";
import SectionTitle from "./SectionTitle";

import JourneyScene from "./JourneyScene";
import { cities, useWeather } from "./weather";
import "./journey.css";

const stops = [
  {
    short: "IIIT Una",
    logo: "/images/companies/iiit-una.png",
    city: "una",
    when: "2021 – 2025",
    title: "From coursework to code",
    body: "At IIIT Una in the foothills of Himachal Pradesh, I studied data structures and algorithms, object-oriented programming and databases. I put those ideas to work in a campus blog, a live auction and a ticket marketplace.",
    tools: ["DSA", "OOP", "DBMS"],
    links: [
      ["IIITU Blog", "#ai-blog"],
      ["BidKaro", "#bidkaro"],
      ["Tiknow", "#ticketing-app"],
    ],
  },
  {
    short: "Nixon Bit",
    logo: "/images/companies/nixonbit.png",
    city: "delhi",
    when: "Jul – Oct 2023",
    title: "Call records, in context",
    body: "At Nixon Bit, I worked on a call detail record (CDR) analysis platform for Delhi Police. I built views that let investigators open a case, filter records and explore the same data in tables, charts and maps.",
    tools: ["React.js", "Redux Toolkit", "Google Maps", "Chart.js", "Papa Parse"],
    links: [],
  },
  {
    short: "MobiGuest",
    logo: "/images/companies/mobiguest.png",
    city: "bengaluru",
    when: "Nov 2023 – Dec 2024",
    title: "Hotel operations, from room to kitchen",
    body: "MobiGuest helps hotels manage guest requests, room service and housekeeping. I built a QR menu editor and digital check-in, and moved hotel operations logic from Firebase Functions to Node.js REST APIs.",
    tools: [
      "React.js",
      "Next.js",
      "Node.js",
      "Cloud Functions for Firebase",
      "Firebase Database",
      "Google Cloud",
    ],
    links: [["Explore MobiGuest", "https://www.mobiguest.com/"]],
  },
  {
    short: "MAQ Software",
    logo: "/images/companies/maq-software.png",
    city: "noida",
    when: "Jun 2025 – May 2026",
    title: "One platform, separate tenants",
    body: "I worked on a multi-tenant monitoring platform at MAQ Software. I built live dashboards and REST APIs, worked on authentication and tenant isolation, and helped deploy the services on Azure.",
    tools: ["React.js", "Node.js", "Express.js", "Redis", "REST APIs", "Azure"],
    links: [],
  },
  {
    short: "Freelancing",
    logo: "/images/companies/freelance.svg",
    city: "noida",
    when: "Now",
    title: "Working independently",
    body: "I’m freelancing from Noida, building web apps from the first screen to the backend. I’m especially interested in live maps, real-time updates and voice interfaces.",
    tools: ["Next.js", "Node.js", "Socket.IO", "Voice AI"],
    links: [["Get in touch", "#contact"]],
  },
] as const;

export default function Journey() {
  const [i, setI] = useState(0);
  const weather = useWeather();
  const s = stops[i];
  return (
    <section className="wrap section" id="journey">
      <SectionTitle index="03" label="Journey">
        Along <span>the way.</span>
      </SectionTitle>
      <p className="duration reveal">
        From the foothills of Himachal Pradesh to Noida. Choose a stop to explore the work and the local
        weather.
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
          <div className="story-copy">
            <small>{s.when}</small>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <ul className="story-tools" aria-label="Skills">
              {s.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {s.links.length > 0 && (
              <div className="story-links">
                {s.links.map(([label, href]) => (
                  <a
                    href={href}
                    key={href}
                    {...(href.startsWith("https") ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    {label}{" "}
                    <Icon
                      name={href.startsWith("https") ? "upRight" : href === "#contact" ? "down" : "up"}
                      size={13}
                    />
                  </a>
                ))}
              </div>
            )}
          </div>
          <JourneyScene scene={i} location={cities[s.city].label} weather={weather[s.city]} />
        </div>
      </div>
    </section>
  );
}
