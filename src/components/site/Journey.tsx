"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/portfolio/Icons";
import SectionTitle from "./SectionTitle";
import JourneyScene from "./JourneyScene";
import { cities, useWeather } from "./weather";
import "./journey.css";

const stops = [
  {
    name: "IIIT Una",
    role: "B.Tech · Computer Science",
    city: "una",
    when: "2021 – 2025",
    body: "I built a foundation in computer science through data structures and algorithms, computer networks, databases and object-oriented programming. I put those fundamentals to work in four projects.",
    tools: ["DSA", "Computer networks", "DBMS", "OOP"],
    links: [
      ["IIIT Una Blog", "#ai-blog"],
      ["BidKaro", "#bidkaro"],
      ["Tiknow", "#ticketing-app"],
      ["Himachal Ultrasound Portal", "#ultrasound"],
    ],
  },
  {
    name: "Nixon Bit",
    role: "Frontend intern",
    city: "delhi",
    when: "Jul – Oct 2023",
    body: "I built the interface for a call detail record analysis platform for Delhi Police. Investigators could open a case, filter calls and switch between tables, charts and maps without losing their place.",
    tools: ["React.js", "Redux Toolkit", "Google Maps", "Chart.js", "Papa Parse"],
    links: [],
  },
  {
    name: "MobiGuest",
    role: "Software development intern",
    city: "bengaluru",
    when: "Nov 2023 – Dec 2024",
    body: "I built digital check-in and a QR menu editor for a hotel operations platform covering room service and housekeeping. I also moved hotel workflows from Firebase Functions to Node.js APIs.",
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
    name: "MAQ Software",
    role: "Software engineer I",
    city: "noida",
    when: "Jun 2025 – May 2026",
    body: "I built live dashboards and REST APIs for a multi-tenant monitoring platform. I worked on authentication and tenant isolation so each team could see only its own data, and helped deploy the services on Azure.",
    tools: ["React.js", "Node.js", "Express.js", "Redis", "REST APIs", "Azure"],
    links: [],
  },
  {
    name: "Freelancing",
    role: "Full-stack engineer",
    city: "noida",
    when: "Now",
    body: "I’m working independently from Noida, building web apps from the first screen to the backend. My current interests are live maps, real-time updates and voice interfaces.",
    tools: ["Next.js", "Node.js", "Socket.IO", "Voice AI"],
    links: [["Get in touch", "#contact"]],
  },
] as const;

export default function Journey() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const weather = useWeather();
  const stop = stops[index];
  const next = (index + 1) % stops.length;

  useEffect(() => {
    let inView = !("IntersectionObserver" in window);
    const update = () => setVisible(inView && !document.hidden);
    const observer = inView
      ? null
      : new IntersectionObserver(
          ([entry]) => {
            inView = entry.intersectionRatio >= 0.4;
            update();
          },
          { threshold: 0.4 }
        );
    if (card.current) observer?.observe(card.current);
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  function move(direction: number) {
    setIndex((current) => (current + direction + stops.length) % stops.length);
  }

  return (
    <section className="wrap section" id="journey">
      <SectionTitle index="03" label="Journey">
        Along <span>the way.</span>
      </SectionTitle>
      <div
        className="journey-card reveal"
        ref={card}
        role="region"
        aria-roledescription="carousel"
        aria-label="Education and work"
        data-visible={visible}
        data-paused={paused}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            move(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <JourneyScene
          key={index}
          scene={index}
          location={cities[stop.city].label}
          weather={weather[stop.city]}
        />
        {/* Stack the stories in one cell to reserve the tallest slide's height at every width. */}
        <div className="journey-stories" aria-live={paused ? "polite" : "off"}>
          {stops.map((s, i) => (
            <article key={s.name} className="story" aria-hidden={index !== i} aria-label={s.name}>
              <div className="journey-date">
                {s.when} <span>{s.role}</span>
              </div>
              <h3>{s.name}</h3>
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
                      {label}
                      <Icon
                        name={href.startsWith("https") ? "upRight" : href === "#contact" ? "down" : "up"}
                        size={13}
                      />
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
        <div className="journey-controls">
          <span className="journey-count" aria-label={`Stop ${index + 1} of ${stops.length}`}>
            <b>0{index + 1}</b> / 0{stops.length}
          </span>
          <div className="journey-progress" aria-hidden="true">
            {stops.map((s, i) => (
              <span key={s.name} className={i < index ? "passed" : ""}>
                {i === index && <i onAnimationEnd={() => move(1)} />}
              </span>
            ))}
          </div>
          <span className="journey-next">
            Up next <b>{stops[next].name}</b>
          </span>
          <button type="button" aria-label="Previous stop" onClick={() => move(-1)}>
            <Icon name="right" size={17} />
          </button>
          <button
            type="button"
            className="journey-play"
            aria-label={paused ? "Resume journey" : "Pause journey"}
            onClick={() => setPaused(!paused)}
          >
            <svg viewBox="0 0 20 20" width="17" height="17" fill="currentColor" aria-hidden="true">
              <path d={paused ? "M6 3.5 16 10 6 16.5Z" : "M5.5 4h3v12h-3zm6 0h3v12h-3z"} />
            </svg>
          </button>
          <button type="button" aria-label="Next stop" onClick={() => move(1)}>
            <Icon name="right" size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
