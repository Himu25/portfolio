"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/portfolio/Icons";
import Strings from "@/constants/strings";
import AskAboutMeWidget, { ChatLauncher } from "@/components/common/AskAboutMeWidget";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Connect" },
];

export function Nav() {
  const [phone, setPhone] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("");
  const [paused, setPaused] = useState(false);
  const keyboardMenu = useRef(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const progress = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const screen = window.matchMedia(
      "(max-width: 740px), (pointer: coarse) and (max-width: 960px) and (max-height: 540px)"
    );
    function update() {
      setPhone(screen.matches);
      if (!screen.matches) setMenu(false);
    }
    update();
    screen.addEventListener("change", update);
    return () => screen.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!menu) return;
    if (keyboardMenu.current) {
      document.querySelector<HTMLAnchorElement>("#section-nav a")?.focus();
    }
    function dismiss(event: Event) {
      if (event.target instanceof Element && !event.target.closest(".nav")) setMenu(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenu(false);
      toggle.current?.focus();
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [menu]);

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
      const section = sections.filter((item) => item.getBoundingClientRect().top <= 88).pop();
      setActive(fraction >= 0.999 ? "#contact" : "#" + section?.id);
      if (progress.current) progress.current.style.transform = `scaleX(${fraction})`;
    }
    function check() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  function openChat() {
    setMenu(false);
    dialog.current?.showModal();
    if (window.matchMedia("(pointer:fine)").matches) dialog.current?.querySelector("input")?.focus();
  }
  return (
    <>
      <header className="nav">
        <div className="nav-in">
          <a
            href="#top"
            className="nav-name"
            aria-label={Strings.fullName + " home"}
            onClick={() => setMenu(false)}
          >
            <span className="monogram" aria-hidden="true">
              hs
            </span>
            <span className="nav-full-name">{Strings.fullName}</span>
            <span className="nav-role">Full-Stack Engineer</span>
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
          <a
            className="nav-resume"
            href={Strings.resume}
            target="_blank"
            rel="noreferrer"
            aria-label="View Resume (PDF)"
            onClick={() => setMenu(false)}
          >
            Resume <Icon name="upRight" size={14} />
          </a>
          {!phone && <ChatLauncher floating={false} onOpen={openChat} />}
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
            ref={toggle}
            className="mobile-menu"
            aria-label={menu ? "Close menu" : "Menu"}
            aria-controls="section-nav"
            aria-expanded={menu}
            onClick={(event) => {
              keyboardMenu.current = event.detail === 0;
              setMenu(!menu);
            }}
          >
            <Icon name={menu ? "close" : "menu"} size={22} />
          </button>
        </div>
        <div aria-hidden="true" className="page-progress" ref={progress} />
      </header>
      {phone && <ChatLauncher floating onOpen={openChat} />}
      <AskAboutMeWidget dialog={dialog} />
    </>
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
