import React from 'react';
import PageLayout from '../components/PageLayout';
import { coursesPage } from '../data/siteContent';

export default function CoursesPage() {
  return (
    <PageLayout eyebrow={coursesPage.eyebrow} title={coursesPage.title} intro={coursesPage.intro} stats={coursesPage.stats}>
      <section className="content-section">
        <div className="section-header">
          <span>Current Courses</span>
          <h2>Active Semester</h2>
        </div>

        <div className="card-grid card-grid-two">
          {coursesPage.currentCourses.map((course) => (
            <article key={course.code} className="content-card">
              <p className="card-meta">
                {course.code} · {course.semester}
              </p>
              <h3>{course.title}</h3>
              <p className="publication-authors">{course.instructor}</p>
              <p>{course.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="section-header">
          <span>Upcoming Courses</span>
          <h2>Next Semester Preview</h2>
        </div>

        <div className="card-grid card-grid-two">
          {coursesPage.upcomingCourses.map((course) => (
            <article key={course.code} className="content-card content-card-accent">
              <p className="card-meta">
                {course.code} · {course.semester}
              </p>
              <h3>{course.title}</h3>
              <p className="publication-authors">{course.instructor}</p>
              <p>{course.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="section-header">
          <span>Research Grants</span>
          <h2>Funding Portfolio</h2>
        </div>

        <div className="card-grid">
          {coursesPage.grants.map((grant) => (
            <article key={grant.title} className="content-card">
              <div className="project-card-top">
                <span className="chip chip-muted">{grant.type}</span>
                <span className="card-meta">{grant.duration}</span>
              </div>
              <h3>{grant.title}</h3>
              <p className="publication-authors">{grant.institution}</p>
              <p>{grant.description}</p>
            </article>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
