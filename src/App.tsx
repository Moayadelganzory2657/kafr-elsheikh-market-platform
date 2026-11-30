import React, { useState, useEffect } from 'react';
import { PageRoute } from './types/index';
import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { MobileNav } from './components/layout/MobileNav';
import { initializeMobileApp } from './utils/mobileBridge';

// Pages
import { CoverPage } from './pages/CoverPage';
import { OverviewPage } from './pages/OverviewPage';
import { MapPage } from './pages/MapPage';
import { DirectoryPage } from './pages/DirectoryPage';
import { SimulatorPage } from './pages/SimulatorPage';
import { ComparePage } from './pages/ComparePage';
import { OpportunitiesPage } from './pages/OpportunitiesPage';
import { MobilePreviewPage } from './pages/MobilePreviewPage';

export const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageRoute>('cover');
  const [isOffline, setIsOffline] = useState<boolean>(false);

  useEffect(() => {
    // Idempotent native mobile bridge initialization
    const bridge = initializeMobileApp({
      onBackButton: () => {
        // Safe back button handling
        setCurrentPage((prev) => (prev !== 'cover' ? 'cover' : prev));
      },
      onNetworkChange: (status) => {
        setIsOffline(!status.connected);
      },
    });

    return () => {
      bridge.cleanup();
    };
  }, []);

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary,#050b1f)] text-[var(--text-primary,#e8eefc)] selection:bg-emerald-500/30 selection:text-emerald-300 transition-colors duration-300" dir="rtl">
      {/* Offline Status Banner for resilience */}
      {isOffline && (
        <div className="bg-amber-600/90 text-white text-xs text-center py-1.5 px-4 sticky top-0 z-50 flex items-center justify-center gap-2">
          <span>⚠️ وضع عدم الاتصال - التطبيق يعمل من خلال التخزين المحلي</span>
        </div>
      )}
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

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
