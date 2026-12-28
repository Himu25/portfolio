"use client";

import { useState } from "react";
import { Icon } from "@/components/portfolio/Icons";
import Strings from "@/constants/strings";
import SectionTitle from "./SectionTitle";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(Strings.emailUsername);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = Strings.emailLink;
    }
  };
  return (
    <section className="wrap section" id="contact">
      <SectionTitle index="04" label="Connect">
        Let’s <span>talk.</span>
      </SectionTitle>
      <div className="connect reveal">
        <div>
          <p>Have a project in mind or a question about my work?</p>
          <div className="email">
            <a href={Strings.emailLink}>{Strings.emailUsername}</a>
            <button onClick={copy} aria-label="Copy email address">
              <Icon name={copied ? "check" : "copy"} size={17} />
              <span role="status">{copied ? "Copied" : ""}</span>
            </button>
          </div>
        </div>
        <div className="actions">
          <a href={Strings.githubLink} className="button" target="_blank" rel="noreferrer">
            GitHub <Icon name="upRight" size={14} />
          </a>
          <a href={Strings.linkedInLink} className="button" target="_blank" rel="noreferrer">
            LinkedIn <Icon name="upRight" size={14} />
          </a>
        </div>
      </div>
      <footer>
        © {new Date().getFullYear()} {Strings.fullName}
        <a href="#top">
          Back to top <Icon name="up" size={14} />
        </a>
      </footer>
    </section>
  );
}
