"use client";

import { useEffect, useRef, useState } from "react";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import projects, { type Project } from "@/data/projects";
import { Icon } from "./Icons";
import ProjectIllustration from "./ProjectIllustration";
import TrackingDemo from "@/components/site/demos/TrackingDemo";
import SectionTitle from "@/components/site/SectionTitle";
import { Auction, Blog, Ticket, Referral } from "./Demos";
import ProjectSkills from "./ProjectSkills";

const demos: Record<string, () => JSX.Element> = {
  shipgoods: TrackingDemo,
  ultrasound: Referral,
  bidkaro: Auction,
  "ticketing-app": Ticket,
  "ai-blog": Blog,
};

function Source({ project }: { project: Project }) {
  return (
    <a
      className="textlink"
      href={project.githubUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={project.title + " source on GitHub"}
    >
      <FontAwesomeIcon icon={faGithub} /> Source code
    </a>
  );
}

export default function Projects() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<string | null>(projects[0].id);
  const [compact, setCompact] = useState(false);
  const index = useRef<HTMLDivElement>(null);
  const scrollToSelection = useRef(false);
  const [active, setActive] = useState<Project | null>(null);
  const Demo = active && demos[active.id];

  function open(project: Project) {
    setActive(project);
    dialog.current?.showModal();
    if (dialog.current) dialog.current.scrollTop = 0;
  }

  useEffect(() => {
    const phone = window.matchMedia("(max-width: 740px)");
    const resize = () => {
      setCompact(phone.matches);
      if (!phone.matches) setSelected((id) => id ?? projects[0].id);
    };
    // A Journey link can point to a project that is currently closed.
    function fromHash() {
      const project = projects.find((p) => location.hash === "#" + p.id);
      if (!project) return;
      setSelected(project.id);
      if (!phone.matches) index.current?.scrollIntoView({ block: "start", behavior: "instant" });
    }
    resize();
    fromHash();
    phone.addEventListener("change", resize);
    window.addEventListener("hashchange", fromHash);
    return () => {
      phone.removeEventListener("change", resize);
      window.removeEventListener("hashchange", fromHash);
    };
  }, []);

  useEffect(() => {
    if (!compact || !selected) return;
    const heading = document.getElementById(selected);
    if (!heading) return;
    if (location.hash === "#" + selected || scrollToSelection.current) {
      scrollToSelection.current = false;
      heading.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [compact, selected]);

  function select(id: string) {
    const next = compact && selected === id ? null : id;
    if (projects.some((p) => location.hash === "#" + p.id)) {
      history.replaceState(history.state, "", "#" + (next ?? "projects"));
    }
    scrollToSelection.current = compact && !!next;
    setSelected(next);
  }

  return (
    <section className="wrap section" id="projects">
      <SectionTitle index="01" label="Selected Work">
        Shipped systems, <span>not just features.</span>
      </SectionTitle>
      <div
        className="work-index reveal"
        ref={index}
        style={{ gridTemplateRows: "repeat(" + projects.length + ", auto)" }}
      >
        {projects.map((project, i) => {
          const expanded = selected === project.id;
          const panel = "work-" + project.id;
          return (
            <div key={project.id} className="work-entry">
              <h3 id={project.id}>
                <button
                  className="work-toggle"
                  aria-expanded={expanded}
                  aria-disabled={expanded && !compact}
                  aria-controls={panel}
                  type="button"
                  onClick={() => select(project.id)}
                >
                  <span className="work-number" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="work-name">
                    {project.title}
                    <small>{project.focus}</small>
                  </span>
                  {compact ? (
                    <svg
                      aria-hidden="true"
                      width="17"
                      height="17"
                      viewBox="0 0 18 18"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d={expanded ? "M2 9h14" : "M2 9h14M9 2v14"} />
                    </svg>
                  ) : (
                    <Icon name="right" size={18} />
                  )}
                </button>
              </h3>
              <article id={panel} className="work-story" hidden={!expanded} aria-labelledby={project.id}>
                {expanded && <ProjectIllustration id={project.id} />}
                <h4>{project.headline}</h4>
                <p>{project.description}</p>
                <ul className="work-stack" aria-label="Core technologies">
                  {project.tags.slice(0, 4).map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
                <div className="work-links">
                  <button
                    type="button"
                    onClick={() => open(project)}
                    aria-haspopup="dialog"
                    aria-label={"Try " + project.title + " demo"}
                  >
                    <Icon name="play" size={17} /> Try demo
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={project.title + " on GitHub"}
                  >
                    <FontAwesomeIcon icon={faGithub} /> GitHub
                  </a>
                  {project.url && (
                    <a href={project.url} target="_blank" rel="noreferrer">
                      Live site <Icon name="upRight" size={14} />
                    </a>
                  )}
                </div>
              </article>
            </div>
          );
        })}
      </div>
      <dialog
        className="project-dialog"
        data-project={active?.id}
        ref={dialog}
        aria-labelledby="demo-title"
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="dialog-in">
          <div className="demo-top">
            <div>
              <small>Interactive demo · Sample data</small>
              <h2 id="demo-title">{active?.title}</h2>
            </div>
            <button className="dismiss" aria-label="Close demo" onClick={() => dialog.current?.close()}>
              <Icon name="close" size={21} />
            </button>
          </div>
          <div className="stage">{Demo && <Demo />}</div>
          <section className="demo-notes">
            <h3>How I built it</h3>
            <p>{active?.about}</p>
            <ProjectSkills skills={active?.tags} />
          </section>
          <div className="project-links">
            {active?.githubUrl && <Source project={active} />}
            {active?.videoUrl && (
              <a href={active.videoUrl} className="textlink" target="_blank" rel="noreferrer">
                Watch video <Icon name="play" size={16} />
              </a>
            )}
            {active?.url && (
              <a href={active.url} className="textlink" target="_blank" rel="noreferrer">
                Visit site <Icon name="upRight" size={16} />
              </a>
            )}
          </div>
        </div>
      </dialog>
    </section>
  );
}
