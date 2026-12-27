import { Icon } from "@/components/portfolio/Icons";
import Stream from "./Stream";
import Strings from "@/constants/strings";

export default function Hero() {
  return (
    <section className="hero s-dark" id="hero">
      <div className="wrap hero-top">
        <Stream />
        <div className="hero-photo">
          <svg
            viewBox="0 0 1010 850"
            role="img"
            aria-label="Portrait of Himanshu Singh"
            preserveAspectRatio="xMidYMid slice"
          >
            <image href="/images/himanshu.webp" x="-133" y="-131" width="1254" height="1254" />
          </svg>
        </div>
        <p className="hero-hi">
          <span className="live-dot" />
          {Strings.fullName} · Open to frontend and full-stack roles
        </p>
        <h1 className="hero-title">
          <span className="line-mask">
            <span>I build fast interfaces</span>
          </span>{" "}
          <span className="line-mask">
            <span>for real-time apps.</span>
          </span>
        </h1>
      </div>
      <div className="wrap hero-grid">
        <div>
          <p className="hero-sub">
            I’m a full-stack engineer based in Noida. At MAQ Software, I cut a React dashboard’s initial
            JavaScript by 58% and kept eight pages up to date without flicker. Now I’m building ShipGoods,
            where riders can track a driver on a map and ask for an ETA in Hindi.
          </p>
          <div className="hero-cta">
            <a href="#work" className="pill pill-light">
              Try my work <Icon name="down" size={16} />
            </a>
            <a href={Strings.resumePath} download="Himanshu_Singh_Resume.pdf" className="pill pill-outline">
              Download resume <Icon name="download" size={16} />
            </a>
          </div>
          <div className="logos">
            <span className="logos-label">Where I’ve worked</span>
            <div className="logos-row">
              <span>
                <strong>MAQ</strong> Software
              </span>
              <span>MobiGuest</span>
              <span>Nixon Bit</span>
            </div>
          </div>
        </div>
        <aside className="snap" aria-label="At a glance">
          <div className="snap-top">
            <b>{Strings.fullName}</b>
            <span>B.Tech CSE, IIIT Una · {Strings.location}</span>
          </div>
          <dl className="snap-list">
            <div>
              <dt>Latest role</dt>
              <dd>
                Software Engineer I at MAQ Software
                <br />
                Jun 2025 – May 2026
              </dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>React, Next.js, TypeScript and Node.js</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Web performance, live data and AI voice interfaces</dd>
            </div>
            <div>
              <dt>Availability</dt>
              <dd>Immediate · Open to relocation</dd>
            </div>
            <div>
              <dt>Connect</dt>
              <dd>
                <a href={Strings.githubLink} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>{" "}
                ·{" "}
                <a href={Strings.linkedInLink} target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>{" "}
                · <a href={Strings.emailLink}>Email ↗</a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
