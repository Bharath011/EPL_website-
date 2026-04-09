import React from 'react';
import PageLayout from '../components/PageLayout';
import { awardsPage } from '../data/siteContent';

export default function AwardsPage() {
  return (
    <PageLayout eyebrow={awardsPage.eyebrow} title={awardsPage.title} intro={awardsPage.intro} stats={awardsPage.stats}>
      <section className="content-section">
        <div className="section-header">
          <span>Milestones</span>
          <h2>Awards Timeline</h2>
          <p>A compact chronology of dummy recognitions for faculty, researchers, and major test programs.</p>
        </div>

        <div className="timeline">
          {awardsPage.timeline.map((item) => (
            <article key={`${item.year}-${item.award}`} className="timeline-item">
              <div className="timeline-year">{item.year}</div>
              <div className="timeline-card">
                <p className="card-meta">{item.organization}</p>
                <h3>{item.award}</h3>
                <p className="publication-authors">{item.recipient}</p>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
