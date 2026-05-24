import React from 'react';
import { PROJECTS } from '../data/data';
import './Work.css';

function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <div
        className="project-card__thumb"
        style={{ background: project.color }}
      >
        <div
          className="project-card__dot project-card__dot--1"
          style={{ background: project.dot }}
        />
        <div
          className="project-card__dot project-card__dot--2"
          style={{ background: project.accent }}
        />
        <span
          className="project-card__category"
          style={{ color: project.accent }}
        >
          {project.category} · {project.year}
        </span>
      </div>

      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__desc">{project.desc}</p>

      <div className="project-card__tags">
        {project.tags.map((tag) => (
          <span key={tag} className="project-card__tag">{tag}</span>
        ))}
      </div>
    </div>
  );
}

function Work() {
  return (
    <section id="work" className="work">
      <div className="work__inner">
        <div className="work__header">
          <div>
            <p className="section-label">Selected work</p>
            <h2 className="section-title">Recent projects</h2>
          </div>
          <a href="#work" className="work__all-link">All projects →</a>
        </div>

        <div className="work__grid">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Work;
