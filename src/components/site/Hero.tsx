import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Icon } from "@/components/portfolio/Icons";
import Strings from "@/constants/strings";

function Portrait() {
  return (
    <div className="portrait">
      <svg className="orbit" viewBox="-240 -240 480 480" fill="none" aria-hidden="true">
        {Array.from({ length: 19 }, (_, i) => (
          <ellipse
            key={i}
            rx={221 - i * 2.7}
            ry={132 + i * 2.5}
            transform={`rotate(${i * 6 - 52})`}
            stroke="currentColor"
            strokeWidth=".65"
            opacity={0.4 - i * 0.013}
          />
        ))}
        <g className="orbit-stars">
          <path d="M-194 38v16m-8-8h16M139-145v12m-6-6h12" stroke="currentColor" />
          <circle cx="174" cy="91" r="2.3" fill="currentColor" />
          <circle cx="-85" cy="-167" r="2" fill="currentColor" />
        </g>
      </svg>
      <div className="hero-photo">
        <svg
          viewBox="0 0 870 980"
          role="img"
          aria-label="Portrait of Himanshu Singh"
          preserveAspectRatio="xMidYMid slice"
        >
          <image href="/images/himanshu.webp" x="-206" y="-108" width="1254" height="1254" />
        </svg>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="wrap">
        <div className="intro">
          <div className="hero-copy">
            <a
              className="status"
              href={Strings.maqLink}
              target="_blank"
              rel="noreferrer"
              title="Visit MAQ Software"
            >
              <span className="live-dot" aria-hidden="true" />
              <span className="status-copy">
                <span className="full-intro">Looking for new opportunities</span>
                <span className="compact-intro">Open to work</span>{" "}
                <span className="previous-employer">
                  Previously at <strong>MAQ Software</strong> <Icon name="upRight" size={13} />
                </span>
              </span>
              <span className="sr-only">Visit MAQ Software</span>
            </a>
            <h1>
              {Strings.fullName}
              <span>.</span>
            </h1>
            <p className="role">{Strings.role}.</p>
            <p className="about">
              <span className="full-intro">
                My work spans frontend, backend and AI, from MAQ Software’s{" "}
                <span className="whitespace-nowrap">multi-tenant</span> monitoring platform to MobiGuest’s
                hotel operations tools.
              </span>
              <span className="compact-intro">
                I build interfaces, APIs and AI tools for hotel operations and multi-tenant monitoring.
              </span>
            </p>
            <div className="actions">
              <a href="#projects" className="button primary">
                View projects <Icon name="down" size={15} />
              </a>
              <a href="#contact" className="button">
                Get in touch <Icon name="upRight" size={14} />
              </a>
              <a
                href={Strings.githubLink}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="social"
              >
                <FontAwesomeIcon icon={faGithub} />
              </a>
              <a
                href={Strings.linkedInLink}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="social"
              >
                <FontAwesomeIcon icon={faLinkedinIn} />
              </a>
            </div>
          </div>
          <Portrait />
        </div>
        <dl className="facts">
          <div>
            <dt>Total experience</dt>
            <dd>
              <a href="#journey">
                {Strings.experience} <span>incl. internships</span>
              </a>
            </dd>
          </div>
          <div className="hero-employer">
            <dt>Previous company</dt>
            <dd>
              <a href={Strings.maqLink} target="_blank" rel="noreferrer">
                MAQ Software <Icon name="upRight" size={13} />
              </a>
            </dd>
          </div>
          <div className="hero-city">
            <dt>Based in</dt>
            <dd>
              <Icon name="pin" size={14} />
              {Strings.location}
            </dd>
          </div>
          <div className="hero-email">
            <dt>Email</dt>
            <dd>
              <a href={Strings.emailLink}>
                <Icon name="mail" size={14} />
                {Strings.emailUsername} <Icon name="upRight" size={13} />
              </a>
            </dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd className="availability">{Strings.availability}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
