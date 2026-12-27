import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Strings from "@/constants/strings";
import experiences from "@/data/experiences";
import { CopyEmail, Header } from "@/components/portfolio/Controls";
import { Icon } from "@/components/portfolio/Icons";
import Portrait from "@/components/portfolio/Portrait";
import Projects from "@/components/portfolio/Projects";

const skills = [
  ["Frontend", "React", "Next.js", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Svelte"],
  ["Backend & data", "Node.js", "Express", "MongoDB", "Redis", "SQL", "Kafka", "Socket.IO"],
  ["AI & tooling", "Groq", "OpenAI API", "Docker", "Kubernetes", "Azure", "Git", "Jest"],
];

function Socials() {
  return (
    <div className="socials">
      <a href={Strings.githubLink} target="_blank" rel="noreferrer" aria-label="GitHub">
        <FontAwesomeIcon icon={faGithub} />
      </a>
      <a href={Strings.linkedInLink} target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <FontAwesomeIcon icon={faLinkedin} />
      </a>
      <span className="rule" />
      <a className="address" href={Strings.emailLink}>
        <Icon name="mail" size={18} />
        {Strings.emailUsername}
      </a>
      <CopyEmail />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <Header />
      <main>
        <section id="about" className="wrap hero">
          <div className="intro">
            <div className="status">
              <span>
                <i />
                Available for work
              </span>
              <b />
              <Icon name="pin" size={16} />
              Noida, India
            </div>
            <h1>
              Himanshu Singh<span>.</span>
            </h1>
            <p className="role">Full-Stack Engineer</p>
            <p className="bio">
              I build fast web apps with <strong>React, Next.js and Node.js.</strong> At MAQ Software, I cut
              the initial JavaScript load of a monitoring dashboard by <strong>58%.</strong>
            </p>
            <div className="actions">
              <a className="btn" href="#projects">
                View projects <Icon name="down" size={18} />
              </a>
              <a className="btn secondary" href={Strings.resumePath} download="Himanshu_Singh_Resume.pdf">
                Download résumé <Icon name="download" size={18} />
              </a>
            </div>
            <Socials />
          </div>
          <Portrait />
        </section>
        <Projects />
        <section id="experience" className="wrap block-pad">
          <h2>
            Experience<span>.</span>
          </h2>
          {experiences.map((job) => (
            <details key={job.company} className="job">
              <summary>
                <span className="dates">
                  {job.startDate} – {job.endDate}
                </span>
                <span>
                  <b>{job.company}</b>
                  <em>{job.designation}</em>
                </span>
                <span className="summary">{job.shortDescription}</span>
                <Icon name="plus" size={22} />
              </summary>
              <ul>
                {job.description.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </details>
          ))}
          <div className="degree">
            <span>2021 – 2025</span>
            <b>IIIT Una</b>
            <span>B.Tech in Computer Science and Engineering</span>
          </div>
        </section>
        <section id="skills" className="tint">
          <div className="wrap block-pad">
            <h2>
              Skills<span>.</span>
            </h2>
            <div className="skill-grid">
              {skills.map(([area, ...tools]) => (
                <div key={area}>
                  <h3>{area}</h3>
                  <ul className="tags">
                    {tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="contact">
          <div className="wrap block-pad">
            <h2>
              Let’s talk<span>.</span>
            </h2>
            <p>
              I’m available immediately for frontend and full-stack roles.
              <br />
              Based in Noida and open to relocating within India.
            </p>
            <a href={Strings.emailLink} className="contact-link">
              {Strings.emailUsername} <Icon name="upRight" size={28} />
            </a>
            <div className="foot">
              <a href={Strings.githubLink} target="_blank" rel="noreferrer">
                GitHub <Icon name="upRight" size={16} />
              </a>
              <a href={Strings.linkedInLink} target="_blank" rel="noreferrer">
                LinkedIn <Icon name="upRight" size={16} />
              </a>
              <a href={Strings.resumePath} download="Himanshu_Singh_Resume.pdf">
                Résumé <Icon name="download" size={16} />
              </a>
              <a href="#about">
                Back to top <Icon name="up" size={16} />
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
