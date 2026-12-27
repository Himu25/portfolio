"use client";

import { useRef, useState } from "react";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import projects from "@/data/projects";
import Strings from "@/constants/strings";
import { IProjectItem } from "@/types";
import { Icon } from "./Icons";
import Artwork from "./Artwork";
import { Auction, Blog, Shipment, Ticket } from "./Demos";

const demos: Record<string, () => JSX.Element> = {
  shipgoods: Shipment,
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
    <section id="projects" className="tint">
      <div className="wrap block-pad">
        <div className="section-head">
          <h2>
            Selected projects<span>.</span>
          </h2>
          <a
            className="textlink"
            href={Strings.githubLink + "?tab=repositories"}
            target="_blank"
            rel="noreferrer"
          >
            View GitHub <Icon name="upRight" size={17} />
          </a>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project" key={project.id}>
              <Artwork id={project.id} />
              <div className="project-body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="tags">
                  {project.tags?.slice(0, 4).map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className="project-links">
                  <button
                    className="textlink"
                    onClick={() => open(project)}
                    aria-haspopup="dialog"
                    aria-label={"Try " + project.title + " demo"}
                  >
                    <Icon name="play" /> Try demo
                  </button>
                  <Source project={project} />
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="textlink"
                      aria-label={"Open " + project.title + " website"}
                    >
                      Visit site <Icon name="upRight" size={16} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="demo-title"
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="dialog-in">
          <button className="dismiss" aria-label="Close demo" onClick={() => dialog.current?.close()}>
            <Icon name="close" size={23} />
          </button>
          <small>Interactive demo · Sample data</small>
          <h2 id="demo-title">{active?.title}</h2>
          <div className="demo">{Demo && <Demo />}</div>
          <h3>How I built it</h3>
          <p>{active?.about}</p>
          <div className="project-links">
            {active && <Source project={active} />}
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
