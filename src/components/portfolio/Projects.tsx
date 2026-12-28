"use client";

import { useRef, useState } from "react";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import projects from "@/data/projects";

import { IProjectItem } from "@/types";
import { Icon } from "./Icons";
import Artwork from "./Artwork";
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

function Source({ project }: { project: IProjectItem }) {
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
  const [active, setActive] = useState<IProjectItem | null>(null);
  const Demo = active && demos[active.id];

  function open(project: IProjectItem) {
    setActive(project);
    dialog.current?.showModal();
    if (dialog.current) dialog.current.scrollTop = 0;
  }

  return (
    <section className="wrap section" id="projects">
      <SectionTitle index="01" label="Selected Work">
        Shipped systems, <span>not just features.</span>
      </SectionTitle>
      <p className="work-summary reveal">
        A focused set of products I designed, built and operated. Each one was an exercise in scoping,
        owning the stack and shipping under real constraints.
      </p>
      {projects.map((project) => (
        <article className="tile reveal" key={project.id} id={project.id}>
          <div className="tile-text">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <ProjectSkills skills={project.tags} compact />
            <div className="actions">
              <button
                className="button primary"
                onClick={() => open(project)}
                aria-haspopup="dialog"
                aria-label={"Try " + project.title + " demo"}
              >
                <Icon name="play" size={15} /> Try demo
              </button>
              {project.githubUrl && (
                <a className="button" target="_blank" rel="noreferrer" href={project.githubUrl}>
                  <FontAwesomeIcon icon={faGithub} /> GitHub
                </a>
              )}
              {project.url && (
                <a className="button" target="_blank" rel="noreferrer" href={project.url}>
                  Live site <Icon name="upRight" size={13} />
                </a>
              )}
              {!project.url && project.videoUrl && (
                <a className="button" target="_blank" rel="noreferrer" href={project.videoUrl}>
                  Video <Icon name="upRight" size={13} />
                </a>
              )}
            </div>
          </div>
          <button
            className="thumb"
            aria-label={"Open " + project.title + " preview"}
            aria-haspopup="dialog"
            onClick={() => open(project)}
          >
            <Artwork id={project.id} />
          </button>
        </article>
      ))}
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
