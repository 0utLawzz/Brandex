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

function getRouteMeta(path: string): { title: string; description: string } {
  if (path === '/about') {
    return {
      title: 'About Brandex.pk – IP & Business Counsel Since 2004',
      description:
        'Learn about Brandex.pk, our history, motto, vision, mission, and senior intellectual property team serving Pakistan and China since 2004.',
    };
  }
  if (path === '/services') {
    return {
      title: 'Services – Trademark, SECP, DRAP & FBR | Brandex.pk',
      description:
        'Explore Brandex.pk core and specialist services: trademark, copyright, patent, company incorporation, DRAP drug registration, and FBR tax advisory.',
    };
  }
  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '').replace(/\/$/, '');
    const matched = SERVICES.find((s) => s.slug === slug);
    if (matched) {
      return {
        title: `${matched.title} | Brandex.pk`,
        description: matched.summary.slice(0, 158),
      };
    }
  }
  if (path === '/team') {
    return {
      title: 'Our Team – IP Attorneys & Consultants | Brandex.pk',
      description:
        'Meet Brandex.pk lawyers, trademark specialists, and regional advisors operating across Islamabad, Lahore, Karachi, Multan, and China.',
    };
  }
  if (path === '/careers') {
    return {
      title: 'Careers – Join Brandex.pk Legal & IP Team',
      description:
        'Explore legal, IP, and corporate advisory career tracks at Brandex.pk. Send applications directly to info@brandex.pk (CC net2outlawzz@gmail.com).',
    };
  }
  if (path === '/faq') {
    return {
      title: 'Frequently Asked Questions | Brandex.pk',
      description:
        'Answers to common questions on trademark registration, company incorporation, copyright, patent, DRAP licensing, and FBR taxation in Pakistan.',
    };
  }
  if (path === '/contact') {
    return {
      title: 'Contact Brandex.pk – Islamabad Base Office & Branches',
      description:
        'Connect with our Islamabad Base Office (Headquarters) or regional branches in Karachi, Lahore, Multan, Rawalpindi, and Xi’an (China).',
    };
  }
  if (path === '/privacy-policy') {
    return {
      title: 'Privacy Policy | Brandex.pk',
      description:
        'Read how Brandex.pk collects, protects, and handles inquiry information across our website and advisory services.',
    };
  }
  if (path === '/terms-conditions') {
    return {
      title: 'Terms & Conditions | Brandex.pk',
      description:
        'Review the terms and conditions governing the use of Brandex.pk web resources, Journal 909 publication lookup, and legal service inquiries.',
    };
  }
  return {
    title: 'Brandex.pk – Trademark & Business Registration Experts',
    description:
      'Protect your brand with Brandex.pk. Check Trademark Journal 909, track filings, and register trademarks, SECP companies, patents, DRAP & FBR tax in Pakistan.',
  };
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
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

  useEffect(() => {
    const { title, description } = getRouteMeta(currentPath);
    document.title = title;
    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && typeof window !== 'undefined') {
      const origin = window.location.origin.includes('localhost')
        ? 'https://brandex.pk'
        : window.location.origin;
      canonical.setAttribute('href', `${origin}${window.location.pathname}${currentPath === '/' ? '' : `#${currentPath}`}`);
    }
  }, [currentPath]);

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
