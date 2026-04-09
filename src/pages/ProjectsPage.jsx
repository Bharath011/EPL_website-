import React from 'react';
import PageLayout from '../components/PageLayout';
import { projectsPage } from '../data/siteContent';

export default function ProjectsPage() {
  return (
    <PageLayout
      eyebrow={projectsPage.eyebrow}
      title={projectsPage.title}
      intro={projectsPage.intro}
      stats={projectsPage.stats}
    >
      <section className="content-section">
        <div className="section-header">
          <span>Ongoing Projects</span>
          <h2>Flagship Programs</h2>
        </div>

        <div className="card-grid card-grid-three">
          {projectsPage.featured.map((project) => (
            <article key={project.name} className="content-card project-card">
              <div className="project-card-top">
                <span className="chip chip-muted">{project.category}</span>
                <span className="status-pill">{project.status}</span>
              </div>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <ul className="bullet-list">
                {project.milestones.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="section-header">
          <span>Capability Areas</span>
          <h2>Technology Domains</h2>
        </div>

        <div className="card-grid card-grid-two">
          {projectsPage.domains.map((domain) => (
            <article key={domain.title} className="content-card">
              <p className="card-meta">Domain Track</p>
              <h3>{domain.title}</h3>
              <p>{domain.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="section-header">
          <span>Next Up</span>
          <h2>Prototype Pipeline</h2>
        </div>

        <article className="content-card stack-card">
          <ul className="stack-list">
            {projectsPage.pipeline.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>
    </PageLayout>
  );
}
