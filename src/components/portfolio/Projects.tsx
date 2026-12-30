"use client";

import { useEffect, useRef, useState } from "react";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import projects, { type Project } from "@/data/projects";
import { Icon } from "./Icons";
import ProjectIllustration from "./ProjectIllustration";
import TrackingDemo from "@/components/site/demos/TrackingDemo";
import { Playback, useShowcase } from "@/components/site/Showcase";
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
  const { selected, setSelected, paused, setPaused, visible, showcase, advance, navigate } = useShowcase(
    projects.length
  );
  const [active, setActive] = useState<Project | null>(null);
  const Demo = active && demos[active.id];

  function open(project: Project) {
    setPaused(true);
    setActive(project);
    dialog.current?.showModal();
    if (dialog.current) dialog.current.scrollTop = 0;
  }

  useEffect(() => {
    const node = showcase.current;
    if (!node) return;
    function fromHash() {
      const i = projects.findIndex((project) => location.hash === "#" + project.id);
      if (i < 0) return;
      setSelected(i);
      setPaused(true);
      node?.scrollIntoView({ block: "start", behavior: "instant" });
    }
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [showcase, setSelected, setPaused]);

  function select(i: number) {
    setPaused(true);
    setSelected(i);
    if (projects.some((p) => location.hash === "#" + p.id)) {
      history.replaceState(history.state, "", "#" + projects[i].id);
    }
  }

  return (
    <section className="wrap section" id="projects" aria-label="Selected projects">
      <div className="work-heading">
        <SectionTitle index="01" label="Selected Work">
          Shipped systems, <span>not just features.</span>
        </SectionTitle>
        <Playback
          label="project showcase"
          selected={selected}
          count={projects.length}
          paused={paused}
          toggle={() => {
            if (paused && projects.some((p) => location.hash === "#" + p.id))
              history.replaceState(history.state, "", "#projects");
            setPaused(!paused);
          }}
        />
      </div>
      <div className="work-index reveal" ref={showcase} data-paused={paused} data-visible={visible}>
        <div className="work-list" role="tablist" aria-label="All projects" aria-orientation="vertical">
          {projects.map((project, i) => (
            <button
              key={project.id}
              id={project.id}
              className="work-toggle"
              type="button"
              role="tab"
              aria-selected={selected === i}
              aria-controls={"work-" + project.id}
              tabIndex={selected === i ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(event) => navigate(event, select)}
            >
              <span className="work-number" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="work-name">
                {project.title}
                <small>{project.focus}</small>
              </span>
              <Icon name="right" size={18} />
              {selected === i && (
                <span aria-hidden="true" className="work-progress" onAnimationEnd={advance} />
              )}
            </button>
          ))}
        </div>
        <div className="work-panels">
          {projects.map((project, i) => (
            <article
              key={project.id}
              id={"work-" + project.id}
              className="work-story"
              role="tabpanel"
              aria-hidden={selected !== i}
              aria-labelledby={project.id}
              tabIndex={selected === i ? 0 : -1}
            >
              <ProjectIllustration id={project.id} />
              <h3>{project.headline}</h3>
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
          ))}
        </div>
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
