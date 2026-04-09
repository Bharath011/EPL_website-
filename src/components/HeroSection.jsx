export default function HeroSection({ heading, subtitle }) {
  return (
    <section className="hero" aria-label="Hero Section">
      <h1>{heading}</h1>
      <p>{subtitle}</p>
    </section>
  );
}
