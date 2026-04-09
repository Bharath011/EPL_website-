import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import AwardsPage from './pages/AwardsPage';
import CoursesPage from './pages/CoursesPage';
import HomePage from './pages/HomePage';
import JoinUsPage from './pages/JoinUsPage';
import ProjectsPage from './pages/ProjectsPage';
import PublicationsPage from './pages/PublicationsPage';
import TeamPage from './pages/TeamPage';

export default function App() {
  return (
    <main className="app-shell">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/publications" element={<PublicationsPage />} />
        <Route path="/awards" element={<AwardsPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/join-us" element={<JoinUsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  );
}
