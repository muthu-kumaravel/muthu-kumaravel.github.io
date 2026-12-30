import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { photography } from './data/photography';
import { deepDivesBySlug } from './data/deepDives';
import { profile } from './data/profile';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BentoGrid } from './components/BentoGrid';
import { DeepDivesSection } from './components/DeepDivesSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ExperienceModal } from './components/ExperienceModal';
import { ProjectsCatalog } from './components/ProjectsCatalog';
import { Gallery } from './components/Gallery';
import { Lightbox } from './components/Lightbox';
import { AboutSection } from './components/AboutSection';
import { CommandPalette } from './components/CommandPalette';
import { ConnectModal } from './components/ConnectModal';
import { ResumeModal } from './components/ResumeModal';
import { Toast } from './components/ui/Toast';
import { Footer } from './components/Footer';
import { CelestialBackground } from './components/ui/CelestialBackground';
import { ResumePage } from './pages/ResumePage';
import { DeepDivesIndexPage } from './pages/DeepDivesIndexPage';
import { DeepDiveDetailPage } from './pages/DeepDiveDetailPage';
import { AboutPage } from './pages/AboutPage';
import { PhotographyPage } from './pages/PhotographyPage';

const TechnicalExhibition = lazy(() => import('./components/3d/TechnicalExhibition'));

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const redirectPath = params.get('p');
    if (redirectPath) return normalizePath(redirectPath);
    return normalizePath(window.location.pathname);
  });
  const [activeSection, setActiveSection] = useState('overview');
  const [exhibitionOpen, setExhibitionOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [cmdKOpen, setCmdKOpen] = useState(false);
  const [connectModalOpen, setConnectModalOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2500);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const redirectPath = params.get('p');
    if (redirectPath) {
      const normalized = normalizePath(redirectPath);
      window.history.replaceState(null, '', normalized + window.location.hash);
    }

    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const base = profile.personal.name;
    if (currentPath === '/resume') {
      document.title = `Resume — ${base}`;
    } else if (currentPath === '/deep-dives') {
      document.title = `Technical Deep Dives — ${base}`;
    } else if (currentPath.startsWith('/deep-dives/')) {
      const slug = currentPath.replace('/deep-dives/', '');
      const dive = deepDivesBySlug[slug];
      document.title = dive ? `${dive.shortTitle} — ${base}` : `Technical Deep Dives — ${base}`;
    } else if (currentPath === '/photography') {
      document.title = `Photography — ${base}`;
    } else if (currentPath === '/about') {
      document.title = `About — ${base}`;
    } else {
      document.title = `${base} — ${profile.personal.role}`;
    }
  }, [currentPath]);

  const navigateRoute = useCallback(
    (target) => {
      if (exhibitionOpen) setExhibitionOpen(false);
      const [rawPath, hashPart] = target.split('#');
      const nextPath = normalizePath(rawPath || '/');
      const nextUrl = hashPart ? `${nextPath}#${hashPart}` : nextPath;

      if (nextPath !== currentPath) {
        window.history.pushState(null, '', nextUrl);
        setCurrentPath(nextPath);
      } else if (hashPart) {
        window.history.replaceState(null, '', nextUrl);
      }

      setTimeout(() => {
        if (hashPart) {
          const el = document.getElementById(hashPart);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 60);
    },
    [currentPath, exhibitionOpen]
  );

  const scrollToSection = useCallback(
    (sectionId) => {
      setActiveSection(sectionId);
      if (exhibitionOpen) setExhibitionOpen(false);

      if (currentPath !== '/') {
        navigateRoute(`/#${sectionId}`);
        return;
      }

      window.history.replaceState(null, '', `/#${sectionId}`);
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [currentPath, navigateRoute, exhibitionOpen]
  );

  // Global Keyboard Shortcuts: Cmd/Ctrl+K (Search) and B (3D Technical Exhibition)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdKOpen((prev) => !prev);
        return;
      }

      if ((e.key === 'b' || e.key === 'B') && !exhibitionOpen) {
        e.preventDefault();
        setExhibitionOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [exhibitionOpen]);

  // Home Scroll Spy (strictly follows top-to-bottom section order without gaps)
  useEffect(() => {
    if (exhibitionOpen || currentPath !== '/') return;
    const sections = ['overview', 'deep-dives', 'experience', 'projects', 'gallery', 'about'];

    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 60) {
        setActiveSection('about');
        return;
      }

      let matched = 'overview';
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 260) {
          matched = sections[i];
          break;
        }
      }
      setActiveSection(matched);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [exhibitionOpen, currentPath]);

  useEffect(() => {
    if (currentPath !== '/') return;
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const timer = setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [currentPath]);

  const handleOpenLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const renderPageContent = () => {
    if (currentPath === '/resume') {
      return <ResumePage onNavigateRoute={navigateRoute} />;
    }
    if (currentPath === '/deep-dives') {
      return <DeepDivesIndexPage onNavigateRoute={navigateRoute} />;
    }
    if (currentPath.startsWith('/deep-dives/')) {
      const slug = currentPath.replace('/deep-dives/', '');
      if (deepDivesBySlug[slug]) {
        return <DeepDiveDetailPage slug={slug} onNavigateRoute={navigateRoute} />;
      }
      return <DeepDivesIndexPage onNavigateRoute={navigateRoute} />;
    }
    if (currentPath === '/about') {
      return (
        <AboutPage
          onNavigateRoute={navigateRoute}
          onOpenConnect={() => setConnectModalOpen(true)}
          onOpenResume={() => setResumeModalOpen(true)}
        />
      );
    }
    if (currentPath === '/photography') {
      return <PhotographyPage onNavigateRoute={navigateRoute} onOpenLightbox={handleOpenLightbox} />;
    }

    return (
      <>
        <Hero
          onNavigateRoute={navigateRoute}
          onOpenConnect={() => setConnectModalOpen(true)}
          onOpenResume={() => setResumeModalOpen(true)}
          onOpenExhibition={() => setExhibitionOpen(true)}
          onCopySuccess={showToast}
        />
        <BentoGrid />
        <DeepDivesSection onNavigateRoute={navigateRoute} />
        <ExperienceSection onSelectJob={setSelectedJob} />
        <ProjectsCatalog onNavigateRoute={navigateRoute} />
        <Gallery onOpenLightbox={handleOpenLightbox} />
        <AboutSection
          onOpenConnect={() => setConnectModalOpen(true)}
          onOpenResume={() => setResumeModalOpen(true)}
          onNavigateRoute={navigateRoute}
        />
      </>
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#02040a] text-apple-text min-h-screen font-sans selection:bg-blue-500/30 selection:text-white relative overflow-x-hidden">
        {/* Layer 1: Subtle Persistent Celestial Atmosphere */}
        <CelestialBackground />

        {/* Navigation Dock */}
        {!exhibitionOpen && (
          <Header
            activeSection={activeSection}
            currentPath={currentPath}
            onNavigate={scrollToSection}
            onNavigateRoute={navigateRoute}
            onOpenCmdK={() => setCmdKOpen(true)}
            onOpenConnect={() => setConnectModalOpen(true)}
            onOpenResume={() => setResumeModalOpen(true)}
            onOpenExhibition={() => setExhibitionOpen(true)}
          />
        )}

        {/* Layer 2: Calm Professional Portfolio Content */}
        <main id="main-content" className="relative z-10 flex flex-col">
          {renderPageContent()}
        </main>

        {/* Minimalist Footer */}
        {!exhibitionOpen && <Footer onOpenConnect={() => setConnectModalOpen(true)} />}

        {/* Layer 3: Dedicated Interactive 3D Technical Exhibition (Lazy-Loaded) */}
        {exhibitionOpen && (
          <Suspense fallback={null}>
            <TechnicalExhibition
              isOpen={exhibitionOpen}
              onClose={() => setExhibitionOpen(false)}
            />
          </Suspense>
        )}

        {/* Modals & Overlays */}
        <ExperienceModal job={selectedJob} onClose={() => setSelectedJob(null)} />

        {lightboxOpen && (
          <Lightbox
            images={photography}
            initialIndex={lightboxIndex}
            onClose={() => setLightboxOpen(false)}
          />
        )}

        <CommandPalette
          isOpen={cmdKOpen}
          onClose={() => setCmdKOpen(false)}
          onNavigate={scrollToSection}
          onNavigateRoute={navigateRoute}
          onSelectJob={setSelectedJob}
          onOpenResume={() => setResumeModalOpen(true)}
          onOpenConnect={() => setConnectModalOpen(true)}
          onOpenExhibition={() => setExhibitionOpen(true)}
        />

        <ConnectModal
          isOpen={connectModalOpen}
          onClose={() => setConnectModalOpen(false)}
          onCopySuccess={showToast}
        />

        <ResumeModal
          isOpen={resumeModalOpen}
          onClose={() => setResumeModalOpen(false)}
          onNavigateRoute={navigateRoute}
        />

        <Toast message={toastMessage} isVisible={toastVisible} />
      </div>
    </MotionConfig>
  );
}
