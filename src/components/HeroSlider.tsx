import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Phone } from 'lucide-react';
import { BRAND_IMAGES, CONTACT_INFO } from '../data/brandexData';
import { ResilientImage } from './ResilientImage';

interface HeroSliderProps {
  onNavigate: (path: string, anchor?: string) => void;
}

interface HeroSlide {
  id: string;
  theme: 'light' | 'dark';
  image: string;
  alt: string;
  objectPosition: string;
  eyebrow: string;
  headline: string;
  description: string;
  primaryCta: { label: string; path: string; anchor?: string };
  secondaryCta: { label: string; type: 'phone' | 'route'; path?: string; anchor?: string };
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'ip-protection',
    theme: 'light',
    image: BRAND_IMAGES.heroSliderIp,
    alt: 'Brandex.pk intellectual property protection certificate, globe, gavel, shield, and scales',
    objectPosition: 'object-right lg:object-[72%_center]',
    eyebrow: 'Intellectual Property & Business Counsel · Since 2004',
    headline: 'Our Business is Empowering Your Brands & Securing your business.',
    description:
      'Brandex.pk’s vision is to create a world-class intellectual property system in Pakistan that fosters prosperity.',
    primaryCta: { label: 'Journal Check', path: '/', anchor: 'journal-check' },
    secondaryCta: { label: CONTACT_INFO.primaryPhone, type: 'phone' },
  },
  {
    id: 'journal-tracker',
    theme: 'dark',
    image: BRAND_IMAGES.hero,
    alt: 'Brandex.pk modern intellectual property consultancy office',
    objectPosition: 'object-center',
    eyebrow: 'Digital Publication & Filing Tools',
    headline: 'Check Trademarks & Track Every Filing Milestone.',
    description:
      'Verify publication details instantly through Journal Check and follow trademark or copyright progress across four clear stages.',
    primaryCta: { label: 'Status Tracker', path: '/', anchor: 'status-tracker' },
    secondaryCta: { label: 'Journal Check', type: 'route', path: '/', anchor: 'journal-check' },
  },
  {
    id: 'islamabad-global',
    theme: 'dark',
    image: BRAND_IMAGES.about,
    alt: 'Senior Brandex.pk legal advisors reviewing registration files',
    objectPosition: 'object-[center_22%]',
    eyebrow: 'Base Office · Islamabad & Global Branches',
    headline: 'Senior Legal Counsel Across Pakistan & China.',
    description:
      'Directed from our Islamabad Headquarters in Ghauri Garden with dedicated branches in Karachi, Lahore, Multan, Rawalpindi, and Xi’an.',
    primaryCta: { label: 'Explore Services', path: '/services' },
    secondaryCta: { label: 'Our Offices', type: 'route', path: '/contact' },
  },
];

const SLIDE_INTERVAL_MS = 7500;

