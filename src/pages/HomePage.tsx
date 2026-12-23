import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Copyright,
  FileBadge2,
  FolderOpen,
  Gem,
  Globe2,
  GraduationCap,
  Handshake,
  Lightbulb,
  Phone,
  Pill,
  Receipt,
  Rocket,
  Scale,
} from 'lucide-react';
import {
  ABOUT_PILLARS,
  BRAND_IMAGES,
  CLIENT_BRANDS,
  CONTACT_INFO,
  CORE_SERVICES,
  CULTURE_VALUES,
  FAQS,
  HERO_HIGHLIGHTS,
  MOTTO_VISION_MISSION,
  PARTNER_FIRMS,
  SPECIALIST_SERVICES,
  TEAM_MEMBERS,
  WHY_CHOOSE_ITEMS,
} from '../data/brandexData';
import { ResilientImage } from '../components/ResilientImage';
import { TrademarkSearchSection } from '../components/TrademarkSearchSection';
import { StatusTracker } from '../components/StatusTracker';
import { FaqAccordion } from '../components/FaqAccordion';
import { PlatformShowcase } from '../components/PlatformShowcase';
import { Reveal } from '../components/Reveal';

interface HomePageProps {
  onNavigate: (path: string, anchor?: string) => void;
  onRequestSearch: (prefillMessage: string) => void;
}

const SERVICE_ICONS = [Scale, Building2, Copyright, Pill, Receipt, FileBadge2];
const MVM_ICONS = [Lightbulb, Gem, Rocket];
const WHY_ICONS = [GraduationCap, Handshake, FolderOpen, Globe2, Award];

