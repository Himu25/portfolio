"use client";

import { useEffect, useRef, useState } from "react";
import Strings from "@/constants/strings";

const links = [
  { href: "#journey", label: "Journey" },
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#approach", label: "Approach" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("");
  const [paused, setPaused] = useState(false);
  const progress = useRef<HTMLDivElement>(null);
  const onLight = ["#journey", "#work", "#projects"].includes(active);

  useEffect(() => {
    try {
      setPaused(localStorage.getItem("portfolio-motion") === "off");
    } catch {
      /* Storage may be disabled in a private window. */
    }
    return () => document.documentElement.removeAttribute("data-still");
  }, []);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-still", paused);
  }, [paused]);

  function toggleMotion() {
    setPaused(!paused);
    try {
      localStorage.setItem("portfolio-motion", paused ? "on" : "off");
    } catch {
      /* The switch still applies for this visit. */
    }
  }

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main > section"));
    let frame = 0;
    function update() {
      frame = 0;
      const scrollRange = document.documentElement.scrollHeight - innerHeight;
      const fraction = scrollRange > 0 ? Math.min(1, Math.max(0, scrollY / scrollRange)) : 0;
      const section = sections.filter((item) => item.getBoundingClientRect().top <= 60).pop();
      setActive(fraction >= 0.999 ? "#contact" : "#" + section?.id);
      if (progress.current) progress.current.style.transform = `scaleX(${fraction})`;
    }
    function check() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", close);
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", close);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  return (
    <header className={`nav${onLight ? " on-light" : ""}`}>
      <div className="nav-in">
        <a href="#top" className="nav-name" onClick={() => setMenu(false)}>
          {Strings.fullName}
        </a>
        <nav id="section-nav" className={menu ? "nav-links expanded" : "nav-links"} aria-label="Sections">
          {links.map((l) => (
            <a
              key={l.href}
              aria-current={active === l.href ? "location" : undefined}
              href={l.href}
              onClick={() => setMenu(false)}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a href={Strings.resumePath} download="Himanshu_Singh_Resume.pdf" className="nav-cta">
          Resume
        </a>
        <button
          type="button"
          className="motion-toggle"
          aria-label={paused ? "Resume animations" : "Pause animations"}
          title={paused ? "Resume animations" : "Pause animations"}
          onClick={toggleMotion}
        >
          <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M6 3.5 16 10 6 16.5Z" : "M5.5 4h3v12h-3zm6 0h3v12h-3z"} />
          </svg>
        </button>
        <button
          className="mobile-menu"
          aria-controls="section-nav"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? "Close" : "Menu"}
        </button>
      </div>
      <div aria-hidden="true" className="page-progress" ref={progress} />
    </header>
  );
}

export function RevealObserver() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((e) => {
      e.classList.add("pending");
      io.observe(e);
    });
    const hero = document.getElementById("hero");
    const visibility = new IntersectionObserver(([entry]) => {
      entry.target.classList.toggle("out-of-view", !entry.isIntersecting);
    });
    if (hero) visibility.observe(hero);
    return () => {
      io.disconnect();
      visibility.disconnect();
    };
  }, []);
  return null;
}
