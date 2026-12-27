"use client";

import { useEffect, useState } from "react";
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
  const [onLight, setOnLight] = useState(false);

  useEffect(() => {
    const check = () => {
      const el = document.elementFromPoint?.(window.innerWidth / 2, 60);
      const sec = el?.closest("section");
      setOnLight(!!sec && (sec.classList.contains("s-light") || sec.classList.contains("s-soft")));
    };
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", close);
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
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
            <a key={l.href} href={l.href} onClick={() => setMenu(false)}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href={Strings.resumePath} download="Himanshu_Singh_Resume.pdf" className="nav-cta">
          Resume
        </a>
        <button
          className="mobile-menu"
          aria-controls="section-nav"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? "Close" : "Menu"}
        </button>
      </div>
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
    return () => io.disconnect();
  }, []);
  return null;
}