export function HomePage({ onNavigate, onRequestSearch }: HomePageProps) {
  const [brandOffset, setBrandOffset] = useState(0);
  const visibleBrandsCount = 5;
  const maxBrandOffset = Math.max(0, CLIENT_BRANDS.length - visibleBrandsCount);
  const visibleBrands = CLIENT_BRANDS.slice(
    brandOffset,
    brandOffset + visibleBrandsCount
  );

  return (
    <div>
      {/* 1. Hero Section — Split 2-Column with subtle staggered load animation */}
      <section className="relative bg-[#1a1647] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-12 py-12 sm:py-16 lg:py-0 lg:min-h-[540px]">
            <div className="lg:col-span-6 flex flex-col justify-center lg:py-18">
              <p
                className="font-sans text-sm font-medium text-[#ed791f] mb-4 animate-hero-line"
                style={{ animationDelay: '40ms' }}
              >
                Intellectual Property & Business Counsel · Since 2004
              </p>

              <h1
                className="font-display text-3xl sm:text-4xl lg:text-[50px] leading-[1.12] tracking-tight text-white max-w-xl animate-hero-line"
                style={{ animationDelay: '120ms' }}
              >
                Our Business is Empowering Your Brands & Securing your business.
              </h1>

              <p
                className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed max-w-lg animate-hero-line"
                style={{ animationDelay: '210ms' }}
              >
                Brandex.pk’s vision is to create a world-class intellectual property system in Pakistan that fosters prosperity.
              </p>

              <div
                className="mt-8 flex flex-wrap items-center gap-4 animate-hero-line"
                style={{ animationDelay: '300ms' }}
              >
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('journal-publication-check');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#ed791f] hover:bg-[#d96712] rounded-md whitespace-nowrap cursor-pointer bx-hover-glow"
                >
                  <span>Journal Publication Check</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </button>

                <a
                  href={CONTACT_INFO.primaryTel}
                  className="inline-flex items-center gap-2 px-3 py-3 text-sm font-medium text-white/90 hover:text-white transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#ed791f]" aria-hidden="true" />
                  <span>{CONTACT_INFO.primaryPhone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative lg:-mr-8 xl:-mr-16">
              <div className="relative h-64 sm:h-80 lg:h-full w-full overflow-hidden rounded-xl lg:rounded-none lg:rounded-bl-2xl animate-fade-up">
                <ResilientImage
                  src={BRAND_IMAGES.hero}
                  alt="Brandex.pk modern intellectual property consultancy office"
                  className="w-full h-full object-cover object-center animate-hero-drift"
                  loading="eager"
                  fetchPriority="high"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1a1647]/65 via-[#1a1647]/15 to-transparent lg:bg-gradient-to-r lg:from-[#1a1647]/70 lg:via-[#1a1647]/10 to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Live Journal Publication Check Widget — IMMEDIATELY UNDER HERO (per handover!) */}
      <Reveal variant="scale">
        <TrademarkSearchSection onRequestSearch={onRequestSearch} />
      </Reveal>

      {/* 3. About Business Section */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <Reveal variant="left" className="lg:col-span-5">
              <div className="h-72 sm:h-96 lg:h-full w-full overflow-hidden rounded-xl border border-[#e4dfef]">
                <ResilientImage
                  src={BRAND_IMAGES.about}
                  alt="Senior Brandex.pk legal advisors reviewing trademark documents"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            </Reveal>

            <Reveal variant="right" delay={80} className="lg:col-span-7 flex flex-col justify-center">
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-[#c4540c] mb-2">
                About Business
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[38px] text-[#231e5c] leading-tight">
                Our Business{' '}
                <span className="text-[#ed791f]">Empowering Your Brands</span>{' '}
                & Securing your business.
              </h2>
              <p className="mt-4 text-base text-[#49445a] leading-relaxed">
                Brandex.pk’s vision is to create a world-class intellectual property system in Pakistan that fosters prosperity. With over 20 years of senior expertise, we are committed to protecting our clients’ trademarks, copyrights, and business entities from infringement, enabling brands to establish and thrive confidently in Pakistan.
              </p>

              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {ABOUT_PILLARS.map((pillar) => (
                  <li
                    key={pillar}
                    className="flex items-start gap-2.5 text-sm font-medium text-[#231e5c] font-sans"
                  >
                    <Check
                      className="w-4 h-4 text-[#ed791f] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-[#e4dfef] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-sans text-xs text-[#5b5869]">
                    To Make Requests For Further Information
                  </p>
                  <a
                    href={CONTACT_INFO.primaryTel}
                    className="font-sans text-lg font-semibold text-[#ed791f] hover:text-[#231e5c] transition-colors tabular-nums"
                  >
                    {CONTACT_INFO.primaryPhone}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#ed791f] hover:bg-[#d96712] rounded-md transition-colors cursor-pointer self-start sm:self-auto"
                >
                  <span>More About Us</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>

          {/* 3-Column Trust Cards (matching screenshot layout) */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {HERO_HIGHLIGHTS.map((item, idx) => (
              <Reveal key={item.title} variant="up" delay={idx * 100}>
                <div className="h-full bg-white border border-[#e4dfef] hover:border-[#ed791f]/50 rounded-xl p-7 text-center shadow-[0_6px_18px_rgba(35,30,92,0.04)] bx-hover-lift">
                  <p className="font-display text-2xl text-[#231e5c] mb-2 tabular-nums">
                    {item.title}
                  </p>
                  <p className="text-sm text-[#5b5869] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Mock Trademark & Incorporation Status Tracker */}
      <Reveal variant="fade">
        <StatusTracker />
      </Reveal>

      {/* 4b. Interactive Site Functions Showcase Slider */}
      <Reveal variant="up">
        <PlatformShowcase onNavigate={onNavigate} />
      </Reveal>

      {/* 5. Comprehensive Services — Exact 3×2 Grid from Screenshot with Crisp Vector Icons */}
      <section className="bg-white py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal variant="up" className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] text-[#231e5c] leading-tight">
              Comprehensive{' '}
              <span className="text-[#ed791f]">services to empower</span>{' '}
              your business growth.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#49445a] leading-relaxed">
              At Brandex.pk, we offer a wide range of professional services designed to help your business grow and succeed. From trademark and company registration to copyright, patent, and NTN registration, our expert team ensures that your business complies with all legal requirements.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx] || Scale;
              return (
                <Reveal key={service.id} variant="up" delay={idx * 85}>
                  <article className="h-full bg-white border border-[#f15723]/75 hover:border-[#231e5c] rounded-xl p-7 flex flex-col items-center justify-between text-center shadow-[0_6px_20px_rgba(35,30,92,0.04)] bx-hover-lift group">
                    <div className="flex flex-col items-center">
                      <div className="w-14 h-14 rounded-full bg-[#f5f3fa] flex items-center justify-center mb-4 group-hover:bg-[#ed791f]/14 transition-colors duration-500">
                        <Icon
                          className="w-7 h-7 text-[#231e5c] group-hover:text-[#ed791f] group-hover:scale-105 transition-all duration-500"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="font-display text-xl text-[#f15723] mb-3 group-hover:text-[#231e5c] transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#49445a] leading-relaxed">
                        {service.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigate(`/services/${service.slug}`)}
                      className="mt-6 px-6 py-2.5 text-sm font-semibold text-white bg-[#f15723] hover:bg-[#d96712] rounded-md cursor-pointer whitespace-nowrap bx-hover-glow"
                    >
                      Read More
                    </button>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="px-7 py-3 text-sm font-semibold text-white bg-[#f15723] hover:bg-[#d96712] rounded-md shadow-[0_6px_16px_rgba(241,87,35,0.25)] cursor-pointer bx-hover-glow"
            >
              Our More Services
            </button>
          </div>

          {/* Specialist Service Links */}
          <div className="mt-12 pt-8 border-t border-[#e4dfef]">
            <p className="font-sans text-xs font-semibold uppercase tracking-wider text-[#564d70] text-center mb-5">
              Specialized Practices
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
              {SPECIALIST_SERVICES.map((spec) => (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => onNavigate(`/services/${spec.slug}`)}
                  className="py-3 border-b border-[#e4dfef] flex items-center justify-between gap-3 text-left group cursor-pointer"
                >
                  <span className="font-sans text-sm font-medium text-[#231e5c] group-hover:text-[#ed791f] transition-colors">
                    {spec.title}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 text-[#5b5869] group-hover:text-[#ed791f] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Dark Culture + Motto / Vision / Mission Split (Exact Screenshot Composition) */}
      <section className="bg-[#231e5c] text-white py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Stacked White Cards: MOTTO, VISION, MISSION */}
            <div className="lg:col-span-6 space-y-5">
              {MOTTO_VISION_MISSION.map((item, idx) => {
                const Icon = MVM_ICONS[idx] || Lightbulb;
                return (
                  <Reveal key={item.label} variant="left" delay={idx * 90}>
                    <div className="bg-white text-[#231e5c] rounded-xl p-6 flex items-start gap-5 shadow-[0_10px_28px_rgba(0,0,0,0.16)]">
                      <div className="w-12 h-12 rounded-lg bg-[#f5f3fa] flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6 text-[#f15723]" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-sans text-sm font-bold tracking-wide text-[#231e5c] mb-1">
                          {item.label}
                        </h3>
                        <p className="text-sm text-[#49445a] leading-relaxed">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            {/* Right Culture Statement & Quote */}
            <Reveal variant="right" delay={120} className="lg:col-span-6">
              <span className="inline-block font-sans text-xs font-semibold uppercase tracking-wider text-[#ed791f] mb-3">
                Our Culture
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-tight text-white">
                The <span className="text-[#f15723]">Foundation</span> of Our Success
              </h2>
              <p className="mt-5 text-base text-white/82 leading-relaxed">
                At Brandex.pk our culture is built on integrity, collaboration, and a commitment to excellence. We believe in fostering a supportive environment where innovation thrives, and our clients’ success is our top priority. Our team is dedicated to continuous learning and delivering the highest quality service with a focus on transparency and trust.
              </p>
              <blockquote className="mt-7 pt-6 border-t border-white/15">
                <p className="font-serif italic text-lg text-white leading-relaxed">
                  “Success in business isn’t just about what you achieve, but the legacy you build through integrity and dedication.”
                </p>
                <footer className="mt-2 font-sans text-xs font-semibold tracking-wider text-[#ed791f]">
                  — EHTSHAM SIDDIQUE
                </footer>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. Our Culture / Our Approach / Our Attitude 3-Card Row (Middle Card Orange-Framed) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CULTURE_VALUES.map((val, idx) => (
              <Reveal key={val.title} variant="up" delay={idx * 80}>
                <div
                  className={`h-full bg-white rounded-lg p-8 text-center transition-shadow duration-200 ${
                    idx === 1
                      ? 'border border-[#f15723] shadow-[0_10px_28px_rgba(241,87,35,0.08)]'
                      : 'border border-[#e4dfef] shadow-[0_6px_18px_rgba(35,30,92,0.04)]'
                  }`}
                >
                  <h3 className="font-display text-2xl text-[#f15723] mb-3">
                    {val.title}
                  </h3>
                  <p className="text-sm text-[#49445a] leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Why Choose Brandex.pk — Alternating Orange & Deep Purple Blocks (Exact Screenshot Match) */}
      <section className="bg-white pb-16 sm:pb-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal variant="up" className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-display text-3xl sm:text-4xl text-[#231e5c]">
              Why Choose <span className="text-[#f15723]">Brandex.pk</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#49445a] leading-relaxed">
              Discover the benefits of partnering with our expert team, dedicated to providing exceptional legal services tailored to your needs. We are committed to excellence, ensuring your legal journey is smooth and successful.
            </p>
          </Reveal>
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
          {/* Top Row: 3 Alternating Blocks */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
            {WHY_CHOOSE_ITEMS.slice(0, 3).map((item, idx) => {
              const Icon = WHY_ICONS[idx];
              const isPurple = idx === 1;
              return (
                <Reveal key={item.number} variant="scale" delay={idx * 70}>
                  <div
                    className={`h-full p-7 sm:p-8 flex items-start gap-4 text-white rounded-sm ${
                      isPurple ? 'bg-[#231e5c]' : 'bg-[#f15723]'
                    }`}
                  >
                    <Icon className="w-10 h-10 shrink-0 text-white/95 mt-1" aria-hidden="true" />
                    <div>
                      <h3 className="font-sans text-base font-bold tracking-wide text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-white/92 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Bottom Row: 2 Wide Alternating Blocks */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mt-2">
            {WHY_CHOOSE_ITEMS.slice(3, 5).map((item, idx) => {
              const Icon = WHY_ICONS[idx + 3];
              const isPurple = idx === 0;
              return (
                <Reveal key={item.number} variant="scale" delay={(idx + 3) * 70}>
                  <div
                    className={`h-full p-7 sm:p-8 flex items-start gap-4 text-white rounded-sm ${
                      isPurple ? 'bg-[#231e5c]' : 'bg-[#f15723]'
                    }`}
                  >
                    <Icon className="w-10 h-10 shrink-0 text-white/95 mt-1" aria-hidden="true" />
                    <div>
                      <h3 className="font-sans text-base font-bold tracking-wide text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-white/92 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Renowned Brands Carousel & Partners */}
      <section className="bg-[#f5f3fa]/65 border-y border-[#e4dfef] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal variant="up" className="text-center mb-10">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-[#231e5c]">
              Proud to Serve <span className="text-[#ed791f]">Renowned Brands</span> Globally
            </h2>
          </Reveal>

          {/* Accessible Brand Showcase Carousel */}
          <div className="flex items-center gap-3 sm:gap-5 mb-14">
            <button
              type="button"
              onClick={() => setBrandOffset((o) => Math.max(0, o - 1))}
              disabled={brandOffset === 0}
              aria-label="Previous brands"
              className="w-10 h-10 rounded-full border border-[#e4dfef] bg-white text-[#ed791f] hover:border-[#ed791f] disabled:opacity-40 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
              {visibleBrands.map((brand) => (
                <div
                  key={brand}
                  className="bg-white border border-[#e4dfef] rounded-lg px-4 py-5 flex items-center justify-center text-center min-h-[76px]"
                >
                  <span className="font-sans text-xs sm:text-sm font-semibold text-[#231e5c] leading-snug">
                    {brand}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setBrandOffset((o) => Math.min(maxBrandOffset, o + 1))
              }
              disabled={brandOffset >= maxBrandOffset}
              aria-label="Next brands"
              className="w-10 h-10 rounded-full border border-[#e4dfef] bg-white text-[#ed791f] hover:border-[#ed791f] disabled:opacity-40 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <Reveal variant="up" className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="font-display text-2xl sm:text-3xl text-[#231e5c]">
              Honored to Collaborate with{' '}
              <span className="text-[#ed791f]">Renowned Partners</span> Globally
            </h2>
            <p className="mt-2 text-sm text-[#5b5869]">
              At Brandex.pk, we take pride in our strong partnerships with industry-leading companies and trusted brands.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PARTNER_FIRMS.map((partner) => (
              <div
                key={partner.name}
                className="bg-white border border-[#e4dfef] rounded-lg p-5 text-center"
              >
                <p className="font-sans text-sm font-semibold text-[#231e5c]">
                  {partner.name}
                </p>
                <p className="text-xs text-[#5b5869] mt-1">{partner.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Experts Preview */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal variant="up">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-[#231e5c]">
              Meet The Experts Driving{' '}
              <span className="text-[#ed791f]">Brandex.pk’s</span> Success!
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5b5869] max-w-2xl mx-auto">
              At Brandex.pk, we are proud of our diverse and talented team of professionals who are dedicated to delivering exceptional results for our clients.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
            {TEAM_MEMBERS.slice(0, 6).map((member, idx) => (
              <Reveal key={member.name} variant="up" delay={idx * 60}>
                <div className="bg-[#f5f3fa]/70 border border-[#e4dfef] rounded-xl p-5 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#231e5c] text-white font-sans text-sm font-semibold flex items-center justify-center shrink-0">
                    {member.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-sans text-base font-semibold text-[#231e5c] truncate">
                      {member.name}
                    </h3>
                    <p className="text-xs text-[#5b5869] mt-0.5 truncate">
                      {member.note ? `${member.note} · ` : ''}
                      {member.city}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/team')}
            className="mt-9 px-7 py-3 text-sm font-semibold text-white bg-[#f15723] hover:bg-[#d96712] rounded-md transition-colors cursor-pointer"
          >
            View All Team Members
          </button>
        </div>
      </section>

      {/* 11. FAQ Section (matching screenshot layout with right-aligned orange-active accordion) */}
      <section className="bg-[#f5f3fa]/60 border-t border-[#e4dfef] py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal variant="up" className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-display text-3xl sm:text-4xl text-[#231e5c]">
              Have <span className="text-[#ed791f]">Questions?</span> We Have{' '}
              <span className="text-[#ed791f]">Answers!</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#49445a] leading-relaxed">
              We understand that you may have questions regarding our services. Explore our FAQ section for quick answers to common queries. If you need further assistance, feel free to reach out using our contact form—our team is here to help!
            </p>
          </Reveal>

          <div className="max-w-3xl mx-auto">
            <FaqAccordion items={FAQS.slice(0, 3)} defaultOpenIndex={0} />
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => onNavigate('/faq')}
                className="font-sans text-sm font-semibold text-[#c4540c] hover:text-[#231e5c] transition-colors cursor-pointer"
              >
                View All Frequently Asked Questions →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
