import React from 'react';
import Sidebar from './Sidebar';

export default function LabPanel({ className = '' }) {
  const panelClassName = ['panel', className].filter(Boolean).join(' ');

  return (
    <aside className={panelClassName}>
      <header className="lab-name">
        Energetics and Propulsion
        <br />
        Laboratory
      </header>
      <Sidebar />
    </aside>
  );
}
