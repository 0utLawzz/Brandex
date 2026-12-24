import { ArrowRight, Check, Gem, Lightbulb, Rocket } from 'lucide-react';
import {
  ABOUT_PILLARS,
  BRAND_IMAGES,
  CULTURE_VALUES,
  HERO_HIGHLIGHTS,
  MOTTO_VISION_MISSION,
  OUR_HISTORY,
  WHY_CHOOSE_ITEMS,
} from '../data/brandexData';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';
import { DynamicPageSections } from '../components/DynamicPageSections';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

const MVM_ICONS = [Lightbulb, Gem, Rocket];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      <section className="bg-[#1a1647] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-up">
          <div className="flex items-center gap-2 font-sans text-xs text-white/65 mb-4">
            <button type="button" onClick={() => onNavigate('/')} className="hover:text-white cursor-pointer">
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#ed791f]">About Us</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-tight max-w-3xl">
            Your Trusted Partner in Registration & Compliance
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            Established in 2004, Brandex.pk delivers intellectual property protection, company registration, copyright, patent, regulatory, and tax services across Pakistan and China.
          </p>
        </div>
      </section>

      {/* About Business Split */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <Reveal variant="left" className="lg:col-span-6 flex flex-col justify-center">
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-[#c4540c] mb-2">
                About Business
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[36px] text-[#231e5c] leading-tight">
                Our business is taking care of your business.
              </h2>
              <p className="mt-4 text-base text-[#49445a] leading-relaxed">
                Brandex.pk’s vision is to create a world-class intellectual property system in Pakistan that fosters prosperity. With over 20 years of senior expertise, we are committed to protecting our clients’ trademarks, copyrights, and business entities from infringement, enabling brands to establish and thrive confidently in Pakistan.
              </p>
              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ABOUT_PILLARS.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm font-medium text-[#231e5c] font-sans">
                    <Check className="w-4 h-4 text-[#ed791f] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="mt-8 inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#ed791f] hover:bg-[#d96712] rounded-md transition-colors cursor-pointer self-start"
              >
                <span>Our Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </Reveal>

            <Reveal variant="right" delay={90} className="lg:col-span-6">
              <div className="h-72 sm:h-96 lg:h-full rounded-xl overflow-hidden border border-[#e4dfef]">
                <ResilientImage
                  src={BRAND_IMAGES.about}
                  alt="Brandex.pk senior legal team"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {HERO_HIGHLIGHTS.map((item, idx) => (
              <Reveal key={item.title} variant="up" delay={idx * 80}>
                <div className="bg-white border border-[#e4dfef] rounded-xl p-7 text-center">
                  <p className="font-display text-2xl text-[#231e5c] mb-2 tabular-nums">{item.title}</p>
                  <p className="text-sm text-[#5b5869] leading-relaxed">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our History Card — Exact Screenshot Composition */}
      <section className="bg-[#f5f3fa] py-16 sm:py-20 border-y border-[#e4dfef]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal variant="scale">
            <div className="bg-[#fef2ec] border border-[#f15723]/15 rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <div className="h-64 sm:h-72 rounded-xl overflow-hidden shadow-[0_12px_28px_rgba(35,30,92,0.12)]">
                  <ResilientImage
                    src={BRAND_IMAGES.culture}
                    alt="Brandex.pk team history and collaboration"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-7 bg-white rounded-xl p-6 sm:p-8 shadow-[0_10px_28px_rgba(35,30,92,0.08)]">
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-[#c4540c] mb-2">
                  Our History
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-[#231e5c] mb-4">
                  Never fail, <span className="text-[#ed791f]">learn from</span> the experts.
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#49445a] leading-relaxed">
                  {OUR_HISTORY.paragraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Culture / Foundation + Motto/Vision/Mission Layout matching About Screenshot */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-14">
            <Reveal variant="left" className="lg:col-span-5">
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-[#c4540c] mb-2">
                Our Culture
              </p>
              <h2 className="font-display text-3xl text-[#231e5c] mb-4">
                The <span className="text-[#ed791f]">Foundation Of</span> Our Success
              </h2>
              <p className="text-sm sm:text-base text-[#49445a] leading-relaxed">
                At Brandex.pk, our culture is built on integrity, collaboration, and a commitment to excellence. We believe in fostering a supportive environment where innovation thrives, and our clients’ success is our top priority.
              </p>
              <blockquote className="mt-5 text-sm italic text-[#231e5c]">
                “Success in business isn’t just about what you achieve, but the legacy you build through integrity and dedication.” — <strong className="font-sans not-italic">EHTSHAM SIDDIQUE</strong>
              </blockquote>
            </Reveal>

            <div className="lg:col-span-7 space-y-4">
              {MOTTO_VISION_MISSION.slice(0, 1).map((m) => {
                const Icon = MVM_ICONS[0];
                return (
                  <div key={m.label} className="bg-white border border-[#e4dfef] rounded-xl p-6 flex items-start gap-4 shadow-[0_6px_18px_rgba(35,30,92,0.05)]">
                    <div className="w-11 h-11 rounded-lg bg-[#f5f3fa] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#f15723]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-sans text-sm font-bold text-[#231e5c]">{m.label}</h3>
                      <p className="text-sm text-[#49445a] mt-1 leading-relaxed">{m.text}</p>
                    </div>
                  </div>
                );
              })}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {MOTTO_VISION_MISSION.slice(1).map((m, idx) => {
                  const Icon = MVM_ICONS[idx + 1];
                  return (
                    <div key={m.label} className="bg-white border border-[#e4dfef] rounded-xl p-6 flex items-start gap-4 shadow-[0_6px_18px_rgba(35,30,92,0.05)]">
                      <div className="w-11 h-11 rounded-lg bg-[#f5f3fa] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-[#f15723]" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-sans text-sm font-bold text-[#231e5c]">{m.label}</h3>
                        <p className="text-sm text-[#49445a] mt-1 leading-relaxed">{m.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {CULTURE_VALUES.map((v, idx) => (
              <div
                key={v.title}
                className={`p-7 rounded-lg text-center border ${
                  idx === 1 ? 'border-[#f15723]' : 'border-[#e4dfef]'
                } bg-white`}
              >
                <h3 className="font-display text-xl text-[#f15723] mb-2">{v.title}</h3>
                <p className="text-sm text-[#49445a] leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>

          {/* Why Choose summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <div
                key={item.number}
                className={`p-6 text-white rounded-sm ${
                  idx === 1 || idx === 3 ? 'bg-[#231e5c]' : 'bg-[#f15723]'
                } ${idx === 4 ? 'md:col-span-2 lg:col-span-2' : ''}`}
              >
                <h3 className="font-sans text-sm font-bold tracking-wide mb-1.5">{item.title}</h3>
                <p className="text-xs sm:text-sm text-white/92 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DynamicPageSections page="about" onNavigate={onNavigate} />
    </div>
  );
}
