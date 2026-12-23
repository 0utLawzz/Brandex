import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  FileSearch,
  ListChecks,
  ShieldCheck,
} from 'lucide-react';
import { BRAND_IMAGES } from '../data/brandexData';
import { ResilientImage } from './ResilientImage';

interface PlatformShowcaseProps {
  onNavigate: (path: string, anchor?: string) => void;
}

interface SlideItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  path: string;
  anchor?: string;
  image: string;
  alt: string;
  icon: typeof FileSearch;
}

const SLIDES: SlideItem[] = [
  {
    id: 'journal-check',
    eyebrow: '01 · Live Publication Utility',
    title: 'Journal Publication Check (Journal 909)',
    description:
      'Enter an exact numeric trademark application ID (4–12 digits) to inspect Trademark Journal 909 publication details, Nice class, page references, and verified IPO Pakistan PDF links.',
    bullets: [
      'Direct read-only Journal 909 lookup',
      'Strict https://ipo.gov.pk PDF link validation',
      'Integrated Nice Classes & IPO Fee estimator',
    ],
    ctaLabel: 'Open Journal Check',
    path: '/',
    anchor: 'journal-publication-check',
    image: BRAND_IMAGES.trademark,
    alt: 'Trademark Journal 909 review desk',
    icon: FileSearch,
  },
  {
    id: 'status-tracker',
    eyebrow: '02 · Milestone Tracking Preview',
    title: 'Application Status Tracker',
    description:
      'Preview trademark and company incorporation progress across five filing stages—from initial intake and examination through publication and final certificate issuance.',
    bullets: [
      'Animated 5-step progress visualization',
      'Sample trademark & SECP incorporation IDs',
      'Clear preview/sample data labeling',
    ],
    ctaLabel: 'Try Status Tracker',
    path: '/',
    anchor: 'status-tracker',
    image: BRAND_IMAGES.corporate,
    alt: 'Corporate incorporation milestone checklist',
    icon: ListChecks,
  },
  {
    id: 'ip-corporate',
    eyebrow: '03 · End-to-End Counsel',
    title: 'Trademark, SECP, DRAP & FBR Services',
    description:
      'Comprehensive legal registration, protection, enforcement, and tax compliance handled under one roof by experienced Pakistani and international professionals.',
    bullets: [
      '6 core practices & specialist enforcement desk',
      'Step-by-step filing procedures & timelines',
      'Test-mode inquiry forms with WhatsApp/email handoff',
    ],
    ctaLabel: 'Explore All Services',
    path: '/services',
    image: BRAND_IMAGES.about,
    alt: 'Brandex.pk senior IP and corporate advisors',
    icon: ShieldCheck,
  },
  {
    id: 'islamabad-hq',
    eyebrow: '04 · Base Office & Global Network',
    title: 'Islamabad Headquarters & Regional Branches',
    description:
      'Directed from our Base Office in Ghauri Garden, Islamabad, connecting local branch offices in Karachi, Lahore, Multan, Rawalpindi, and Xi’an (China).',
    bullets: [
      'Islamabad HQ with direct map & WhatsApp links',
      '5 regional & international branch offices',
      'Xi’an China desk with dedicated WeChat contact',
    ],
    ctaLabel: 'View Offices',
    path: '/contact',
    image: BRAND_IMAGES.culture,
    alt: 'Brandex.pk Islamabad headquarters collaboration',
    icon: Building2,
  },
];

export function PlatformShowcase({ onNavigate }: PlatformShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = SLIDES[activeIndex];
  const Icon = current.icon;

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % SLIDES.length);

  return (
    <section
      aria-label="Platform Functions Presentation"
      className="bg-[#f5f3fa]/65 py-16 sm:py-22 border-y border-[#e4dfef]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div className="max-w-2xl">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#ed791f] mb-2">
              How Brandex.pk Works
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#231e5c] leading-tight">
              A guided tour of our <span className="text-[#ed791f]">digital &amp; legal</span> tools.
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-full border border-[#e4dfef] bg-white text-[#231e5c] hover:bg-[#231e5c] hover:text-white hover:border-[#231e5c] inline-flex items-center justify-center transition-colors duration-300 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="w-10 h-10 rounded-full border border-[#e4dfef] bg-white text-[#231e5c] hover:bg-[#231e5c] hover:text-white hover:border-[#231e5c] inline-flex items-center justify-center transition-colors duration-300 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Slide Stage */}
        <div className="bg-white border border-[#e4dfef] rounded-2xl overflow-hidden shadow-[0_20px_50px_-24px_rgba(35,30,92,0.18)] grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] lg:min-h-[400px] overflow-hidden bg-[#1a1647]">
            <ResilientImage
              key={current.id}
              src={current.image}
              alt={current.alt}
              className="w-full h-full object-cover animate-journal-reveal"
              loading="lazy"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-tr from-[#1a1647]/70 via-[#1a1647]/20 to-transparent"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1a1647]/80 backdrop-blur-sm border border-white/15 font-sans text-xs font-medium">
                <Icon className="w-3.5 h-3.5 text-[#ed791f]" aria-hidden="true" />
                <span>{current.eyebrow}</span>
              </div>
              <span className="font-sans text-xs font-semibold tabular-nums text-white/90 bg-[#1a1647]/70 px-2.5 py-1 rounded-full">
                0{activeIndex + 1} / 0{SLIDES.length}
              </span>
            </div>
          </div>

          <div
            key={`copy-${current.id}`}
            className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between animate-journal-reveal"
          >
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#ed791f] mb-2">
                {current.eyebrow}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#231e5c] leading-snug">
                {current.title}
              </h3>
              <p className="mt-4 text-sm sm:text-base text-[#49445a] leading-relaxed">
                {current.description}
              </p>

              <ul className="mt-6 space-y-2.5 font-sans text-sm text-[#231e5c]">
                {current.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[#ed791f] mt-2 shrink-0"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[#e4dfef] flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onNavigate(current.path, current.anchor)}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#231e5c] hover:bg-[#ed791f] rounded-lg transition-colors duration-300 cursor-pointer bx-hover-glow"
              >
                <span>{current.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              {/* Accessible slide dots */}
              <div className="flex items-center gap-2" role="tablist" aria-label="Presentation slides">
                {SLIDES.map((s, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-label={`Show slide ${idx + 1}: ${s.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                        selected
                          ? 'w-7 bg-[#ed791f]'
                          : 'w-2 bg-[#c9c3da] hover:bg-[#231e5c]/50'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
