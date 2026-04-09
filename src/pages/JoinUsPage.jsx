import React from 'react';
import PageLayout from '../components/PageLayout';
import { joinUsPage } from '../data/siteContent';

export default function JoinUsPage() {
  return (
    <PageLayout eyebrow={joinUsPage.eyebrow} title={joinUsPage.title} intro={joinUsPage.intro} stats={joinUsPage.stats}>
      <section className="content-section">
        <div className="section-header">
          <span>Open Positions</span>
          <h2>Available Roles</h2>
        </div>

        <div className="card-grid">
          {joinUsPage.positions.map((position) => (
            <article key={position.title} className="content-card">
              <div className="project-card-top">
                <p className="card-meta">{position.type}</p>
              </div>
              <h3>{position.title}</h3>
              <p>{position.description}</p>
              <ul className="bullet-list">
                {position.requirements.map((requirement) => (
                  <li key={requirement}>{requirement}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section two-column-section">
        <div>
          <div className="section-header">
            <span>How We Recruit</span>
            <h2>Application Flow</h2>
          </div>

          <article className="content-card stack-card">
            <ol className="stack-list stack-list-numbered">
              {joinUsPage.process.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </article>
        </div>

        <div>
          <div className="section-header">
            <span>Reach Out</span>
            <h2>Contact Information</h2>
          </div>

          <article className="content-card contact-card">
            <h3>{joinUsPage.contact.name}</h3>
            <div className="contact-block">
              <p className="card-meta">Office</p>
              {joinUsPage.contact.office.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div className="contact-block">
              <p className="card-meta">Email</p>
              <p>{joinUsPage.contact.email}</p>
            </div>
            <div className="contact-block">
              <p className="card-meta">Website</p>
              <p>{joinUsPage.contact.website}</p>
            </div>
            <div className="contact-block">
              <p className="card-meta">Office Hours</p>
              {joinUsPage.contact.hours.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </article>
        </div>
      </section>
    </PageLayout>
  );
}
