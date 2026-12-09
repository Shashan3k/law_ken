import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { DisclaimerGate } from './components/DisclaimerGate';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AboutPage } from './pages/AboutPage';
import { ArticlePage } from './pages/ArticlePage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { InsightsPage } from './pages/InsightsPage';
import { NotFoundPage, PrivacyPolicyPage, TermsOfUsePage } from './pages/LegalPages';
import { PartnersPage } from './pages/PartnersPage';
import { PracticeAreasPage } from './pages/PracticeAreasPage';

const DISCLAIMER_STORAGE_KEY = 'ken_advocates_disclaimer_ack_v1';

type DisclaimerStatus = 'pending' | 'agreed' | 'declined';

function getInitialDisclaimerStatus(): DisclaimerStatus {
  try {
    if (window.sessionStorage.getItem(DISCLAIMER_STORAGE_KEY) === 'agreed') {
      return 'agreed';
    }
  } catch {
    // Ignore storage access errors
  }
  return 'pending';
}

function scrollToCurrentSection() {
  const section = document.getElementById(window.location.hash.slice(1));
  section?.scrollIntoView();
}

export default function App() {
  const [disclaimerStatus, setDisclaimerStatus] = useState<DisclaimerStatus>(
    getInitialDisclaimerStatus,
  );
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname || '/');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((target: string) => {
    const [rawPath, hash] = target.split('#');
    const normalizedPath = rawPath || '/';

    const pathChanged = window.location.pathname !== normalizedPath;
    if (target !== window.location.pathname + window.location.hash) {
      window.history.pushState(null, '', target);
    }

    setCurrentPath(normalizedPath);

    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (!pathChanged) {
      scrollToCurrentSection();
    }
  }, []);

  const handleAgree = () => {
    try {
      window.sessionStorage.setItem(DISCLAIMER_STORAGE_KEY, 'agreed');
    } catch {
      // Ignore storage access errors
    }
    setDisclaimerStatus('agreed');
  };

  const handleDecline = () => {
    try {
      window.sessionStorage.removeItem(DISCLAIMER_STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
    setDisclaimerStatus('declined');
  };

  const handleOpenDisclaimerGate = () => {
    setDisclaimerStatus('pending');
  };

  // Blocking BCI Rule 36 Disclaimer Gate: nothing behind it is rendered until acknowledged
  if (disclaimerStatus !== 'agreed') {
    return (
      <DisclaimerGate
        status={disclaimerStatus}
        onAgree={handleAgree}
        onDecline={handleDecline}
        onReturnToDisclaimer={() => setDisclaimerStatus('pending')}
      />
    );
  }

  const renderPage = () => {
    const cleanPath = currentPath.length > 1 && currentPath.endsWith('/')
      ? currentPath.slice(0, -1)
      : currentPath;

    if (cleanPath === '/' || cleanPath === '') {
      return <HomePage onNavigate={navigate} />;
    }
    if (cleanPath === '/about') {
      return <AboutPage />;
    }
    if (cleanPath === '/partners') {
      return <PartnersPage />;
    }
    if (cleanPath === '/practice-areas') {
      return <PracticeAreasPage />;
    }
    if (cleanPath === '/insights') {
      return <InsightsPage onNavigate={navigate} />;
    }
    if (cleanPath.startsWith('/insights/')) {
      const slug = cleanPath.replace('/insights/', '');
      return <ArticlePage slug={slug} onNavigate={navigate} />;
    }
    if (cleanPath === '/careers') {
      return <CareersPage />;
    }
    if (cleanPath === '/contact') {
      return <ContactPage />;
    }
    if (cleanPath === '/privacy-policy') {
      return <PrivacyPolicyPage />;
    }
    if (cleanPath === '/terms-of-use') {
      return <TermsOfUsePage />;
    }
    return <NotFoundPage onNavigate={navigate} />;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-paper text-ink">
        <Header currentPath={currentPath} onNavigate={navigate} />
        <main id="main-content" className="flex-1 scroll-mt-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPath}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onAnimationComplete={() => {
                if (window.location.pathname === currentPath && window.location.hash) {
                  scrollToCurrentSection();
                }
              }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer onNavigate={navigate} onOpenDisclaimerGate={handleOpenDisclaimerGate} />
      </div>
    </MotionConfig>
  );
}
