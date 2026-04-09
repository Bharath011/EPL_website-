import React from 'react';
import EarthScene from '../components/EarthScene';
import HeroSection from '../components/HeroSection';
import LabPanel from '../components/LabPanel';

export default function HomePage() {
  return (
    <div className="home-page">
      <EarthScene />
      <LabPanel />
      <HeroSection
        heading=""
        subtitle="Advancing Energetics and Propulsion for Next-Generation Aerospace Systems"
      />
    </div>
  );
}
