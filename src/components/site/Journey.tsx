"use client";

import { useRef } from "react";
import { Icon } from "@/components/portfolio/Icons";
import SectionTitle from "./SectionTitle";
import { Playback, useShowcase } from "./Showcase";
import JourneyScene from "./JourneyScene";
import { cities, useWeather } from "./weather";
import { stops } from "@/data/journey";
import "./journey.css";

export default function Journey() {
  const { selected, setSelected, paused, setPaused, visible, showcase, advance, navigate } = useShowcase(
    stops.length,
    stops.findIndex((s) => s.id === "maq")
  );
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const weather = useWeather();
  const stop = stops[selected];

  function select(index: number) {
    setPaused(true);
    setSelected(index);
  }

  return (
    <section className="wrap section" id="journey" aria-label="Education and experience">
      <div className="work-heading">
        <SectionTitle index="03" label="Journey">
          My engineering <span>journey.</span>
        </SectionTitle>
        <Playback
          label="journey"
          selected={selected}
          count={stops.length}
          paused={paused}
          toggle={() => setPaused(!paused)}
        />
      </div>
      <div className="work-index reveal" ref={showcase} data-visible={visible} data-paused={paused}>
        <div
          className="journey-index"
          role="tablist"
          aria-label="Education and work"
          aria-orientation="vertical"
        >
          {stops.map((item, i) => (
            <button
              key={item.id}
              type="button"
              id={"stop-" + item.id}
              role="tab"
              tabIndex={selected === i ? 0 : -1}
              aria-selected={selected === i}
              aria-controls={"story-" + item.id}
              onClick={() => select(i)}
              onKeyDown={(event) => navigate(event, select)}
            >
              <span className="journey-dot" aria-hidden="true" />
              <span className="work-name">{item.name}</span>
              <span className="timeline-role">{item.role}</span>
              <small>{item.when}</small>
              {selected === i && (
                <span className="work-progress" aria-hidden="true" onAnimationEnd={advance} />
              )}
            </button>
          ))}
        </div>
        <div
          className="journey-card"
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
            if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 2)
              select((selected + (dx < 0 ? 1 : -1) + stops.length) % stops.length);
          }}
        >
          <JourneyScene
            key={selected}
            scene={selected}
            location={cities[stop.city].label}
            weather={weather[stop.city]}
          />
          <div className="journey-stories">
            {stops.map((s, i) => (
              <article
                className="story"
                key={s.id}
                role="tabpanel"
                id={"story-" + s.id}
                aria-labelledby={"stop-" + s.id}
                tabIndex={selected === i ? 0 : -1}
                aria-hidden={selected !== i}
              >
                <div className="story-heading">
                  <h3>{s.name}</h3>
                  <span>{s.role}</span>
                </div>
                <p>{s.body}</p>
                <ul className="work-stack" aria-label="Skills">
                  {s.tools.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                {s.links.length > 0 && (
                  <div className="work-links">
                    {s.links.map(([label, href]) => (
                      <a
                        href={href}
                        key={href}
                        {...(href.startsWith("https") ? { target: "_blank", rel: "noreferrer" } : {})}
                      >
                        {label}
                        <Icon
                          name={href.startsWith("https") ? "upRight" : href === "#contact" ? "down" : "up"}
                          size={14}
                        />
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
