"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/portfolio/Icons";
import SectionTitle from "./SectionTitle";
import JourneyScene from "./JourneyScene";
import { cities, useWeather } from "./weather";
import { stops } from "@/data/journey";
import "./journey.css";

export default function Journey() {
  const [index, setIndex] = useState(() => stops.findIndex((s) => s.id === "maq"));
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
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
      <SectionTitle
        index="03"
        label="Journey"
        mobileAction={
          <label className="journey-picker">
            All stops
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
              <path
                d="M4 6l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <select
              aria-label="Select journey stop"
              value={index}
              onChange={(e) => setIndex(Number(e.target.value))}
            >
              {stops.map((item, i) => (
                <option value={i} key={item.id}>
                  {item.name} · {item.when}
                </option>
              ))}
            </select>
          </label>
        }
      >
        My engineering <span>journey.</span>
      </SectionTitle>
      <p className="journey-summary reveal">
        I spent a year building monitoring tools at MAQ Software after 18 months of internships at Nixon Bit
        and MobiGuest.
      </p>
      <div className="journey-index reveal" role="group" aria-label="Jump to a role or education">
        {stops.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={index === i}
            aria-controls="journey-detail"
            onClick={() => setIndex(i)}
          >
            <span>{item.name}</span>
            <small>{item.when}</small>
          </button>
        ))}
      </div>
      <div
        className="journey-card reveal"
        id="journey-detail"
        ref={card}
        role="region"
        aria-roledescription="carousel"
        aria-label="Education and work"
        data-visible={visible}
        data-paused={paused}
        onTouchStart={({ touches, target }) => {
          const touch = touches[0];
          swipe.current =
            touches.length === 1 && !(target instanceof Element && target.closest("a,button"))
              ? { x: touch.clientX, y: touch.clientY }
              : null;
        }}
        onTouchCancel={() => {
          swipe.current = null;
        }}
        onTouchEnd={({ changedTouches }) => {
          const start = swipe.current;
          swipe.current = null;
          if (!start || !changedTouches.length) return;
          const dx = changedTouches[0].clientX - start.x;
          const dy = changedTouches[0].clientY - start.y;
          if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 2) move(dx < 0 ? 1 : -1);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            if (event.target instanceof HTMLAnchorElement)
              event.currentTarget.querySelector<HTMLButtonElement>('[aria-label="Next stop"]')?.focus();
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
