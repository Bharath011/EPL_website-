import React from 'react';

export default function HeroSection({ heading, subtitle }) {
  return (
    <section className="hero" aria-label="Hero Section">
      {heading ? <h1>{heading}</h1> : null}
      <p>{subtitle}</p>
      <div className="tagline-bar" />
    </section>
  );
}
