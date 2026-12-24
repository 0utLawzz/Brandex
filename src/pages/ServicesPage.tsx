import {
  ArrowRight,
  Building2,
  Check,
  Copyright,
  FlaskConical,
  Lightbulb,
  Phone,
  Receipt,
  ShieldCheck,
} from 'lucide-react';
import {
  CONTACT_INFO,
  CORE_SERVICES,
  SERVICES,
  SPECIALIST_SERVICES,
  type ServiceItem,
} from '../data/brandexData';
import { ResilientImage } from '../components/ResilientImage';
import { InquiryForm } from '../components/InquiryForm';
import { Reveal } from '../components/Reveal';
import { DynamicPageSections } from '../components/DynamicPageSections';

const SERVICE_ICONS: Record<string, typeof ShieldCheck> = {
  'trademark-registration': ShieldCheck,
  'company-registration': Building2,
  'copyright-registration': Copyright,
  'drug-registration': FlaskConical,
  'fbr-taxation-solution': Receipt,
  'patent-registration': Lightbulb,
};

interface ServicesOverviewProps {
  onNavigate: (path: string, anchor?: string) => void;
  extraServices?: ServiceItem[];
}

export function ServicesOverviewPage({ onNavigate, extraServices = [] }: ServicesOverviewProps) {
  const allCore = [...CORE_SERVICES, ...extraServices.filter((s) => s.category === 'core')];
  const allSpecialist = [...SPECIALIST_SERVICES, ...extraServices.filter((s) => s.category === 'specialist')];
  return (
    <div>
      <section className="bg-[#231e5c] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-white/70 mb-4 font-sans">
            <button type="button" onClick={() => onNavigate('/')} className="hover:text-white cursor-pointer">
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#ed791f]">Services</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight max-w-3xl">
            Intellectual property, incorporation, regulatory &amp; tax services.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            Every filing, registration, defense, and audit solution handled end-to-end by senior Pakistani and cross-border legal professionals.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 text-center max-w-3xl mx-auto">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#ed791f] mb-2">
              Core Practice Areas
            </p>
            <h2 className="font-display text-2xl sm:text-4xl text-[#231e5c] tracking-tight">
              Comprehensive <span className="text-[#f15723]">services to empower</span> your business growth.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5b5869] leading-relaxed">
              From trademark and company registration to copyright, patent, drug licensing, and NTN taxation, our team handles every compliance requirement under one roof.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allCore.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.slug] ?? ShieldCheck;
              return (
                <Reveal key={service.id} delay={idx * 60}>
                  <article
                    onClick={() => onNavigate(`/services/${service.slug}`)}
                    className="group h-full bg-white border-2 border-[#f15723]/80 hover:border-[#231e5c] rounded-xl p-6 sm:p-7 flex flex-col justify-between bx-hover-lift shadow-[0_8px_24px_rgba(35,30,92,0.06)] cursor-pointer text-center"
                  >
                    <div className="flex flex-col items-center">
                      <div className="w-14 h-14 rounded-xl bg-[#f5f3fa] border border-[#e4dfef] group-hover:bg-[#231e5c] flex items-center justify-center mb-4 transition-colors">
                        <Icon
                          className="w-7 h-7 text-[#f15723] group-hover:text-white transition-colors"
                          aria-hidden="true"
                        />
                      </div>
                      <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5b5869] mb-1.5 tabular-nums">
                        {service.number} · {service.authority}
                      </span>
                      <h3 className="font-display text-xl text-[#f15723] group-hover:text-[#231e5c] transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#5b5869] leading-relaxed">
                        {service.summary}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#e4dfef] flex flex-col items-center gap-3">
                      <span className="font-sans text-xs text-[#5b5869] tabular-nums">{service.timeline}</span>
                      <span className="font-sans text-sm font-semibold bg-[#f15723] group-hover:bg-[#231e5c] text-white px-5 py-2 rounded-lg inline-flex items-center gap-1.5 transition-colors whitespace-nowrap">
                        <span>Read More</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-16 pt-12 border-t border-[#e4dfef]">
            <Reveal className="mb-8">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#ed791f] mb-1.5">
                Specialist Counsel
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-[#231e5c] tracking-tight">
                Protection, Enforcement, Design &amp; Tax Advisory
              </h2>
            </Reveal>

            <div className="divide-y divide-[#e4dfef] border-y border-[#e4dfef]">
              {allSpecialist.map((service, idx) => (
                <Reveal key={service.id} delay={idx * 40}>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/services/${service.slug}`)}
                    className="w-full py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center text-left group cursor-pointer"
                  >
                    <span className="md:col-span-1 font-sans text-sm font-semibold text-[#ed791f] tabular-nums">
                      {service.number}.
                    </span>
                    <div className="md:col-span-4">
                      <h3 className="font-display text-lg text-[#231e5c] group-hover:text-[#f15723] transition-colors">
                        {service.title}
                      </h3>
                      <p className="font-sans text-xs text-[#5b5869]">{service.authority}</p>
                    </div>
                    <p className="md:col-span-5 text-sm text-[#5b5869] leading-relaxed">
                      {service.summary}
                    </p>
                    <div className="md:col-span-2 md:text-right">
                      <span className="font-sans inline-flex items-center gap-1 text-sm font-semibold text-[#231e5c] group-hover:text-[#ed791f] whitespace-nowrap transition-colors">
                        <span>View</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <DynamicPageSections page="services" onNavigate={onNavigate} />
    </div>
  );
}

interface ServiceDetailPageProps {
  service: ServiceItem;
  onNavigate: (path: string) => void;
  extraServices?: ServiceItem[];
}

export function ServiceDetailPage({ service, onNavigate, extraServices = [] }: ServiceDetailPageProps) {
  const allServices = [...SERVICES, ...extraServices];
  const otherServices = allServices.filter((s) => s.id !== service.id);

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-[#231e5c] text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-white/70 mb-4 font-sans">
            <button type="button" onClick={() => onNavigate('/')} className="hover:text-white cursor-pointer">
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button type="button" onClick={() => onNavigate('/services')} className="hover:text-white cursor-pointer">
              Services
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#ed791f]">{service.title}</span>
          </div>
          <div className="font-sans flex flex-wrap items-center gap-2 text-xs font-medium text-white/75 mb-3">
            <span className="text-[#ed791f] font-semibold tabular-nums">{service.number}.</span>
            <span>{service.authority}</span>
            <span aria-hidden="true">·</span>
            <span>{service.timeline}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight max-w-3xl">
            {service.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            {service.tagline}
          </p>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="bg-[#f5f3fa] py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Detail Body */}
            <div className="lg:col-span-8 space-y-10">
              {service.image && (
                <Reveal className="h-64 sm:h-80 w-full overflow-hidden rounded-xl border border-[#e4dfef] shadow-[0_8px_24px_rgba(35,30,92,0.06)]">
                  <ResilientImage
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </Reveal>
              )}

              <Reveal className="bg-white border border-[#e4dfef] rounded-xl p-6 sm:p-8 space-y-8 shadow-[0_8px_24px_rgba(35,30,92,0.05)]">
                <div>
                  <h2 className="font-display text-xl sm:text-2xl text-[#231e5c] mb-3">
                    Overview
                  </h2>
                  <p className="text-base text-[#5b5869] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {service.typesOrScopes && (
                  <div className="pt-6 border-t border-[#e4dfef]">
                    <h3 className="font-display text-lg text-[#231e5c] mb-3">
                      Covered Categories &amp; Scopes
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans">
                      {service.typesOrScopes.map((scope) => (
                        <li
                          key={scope}
                          className="flex items-start gap-2.5 text-sm text-[#231e5c] font-medium"
                        >
                          <Check className="w-4 h-4 text-[#ed791f] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{scope}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-6 border-t border-[#e4dfef]">
                  <h3 className="font-display text-lg text-[#231e5c] mb-3">
                    Key Requirements
                  </h3>
                  <ul className="space-y-2.5 font-sans">
                    {service.requirements.map((req) => (
                      <li key={req} className="flex items-start gap-2.5 text-sm text-[#5b5869]">
                        <Check className="w-4 h-4 text-[#231e5c] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-[#e4dfef]">
                  <h3 className="font-display text-lg text-[#231e5c] mb-5">
                    Filing Procedure
                  </h3>
                  <ol className="divide-y divide-[#e4dfef] border-y border-[#e4dfef]">
                    {service.procedure.map((step, idx) => (
                      <li
                        key={step.title}
                        className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
                      >
                        <span className="sm:col-span-2 font-sans text-xs font-semibold text-[#ed791f] tabular-nums uppercase tracking-[0.06em]">
                          Step 0{idx + 1}
                        </span>
                        <div className="sm:col-span-10">
                          <h4 className="font-display text-base text-[#231e5c]">
                            {step.title}
                          </h4>
                          <p className="mt-1 text-sm text-[#5b5869] leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>

              <Reveal>
                <InquiryForm
                  defaultService={service.title}
                  heading={`Request ${service.title}`}
                  subtitle="Submit your details for an attorney review, document checklist, and fee breakdown."
                  submitLabel="Submit Your Request"
                  sourcePage={`/services/${service.slug}`}
                  extraServices={extraServices.map((s) => s.title)}
                />
              </Reveal>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              <div className="bg-[#231e5c] text-white rounded-xl p-6 border-t-4 border-[#ed791f] shadow-[0_12px_28px_rgba(35,30,92,0.12)]">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#ed791f] mb-2">
                  Call Support
                </p>
                <h3 className="font-display text-xl mb-2">
                  Need direct legal guidance?
                </h3>
                <p className="text-sm text-white/80 leading-relaxed mb-5">
                  At Brandex.pk, we provide complete registration and compliance support across Pakistan and China.
                </p>
                <div className="space-y-2.5 text-sm font-sans">
                  <a
                    href={CONTACT_INFO.primaryTel}
                    className="flex items-center gap-2 font-semibold text-white hover:text-[#ed791f] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#ed791f]" aria-hidden="true" />
                    <span>{CONTACT_INFO.primaryPhone}</span>
                  </a>
                  <a
                    href={CONTACT_INFO.secondaryTel}
                    className="flex items-center gap-2 font-semibold text-white hover:text-[#ed791f] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#ed791f]" aria-hidden="true" />
                    <span>{CONTACT_INFO.secondaryPhone}</span>
                  </a>
                </div>
              </div>

              <div className="bg-white border border-[#e4dfef] rounded-xl p-6">
                <h3 className="font-display text-base text-[#231e5c] mb-3">
                  Other Services
                </h3>
                <nav className="divide-y divide-[#e4dfef] font-sans" aria-label="Other services">
                  {otherServices.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onNavigate(`/services/${item.slug}`)}
                      className="w-full py-2.5 flex items-center justify-between gap-2 text-left text-sm text-[#5b5869] hover:text-[#ed791f] transition-colors cursor-pointer"
                    >
                      <span className="truncate">{item.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  ))}
                </nav>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
