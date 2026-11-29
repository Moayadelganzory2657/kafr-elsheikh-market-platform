import React, { useState } from 'react';
import { PageRoute } from './types/index';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { MobileNav } from './components/layout/MobileNav';

// Pages
import { CoverPage } from './pages/CoverPage';
import { OverviewPage } from './pages/OverviewPage';
import { MapPage } from './pages/MapPage';
import { DirectoryPage } from './pages/DirectoryPage';
import { SimulatorPage } from './pages/SimulatorPage';
import { ComparePage } from './pages/ComparePage';
import { OpportunitiesPage } from './pages/OpportunitiesPage';
import { MobilePreviewPage } from './pages/MobilePreviewPage';

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageRoute>('cover');

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050b1f] text-[#e8eefc] selection:bg-emerald-500/30 selection:text-emerald-300" dir="rtl">
      {/* Persistent Global Header */}
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentPage === 'cover' && <CoverPage onNavigate={handleNavigate} />}
        {currentPage === 'overview' && <OverviewPage onNavigate={handleNavigate} />}
        {currentPage === 'map' && <MapPage />}
        {currentPage === 'directory' && <DirectoryPage />}
        {currentPage === 'simulator' && <SimulatorPage />}
        {currentPage === 'compare' && <ComparePage />}
        {currentPage === 'opportunities' && <OpportunitiesPage onNavigate={handleNavigate} />}
        {currentPage === 'mobile' && <MobilePreviewPage />}
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Bottom Navigation Bar */}
      <MobileNav currentPage={currentPage} onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
