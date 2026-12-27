"use client";

import { useRef, useState } from "react";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import projects from "@/data/projects";

import { IProjectItem } from "@/types";
import { Icon } from "./Icons";
import Artwork from "./Artwork";
import { Auction, Blog, Ticket } from "./Demos";

const demos: Record<string, () => JSX.Element> = {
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
    <section className="sec s-soft" id="projects">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2>More projects.</h2>
          <p>Place a bid, reserve a ticket or edit a post. Each demo runs in your browser.</p>
        </div>
        <div className="tiles">
          {projects
            .filter((project) => project.id !== "shipgoods")
            .map((project) => (
              <article className="tile reveal" key={project.id}>
                <button
                  className="thumb"
                  aria-label={"Open " + project.title + " preview"}
                  aria-haspopup="dialog"
                  onClick={() => open(project)}
                >
                  <Artwork id={project.id} />
                </button>
                <div className="tile-text">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tile-tags">
                    {project.tags?.slice(0, 4).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="tile-go">
                    <button
                      className="pill pill-dark"
                      onClick={() => open(project)}
                      aria-haspopup="dialog"
                      aria-label={"Try " + project.title + " demo"}
                    >
                      Try demo
                    </button>
                    <a target="_blank" rel="noreferrer" href={project.githubUrl}>
                      Code ↗
                    </a>
                    {project.url && (
                      <a target="_blank" rel="noreferrer" href={project.url}>
                        Site ↗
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
          <div className="mini">{Demo && <Demo />}</div>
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
