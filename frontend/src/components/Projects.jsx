import React from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "../data/content";

export default function Projects() {
  return (
    <section id="projects" className="content-section">
      <div className="section-heading"><p className="eyebrow">02 / Projects</p><h2>Selected projects</h2></div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-image"><img src={project.image} alt={project.title + " project preview"} loading="lazy" /></div>
            <div className="project-body">
              <p className="eyebrow">{project.category} · {project.status}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="project-tags">{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
              <div className="project-links">
                {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live site <ArrowUpRight size={15} /></a>}
                <a href={project.repo} target="_blank" rel="noreferrer"><Github size={15} /> Code</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
