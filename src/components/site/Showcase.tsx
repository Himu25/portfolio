"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

// Both showcases count only time spent on screen. Selecting a story stops the timer.
export function useShowcase(count: number, initial = 0) {
  const [selected, setSelected] = useState(initial);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const showcase = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = showcase.current;
    if (!node) return;
    let inView = !("IntersectionObserver" in window);
    const update = () => setVisible(inView && !document.hidden);
    const observer = inView
      ? null
      : new IntersectionObserver(
          ([entry]) => {
            inView = entry.intersectionRatio >= 0.35;
            update();
          },
          { threshold: 0.35 }
        );
    observer?.observe(node);
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  function advance() {
    if (!paused && visible) setSelected((current) => (current + 1) % count);
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>, select: (i: number) => void) {
    const keys: Record<string, number> = {
      ArrowDown: (selected + 1) % count,
      ArrowUp: (selected + count - 1) % count,
      Home: 0,
      End: count - 1,
    };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    const next = keys[event.key];
    select(next);
    event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus();
  }

  return { selected, setSelected, paused, setPaused, visible, showcase, advance, navigate };
}

export function Playback({
  label,
  selected,
  count,
  paused,
  toggle,
}: {
  label: string;
  selected: number;
  count: number;
  paused: boolean;
  toggle: () => void;
}) {
  return (
    <div className="work-controls">
      <span className="work-count" aria-label={`${label} ${selected + 1} of ${count}`}>
        <b>{selected + 1}</b> / {count}
      </span>
      <button
        className="work-play"
        type="button"
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          toggle();
        }}
        aria-label={(paused ? "Play " : "Pause ") + label}
      >
        <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d={paused ? "M6 3.5 16 10 6 16.5Z" : "M5.5 4h3v12h-3zm6 0h3v12h-3z"} />
        </svg>
      </button>
    </div>
  );
}
