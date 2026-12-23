import { useEffect, useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesOverviewPage, ServiceDetailPage } from './pages/ServicesPage';
import { TeamPage } from './pages/TeamPage';
import {
  CareersPage,
  ContactPage,
  FaqPage,
  LegalPage,
} from './pages/CareersContactPages';
import { SERVICES } from './data/brandexData';

function readHashPath(): string {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '') return '/';
  return raw.startsWith('/') ? raw : `/${raw}`;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => readHashPath());
  const [prefillMessage, setPrefillMessage] = useState<string>('');

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPath(readHashPath());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((path: string, anchor?: string) => {
    const normalized = path.startsWith('/') ? path : `/${path}`;
    if (window.location.hash !== `#${normalized}`) {
      window.location.hash = normalized;
    }
    setCurrentPath(normalized);

    if (anchor) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(anchor);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 60);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleRequestSearch = useCallback(
    (message: string) => {
      setPrefillMessage(message);
      navigate('/contact');
    },
    [navigate]
  );

  const renderPage = () => {
    if (currentPath === '/' || currentPath === '/home') {
      return (
        <HomePage
          onNavigate={navigate}
          onRequestSearch={handleRequestSearch}
        />
      );
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/services') {
      return <ServicesOverviewPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '').replace(/\/$/, '');
      const matched = SERVICES.find((s) => s.slug === slug);
      if (matched) {
        return <ServiceDetailPage service={matched} onNavigate={navigate} />;
      }
      return <ServicesOverviewPage onNavigate={navigate} />;
    }
    if (currentPath === '/team') {
      return <TeamPage onNavigate={navigate} />;
    }
    if (currentPath === '/careers') {
      return <CareersPage onNavigate={navigate} />;
    }
    if (currentPath === '/contact') {
      return (
        <ContactPage
          onNavigate={navigate}
          prefillMessage={prefillMessage}
        />
      );
    }
    if (currentPath === '/faq') {
      return <FaqPage onNavigate={navigate} />;
    }
    if (currentPath === '/privacy-policy') {
      return <LegalPage type="privacy" onNavigate={navigate} />;
    }
    if (currentPath === '/terms-conditions') {
      return <LegalPage type="terms" onNavigate={navigate} />;
    }
    return (
      <HomePage
        onNavigate={navigate}
        onRequestSearch={handleRequestSearch}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#231e5c]">
      <Header currentPath={currentPath} onNavigate={navigate} />
      <main className="flex-1 w-full">{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
