"use client";

import { useEffect, useRef, useState } from "react";
import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Icon } from "@/components/portfolio/Icons";
import Strings from "@/constants/strings";
import "./contact.css";

const profiles = [
  { label: "LinkedIn", detail: Strings.fullName, href: Strings.linkedInLink, icon: faLinkedinIn },
  { label: "GitHub", detail: "@Himu25", href: Strings.githubLink, icon: faGithub },
  { label: "Codolio", detail: "DSA practice", href: Strings.dsaProfileLink },
];

function ContactWaves() {
  return (
    <svg
      className="contact-waves"
      viewBox="0 0 1440 300"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      {Array.from({ length: 26 }, (_, i) => (
        <path
          key={i}
          d={`M-20 ${32 + i * 6} C 314 ${320 - i * 6}, 678 ${-60 + i * 15}, 951 ${136 + i * 1.5} S 1343 ${
            210 - i * 9
          }, 1470 ${57 - i * 2}`}
          stroke="currentColor"
          strokeWidth=".85"
        />
      ))}
    </svg>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const reset = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(reset.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(Strings.emailUsername);
      setCopied(true);
      clearTimeout(reset.current);
      reset.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = Strings.emailLink;
    }
  };
  return (
    <section id="contact" aria-labelledby="contact-title">
      <ContactWaves />
      <div className="wrap contact-page">
        <div className="contact-content reveal">
          <div className="contact-intro">
            <p className="eyebrow">
              <span>04</span>Contact
            </p>
            <h2 id="contact-title">
              Let’s <span>talk.</span>
            </h2>
            <p className="contact-note">
              I’m looking for a full-time software engineering role and can start immediately.
            </p>
            <address className="contact-direct">
              <div>
                <a href={Strings.emailLink}>
                  <Icon name="mail" />
                  {Strings.emailUsername}
                </a>
                <button type="button" onClick={copy} aria-label="Copy email address">
                  <Icon name={copied ? "check" : "copy"} size={16} />
                  <span role="status">{copied ? "Copied" : ""}</span>
                </button>
              </div>
              <a href={Strings.phoneLink}>
                <Icon name="phone" />
                {Strings.displayPhone}
              </a>
            </address>
          </div>
          <ul className="contact-profiles" aria-label="Professional profiles">
            {profiles.map(({ label, detail, href, icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer">
                  <span className="profile-icon">
                    {icon ? <FontAwesomeIcon icon={icon} /> : <Icon name="code" size={24} />}
                  </span>
                  <span>
                    {label}
                    <small>{detail}</small>
                  </span>
                  <Icon name="upRight" size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <footer>
          <span>
            © {new Date().getFullYear()} {Strings.fullName}
          </span>
          <span className="contact-city">
            <Icon name="pin" size={15} />
            {Strings.location}
          </span>
          <a href="#top">
            Back to top <Icon name="up" size={14} />
          </a>
        </footer>
      </div>
    </section>
  );
}
