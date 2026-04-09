import React from 'react';
import LabPanel from './LabPanel';

export default function PageLayout({ eyebrow, title, intro, stats = [], children }) {
  return (
    <div className="page-shell">
      <div className="page-ambient" aria-hidden="true">
        <div className="page-orbit page-orbit-one" />
        <div className="page-orbit page-orbit-two" />
      </div>

      <LabPanel className="panel-page" />

      <main className="page-content">
        <header className="page-hero">
          {eyebrow ? <p className="page-eyebrow">{eyebrow}</p> : null}
          <h1>{title}</h1>
          <p>{intro}</p>
        </header>

        {stats.length ? (
          <section className="page-stats" aria-label={`${title} highlights`}>
            {stats.map((item) => (
              <article key={item.label} className="stat-card">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </section>
        ) : null}

        {children}
      </main>
    </div>
  );
}
