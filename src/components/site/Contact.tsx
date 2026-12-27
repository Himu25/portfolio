"use client";

import { useState } from "react";
import Strings from "@/constants/strings";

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
    <section className="contact s-dark" id="contact">
      <h2 className="reveal">
        Have a role in mind?
        <br />
        Let’s talk.
      </h2>
      <button className="email reveal" onClick={copy}>
        <span>{Strings.emailUsername}</span>
        <em>{copied ? "Copied" : "Copy"}</em>
      </button>
      <div className="contact-links reveal">
        <a href={Strings.linkedInLink} target="_blank" rel="noopener">
          LinkedIn
        </a>
        <a href={Strings.githubLink} target="_blank" rel="noopener">
          GitHub
        </a>
        <a href={Strings.emailLink}>Email me</a>
        <a href={Strings.resumePath} download="Himanshu_Singh_Resume.pdf">
          Resume
        </a>
      </div>
      <p className="foot">
        © {new Date().getFullYear()} {Strings.fullName}
      </p>
    </section>
  );
}
