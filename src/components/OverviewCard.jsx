export default function OverviewCard({ children }) {
  return (
    <section className="overview-card" aria-label="Overview Card">
      <h3>OVERVIEW</h3>
      <p>{children}</p>
    </section>
  );
}
