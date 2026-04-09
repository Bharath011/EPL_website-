import React from 'react';
import PageLayout from '../components/PageLayout';
import { teamPage } from '../data/siteContent';

export default function TeamPage() {
  return (
    <PageLayout eyebrow={teamPage.eyebrow} title={teamPage.title} intro={teamPage.intro} stats={teamPage.stats}>
      <section className="content-section">
        <div className="section-header">
          <span>Leadership</span>
          <h2>Faculty Lead</h2>
          <p>Anchor the lab around clear technical direction while keeping the bench work collaborative and fast-moving.</p>
        </div>

        <article className="feature-card">
          <div>
            <p className="feature-kicker">{teamPage.leadership.role}</p>
            <h3>{teamPage.leadership.name}</h3>
            <p>{teamPage.leadership.bio}</p>
          </div>
          <div className="tag-list">
            {teamPage.leadership.focus.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
        </article>
      </section>

      <section className="content-section">
        <div className="section-header">
          <span>Research Scholars</span>
          <h2>Doctoral Researchers</h2>
        </div>

        <div className="card-grid card-grid-three">
          {teamPage.scholars.map((member) => (
            <article key={member.name} className="content-card person-card">
              <p className="card-meta">{member.role}</p>
              <h3>{member.name}</h3>
              <p>{member.focus}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="section-header">
          <span>Student Team</span>
          <h2>Engineers and Interns</h2>
        </div>

        <div className="card-grid card-grid-three">
          {teamPage.students.map((member) => (
            <article key={member.name} className="content-card person-card">
              <p className="card-meta">{member.role}</p>
              <h3>{member.name}</h3>
              <p>{member.focus}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="section-header">
          <span>Shared Expertise</span>
          <h2>Core Domains</h2>
        </div>

        <div className="tag-list tag-list-wide">
          {teamPage.domains.map((item) => (
            <span key={item} className="chip">
              {item}
            </span>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
