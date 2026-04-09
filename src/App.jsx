import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ROUTES } from './config/routes';
import EarthScene from './components/EarthScene';
import HeroSection from './components/HeroSection';
import OverviewCard from './components/OverviewCard';
import Sidebar from './components/Sidebar';

function RouteLayer() {
  const { pathname } = useLocation();
  const currentRoute = ROUTES.find((route) => route.path === pathname);

  if (!currentRoute) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <header className="title-top-left">Energetics and Propulsion Laboratory</header>
      <Sidebar />

      {currentRoute.isHome ? (
        <>
          <HeroSection
            heading="IIT HYDERABAD"
            subtitle="Advancing Energetics and Propulsion for Next-Generation Aerospace Systems"
          />
          <OverviewCard>
            The Energetics and Propulsion Laboratory drives next-generation aerospace innovation across energetic
            materials, high-speed propulsion, combustion science, and systems integration for future flight systems.
          </OverviewCard>
        </>
      ) : (
        <HeroSection
          heading={currentRoute.title}
          subtitle="Dummy content route following the reference website routing structure."
        />
      )}
    </>
  );
}

export default function App() {
  return (
    <main className="app-shell">
      <EarthScene />
      <Routes>
        {ROUTES.map((route) => (
          <Route key={route.path} path={route.path} element={<RouteLayer />} />
        ))}
      </Routes>
    </main>
  );
}
