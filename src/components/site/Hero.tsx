import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Icon } from "@/components/portfolio/Icons";
import Strings from "@/constants/strings";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="wrap">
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
          <h1>{Strings.fullName}.</h1>
          <p className="role">
            {Strings.role} building <strong>real‑time systems</strong>.
          </p>
          <p className="about">
            I work across frontend, backend and AI. I built multi‑tenant monitoring tools at MAQ Software
            and hotel operations software at MobiGuest.
          </p>
          <div className="actions">
            <a href="#projects" className="button primary">
              Projects <Icon name="right" size={17} />
            </a>
            <a href="#contact" className="button">
              Get in touch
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
            <a
              href={Strings.dsaProfileLink}
              target="_blank"
              rel="noreferrer"
              aria-label="Codolio"
              title="DSA on Codolio"
              className="social"
            >
              <Icon name="code" size={21} />
            </a>
          </div>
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