export function HeroSlider({ onNavigate }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || prefersReduced) return;

    const timer = window.setInterval(goNext, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused, activeIndex, goNext]);

  const current = HERO_SLIDES[activeIndex];
  const isLight = current.theme === 'light';

  const handleAction = (path: string, anchor?: string) => {
    if (path === '/' && anchor) {
      const el = document.getElementById(anchor);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    onNavigate(path, anchor);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Brandex.pk highlights"
      className="relative overflow-hidden border-b border-[#e4dfef] bg-[#f4f5f8]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') goNext();
        if (e.key === 'ArrowLeft') goPrev();
      }}
    >
      {/* Layered full-bleed shifting background slides */}
      <div className="relative min-h-[500px] sm:min-h-[540px] lg:min-h-[600px] flex items-center">
        {HERO_SLIDES.map((slide, idx) => {
          const active = idx === activeIndex;
          const slideIsLight = slide.theme === 'light';

          return (
            <div
              key={slide.id}
              aria-hidden={!active}
              className={`absolute inset-0 transition-all duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                active
                  ? 'opacity-100 scale-100 translate-x-0 z-0'
                  : idx < activeIndex
                  ? 'opacity-0 scale-[1.03] -translate-x-4 pointer-events-none z-0'
                  : 'opacity-0 scale-[1.03] translate-x-4 pointer-events-none z-0'
              }`}
            >
              <ResilientImage
                src={slide.image}
                alt={slide.alt}
                className={`w-full h-full object-cover ${slide.objectPosition} ${
                  active ? 'animate-hero-shift' : ''
                }`}
                loading={idx === 0 ? 'eager' : 'lazy'}
                fetchPriority={idx === 0 ? 'high' : 'auto'}
              />

              {slideIsLight ? (
                <>
                  {/* Clean editorial scrim protecting left-side copy while letting the right 3D scene shine */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-[#f8f9fc]/96 via-[#f8f9fc]/82 via-42% to-transparent lg:from-[#f8f9fc]/92 lg:via-[#f8f9fc]/55 lg:via-38% lg:to-transparent"
                  />
                  {/* Extra soft mobile wash so copy stays effortless to read on narrow viewports */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#f8f9fc]/75 via-[#f8f9fc]/35 to-[#f8f9fc]/60 lg:hidden"
                  />
                  {/* Subtle bottom fade into the page */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/[0.06] to-transparent"
                  />
                </>
              ) : (
                <>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-[#181442]/94 via-[#181442]/76 via-48% to-[#181442]/28"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#181442]/70 via-transparent to-[#181442]/20"
                  />
                </>
              )}
            </div>
          );
        })}

        {/* Active Slide Foreground Copy */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
          <div
            key={current.id}
            className="max-w-xl animate-hero-line"
            aria-live={paused ? 'polite' : 'off'}
          >
            <p
              className={`font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] mb-4 ${
                isLight ? 'text-[#d94d00]' : 'text-[#ff9c66]'
              }`}
            >
              {current.eyebrow}
            </p>

            <h1
              className={`font-display text-3xl sm:text-4xl lg:text-[52px] leading-[1.1] tracking-tight ${
                isLight ? 'text-[#231e5c]' : 'text-white'
              }`}
            >
              {current.headline}
            </h1>

            <p
              className={`mt-5 text-base sm:text-lg leading-relaxed max-w-lg ${
                isLight ? 'text-[#3f3a54]' : 'text-white/85'
              }`}
            >
              {current.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  handleAction(current.primaryCta.path, current.primaryCta.anchor)
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#d94d00] hover:bg-[#bc4200] rounded-md whitespace-nowrap cursor-pointer bx-hover-glow"
              >
                <span>{current.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              {current.secondaryCta.type === 'phone' ? (
                <a
                  href={CONTACT_INFO.primaryTel}
                  className={`inline-flex items-center gap-2 px-3 py-3 text-sm font-semibold transition-colors whitespace-nowrap tabular-nums rounded-md ${
                    isLight
                      ? 'text-[#231e5c] hover:text-[#601fe4]'
                      : 'text-white/95 hover:text-[#ff9c66]'
                  }`}
                >
                  <Phone
                    className={`w-4 h-4 ${isLight ? 'text-[#d94d00]' : 'text-[#ff9c66]'}`}
                    aria-hidden="true"
                  />
                  <span>{current.secondaryCta.label}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    handleAction(
                      current.secondaryCta.path || '/',
                      current.secondaryCta.anchor
                    )
                  }
                  className={`inline-flex items-center justify-center px-5 py-3 text-sm font-semibold rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                    isLight
                      ? 'border-[#231e5c]/25 text-[#231e5c] bg-white/70 hover:bg-white'
                      : 'border-white/30 text-white hover:bg-white/10'
                  }`}
                >
                  {current.secondaryCta.label}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Slider Controls & Subtle Auto-Advance Indicator */}
        <div className="absolute inset-x-0 bottom-5 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div
            className="flex items-center gap-2.5"
            role="tablist"
            aria-label="Choose hero slide"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`Slide ${idx + 1}: ${slide.headline}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                    selected
                      ? 'w-9 bg-[#d94d00]'
                      : isLight
                      ? 'w-2.5 bg-[#231e5c]/25 hover:bg-[#231e5c]/50'
                      : 'w-2.5 bg-white/40 hover:bg-white/70'
                  }`}
                />
              );
            })}
            <span
              className={`ml-2 font-sans text-xs font-semibold tabular-nums ${
                isLight ? 'text-[#231e5c]/70' : 'text-white/75'
              }`}
            >
              0{activeIndex + 1} / 0{HERO_SLIDES.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous hero slide"
              className={`w-9 h-9 rounded-full inline-flex items-center justify-center border backdrop-blur-sm transition-colors duration-300 cursor-pointer ${
                isLight
                  ? 'bg-white/80 border-[#231e5c]/15 text-[#231e5c] hover:bg-[#231e5c] hover:text-white'
                  : 'bg-[#181442]/55 border-white/25 text-white hover:bg-white hover:text-[#231e5c]'
              }`}
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next hero slide"
              className={`w-9 h-9 rounded-full inline-flex items-center justify-center border backdrop-blur-sm transition-colors duration-300 cursor-pointer ${
                isLight
                  ? 'bg-white/80 border-[#231e5c]/15 text-[#231e5c] hover:bg-[#231e5c] hover:text-white'
                  : 'bg-[#181442]/55 border-white/25 text-white hover:bg-white hover:text-[#231e5c]'
              }`}
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Hairline progress bar at bottom edge */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-0 h-[3px] z-10 ${
            isLight ? 'bg-[#231e5c]/10' : 'bg-white/15'
          }`}
        >
          <div
            key={`${activeIndex}-${paused ? 'paused' : 'running'}`}
            className={`h-full bg-[#ff5b00] ${
              paused ? 'w-0' : 'animate-slide-progress'
            }`}
          />
        </div>
      </div>
    </section>
  );
}
