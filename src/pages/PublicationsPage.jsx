import React, { useState } from 'react';
import PageLayout from '../components/PageLayout';
import { publicationsPage } from '../data/siteContent';

function PublicationCard({ item }) {
  return (
    <article className="content-card publication-card">
      <div className="publication-head">
        <span className="status-pill">{item.year}</span>
        <span className="card-meta">{item.venue}</span>
      </div>
      <h3>{item.title}</h3>
      <p className="publication-authors">{item.authors}</p>
      <p>{item.blurb}</p>
      <div className="tag-list">
        {item.tags.map((tag) => (
          <span key={tag} className="chip chip-muted">
            {tag}
          </span>
        ))}
      </div>
      <p className="doi-line">DOI: {item.doi}</p>
    </article>
  );
}

export default function PublicationsPage() {
  const [activeTab, setActiveTab] = useState('research');
  const items = activeTab === 'research' ? publicationsPage.researchPapers : publicationsPage.conferencePapers;

  return (
    <PageLayout
      eyebrow={publicationsPage.eyebrow}
      title={publicationsPage.title}
      intro={publicationsPage.intro}
      stats={publicationsPage.stats}
    >
      <section className="content-section">
        <div className="section-header">
          <span>Output Library</span>
          <h2>Publication Streams</h2>
        </div>

        <div className="tab-row" role="tablist" aria-label="Publication categories">
          <button
            type="button"
            className={`tab-button ${activeTab === 'research' ? 'active' : ''}`}
            onClick={() => setActiveTab('research')}
          >
            Research Papers
          </button>
          <button
            type="button"
            className={`tab-button ${activeTab === 'conference' ? 'active' : ''}`}
            onClick={() => setActiveTab('conference')}
          >
            Conference Papers
          </button>
        </div>

        <div className="card-grid">
          {items.map((item) => (
            <PublicationCard key={item.title} item={item} />
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
