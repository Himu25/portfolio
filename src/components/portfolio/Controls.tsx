"use client";

import { useEffect, useState } from "react";
import Strings from "@/constants/strings";
import { Brand, Icon } from "./Icons";

const links = ["About", "Projects", "Experience", "Skills"];

export function Header() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("about");
  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    function update() {
      let current = "about";
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= 125) current = section.id;
      });
      setActive(current);
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <header className="header">
      <div
        className="wrap bar"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setMenu(false);
        }}
      >
        <Brand />
        <nav aria-label="Main navigation" id="nav" className={menu ? "expanded" : ""}>
          {links.map((text) => (
            <a
              key={text}
              href={"#" + text.toLowerCase()}
              aria-current={active === text.toLowerCase() ? "location" : undefined}
            >
              {text}
            </a>
          ))}
        </nav>
        <a className="btn talk" href="#contact">
          Let’s talk <Icon name="upRight" size={17} />
        </a>
        <button
          className="menu"
          aria-label="Toggle navigation"
          aria-expanded={menu}
          aria-controls="nav"
          onClick={() => setMenu(!menu)}
        >
          <Icon name={menu ? "close" : "menu"} size={23} />
        </button>
      </div>
    </header>
  );
}

export function CopyEmail() {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(Strings.emailUsername);
      setStatus("Copied!");
    } catch {
      setStatus("Select the address to copy it");
    }
    setTimeout(() => setStatus(""), 2400);
  }
  return (
    <button className="copy" onClick={copy} aria-label="Copy email address" title="Copy email address">
      <Icon name={status === "Copied!" ? "check" : "copy"} size={16} />
      <span role="status">{status}</span>
    </button>
  );
}
