import React, { useState, useEffect } from 'react';
import { useBuilderStore } from './store/useBuilderStore';
import { useAuthStore } from './store/useAuthStore';
import { TopNavbar } from './components/builder/TopNavbar';
import { LeftSidebar } from './components/builder/LeftSidebar';
import { RightInspector } from './components/builder/RightInspector';
import { DeviceFrame } from './components/preview/DeviceFrame';
import { CustomerSite } from './components/preview/CustomerSite';
import { ExportModal } from './components/builder/ExportModal';
import { LandingPage } from './components/auth/LandingPage';
import { ProfilePage } from './components/profile/ProfilePage';
import { PublicSiteViewer } from './components/preview/PublicSiteViewer';

export const App: React.FC = () => {
  const { config, deviceMode, zoom } = useBuilderStore();
  const { isAuthenticated, checkAuth } = useAuthStore();
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  // Simple, robust client-side route tracking
  const [currentPath, setCurrentPath] = useState(() => {
    return typeof window !== 'undefined' ? window.location.pathname : '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (to: string) => {
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to);
      setCurrentPath(to);
    }
  };

  const isPublicSite = currentPath.startsWith('/site/') || currentPath.startsWith('/p/');
  const isProfile = currentPath.startsWith('/profile');
  const isEditor = currentPath.startsWith('/editor');

  // If user is authenticated and is on root ("/") or any unmapped route, automatically push to /editor
  useEffect(() => {
    if (isAuthenticated && !isEditor && !isProfile && !isPublicSite) {
      navigate('/editor');
    }
  }, [isAuthenticated, isEditor, isProfile, isPublicSite]);

  // 0. PUBLIC SITE VIEWER ROUTE (Zero login needed, accessible to all public visitors):
  if (isPublicSite) {
    const slug = currentPath.replace(/^\/(site|p)\//, '').split('?')[0].split('/')[0];
    return (
      <PublicSiteViewer
        slug={slug}
        onNavigateHome={() => navigate('/')}
      />
    );
  }

  // 1. UN-AUTHENTICATED GUESTS:
  // If not signed in, show LandingPage. If user tried accessing /editor or /profile, pop the sign-in modal.
  if (!isAuthenticated) {
    const isProtectedAttempt = isEditor || isProfile;
    return (
      <LandingPage
        onNavigateEditor={() => navigate('/editor')}
        onNavigateProfile={() => navigate('/profile')}
        initialAuthOpen={isProtectedAttempt}
      />
    );
  }

  // 2. AUTHENTICATED USERS (LANDING PAGE NEVER DISPLAYED):
  // If on profile page ("/profile"), show user profile, saved KV sites, and security management
  if (isProfile) {
    return (
      <ProfilePage
        onNavigateEditor={() => navigate('/editor')}
        onNavigateHome={() => navigate('/editor')}
      />
    );
  }

  // For all other routes when signed in, display the Visual Website Studio
  return (
    <div className="flex flex-col h-screen w-screen bg-[#f8fafc] text-slate-900 overflow-hidden font-sans">
      {/* Top Studio Navbar */}
      <TopNavbar
        onExport={() => setIsExportModalOpen(true)}
        onNavigateHome={() => navigate('/editor')}
        onNavigateProfile={() => navigate('/profile')}
      />

      {/* Export Modal with Live HTML & JSON generation */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />

      {/* Main 3-Column Studio Workspace */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Column: Stack & Controls */}
        <LeftSidebar />

        {/* Center Column: Live Device Viewport Canvas */}
        <main className="flex-1 overflow-auto bg-[#f1f5f9] flex items-center justify-center p-4 sm:p-8 relative">
          {/* Subtle micro-dot grid pattern */}
          <div
            className="absolute inset-0 opacity-40 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(100, 116, 139, 0.2) 1px, transparent 0)',
              backgroundSize: '20px 20px',
            }}
          />

          <DeviceFrame mode={deviceMode} zoom={zoom}>
            <CustomerSite config={config} />
          </DeviceFrame>
        </main>

        {/* Right Column: Contextual Property Inspector */}
        <RightInspector />
      </div>
    </div>
  );
};

export default App;
