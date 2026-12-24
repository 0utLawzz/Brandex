import { Building2, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BRAND_IMAGES,
  CAREERS_TRACKS,
  CONTACT_INFO,
  CULTURE_VALUES,
  FAQS,
  OFFICES,
} from '../data/brandexData';
import { InquiryForm } from '../components/InquiryForm';
import { FaqAccordion } from '../components/FaqAccordion';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';
import { DynamicPageSections } from '../components/DynamicPageSections';

interface NavProps {
  onNavigate: (path: string, anchor?: string) => void;
}

export function CareersPage({ onNavigate }: NavProps) {
  return (
    <div>
      <section className="bg-[#1a1647] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-up">
          <div className="flex items-center gap-2 font-sans text-xs text-white/65 mb-4">
            <button type="button" onClick={() => onNavigate('/')} className="hover:text-white cursor-pointer">
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#ed791f]">Careers</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-tight max-w-3xl">
            Connect with Us and Let’s Discuss Your Future with Brandex.pk
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            Brandex.pk provides a dynamic and supportive work environment that encourages our entire team to excel and perform at their best potential.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Exact 3-column divided Careers grid from screenshot */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-[#e4dfef] mb-16">
            {CAREERS_TRACKS.map((track, idx) => (
              <Reveal key={track.title} variant="up" delay={idx * 90}>
                <div className="px-4 sm:px-8 text-center flex flex-col justify-between h-full">
                  <div>
                    <h2 className="font-display text-2xl text-[#f15723] mb-4">
                      {track.title}
                    </h2>
                    <p className="text-sm text-[#49445a] leading-relaxed">
                      {track.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 text-xs">
                    <p className="font-sans text-[#f15723] font-medium">
                      Send your resume at:
                    </p>
                    <a
                      href={CONTACT_INFO.emailHref}
                      className="font-sans font-semibold text-[#231e5c] hover:text-[#ed791f] transition-colors"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {CULTURE_VALUES.map((c, idx) => (
              <div
                key={c.title}
                className={`p-7 rounded-lg text-center border bg-white ${
                  idx === 1 ? 'border-[#f15723]' : 'border-[#e4dfef]'
                }`}
              >
                <h3 className="font-display text-xl text-[#f15723] mb-2">{c.title}</h3>
                <p className="text-sm text-[#49445a] leading-relaxed">{c.description}</p>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto">
            <InquiryForm
              defaultService="Careers / Internship"
              heading="Career Inquiry"
              subtitle="Submit your inquiry directly to our team inbox—or email your CV to info@brandex.pk (CC: net2outlawzz@gmail.com)."
              submitLabel="Submit Inquiry"
              sourcePage="/careers"
            />
          </div>
        </div>
      </section>

      <DynamicPageSections page="careers" onNavigate={onNavigate} />
    </div>
  );
}

interface ContactPageProps {
  onNavigate: (path: string, anchor?: string) => void;
  prefillMessage?: string;
  extraServices?: string[];
}

export function ContactPage({ onNavigate, prefillMessage = '', extraServices = [] }: ContactPageProps) {
  return (
    <div>
      <section className="bg-[#1a1647] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-up">
          <div className="flex items-center gap-2 font-sans text-xs text-white/65 mb-4">
            <button type="button" onClick={() => onNavigate('/')} className="hover:text-white cursor-pointer">
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#ed791f]">Contact Us</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-tight max-w-3xl">
            Reach us, and let’s talk about your project.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            Get in touch with us for personalized solutions and expert assistance across Pakistan and China.
          </p>
        </div>
      </section>

      <section className="bg-[#f5f3fa]/55 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Base Office / Headquarters (Islamabad) */}
          {(() => {
            const baseOffice = OFFICES.find((o) => o.isHeadOffice) ?? OFFICES[0];
            const branchOffices = OFFICES.filter((o) => o.city !== baseOffice.city);
            return (
              <>
                <Reveal variant="scale" className="mb-12">
                  <div className="relative overflow-hidden bg-[#231e5c] text-white rounded-2xl border-2 border-[#ed791f]/80 shadow-[0_24px_60px_-20px_rgba(35,30,92,0.38)] p-8 sm:p-10 lg:p-12 bx-hover-lift">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#ed791f]/12 blur-3xl"
                    />
                    <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                      <div className="lg:col-span-7 space-y-4">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ed791f]/18 border border-[#ed791f]/45 text-[#ffb776] font-sans text-xs font-semibold uppercase tracking-[0.12em]">
                          <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Base Office · Headquarters</span>
                        </div>

                        <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-tight text-white">
                          <span className="text-[#ed791f]">{baseOffice.city}</span> Office ({baseOffice.country})
                        </h2>

                        <p className="text-base sm:text-lg text-white/82 leading-relaxed max-w-2xl flex items-start gap-2.5">
                          <MapPin className="w-5 h-5 text-[#ed791f] shrink-0 mt-1" aria-hidden="true" />
                          <span>{baseOffice.address}</span>
                        </p>

                        <p className="text-sm text-white/65 leading-relaxed max-w-2xl">
                          Primary operational headquarters coordinating trademark filings, SECP incorporations, IPO representation, and cross-border counsel across all Brandex.pk branches.
                        </p>
                      </div>

                      <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-8 space-y-4">
                        <div className="space-y-2.5 font-sans text-sm">
                          {baseOffice.phone && (
                            <a
                              href={`tel:${baseOffice.phone.replace(/[^+\d]/g, '')}`}
                              className="flex items-center gap-3 text-white/90 hover:text-[#ed791f] transition-colors tabular-nums"
                            >
                              <Phone className="w-4 h-4 text-[#ed791f] shrink-0" aria-hidden="true" />
                              <span className="font-semibold">{baseOffice.phone}</span>
                            </a>
                          )}
                          <a
                            href={CONTACT_INFO.primaryTel}
                            className="flex items-center gap-3 text-white/90 hover:text-[#ed791f] transition-colors tabular-nums"
                          >
                            <Phone className="w-4 h-4 text-[#ed791f] shrink-0" aria-hidden="true" />
                            <span>{CONTACT_INFO.primaryPhone}</span>
                          </a>
                          {baseOffice.email && (
                            <a
                              href={CONTACT_INFO.emailHref}
                              className="flex items-center gap-3 text-white/90 hover:text-[#ed791f] transition-colors"
                            >
                              <Mail className="w-4 h-4 text-[#ed791f] shrink-0" aria-hidden="true" />
                              <span>{baseOffice.email}</span>
                            </a>
                          )}
                        </div>

                        <div className="pt-2 flex flex-wrap gap-3">
                          <a
                            href={baseOffice.mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider text-white bg-[#ed791f] hover:bg-[#d96712] rounded-lg transition-colors bx-hover-glow"
                          >
                            <span>VIEW LOCATION MAP</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                          <a
                            href={CONTACT_INFO.whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider text-white border border-white/25 hover:border-[#ed791f] hover:text-[#ed791f] rounded-lg transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>WHATSAPP HQ</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>

                {/* Normal Branch Offices */}
                <Reveal className="mb-7">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#e4dfef] pb-4">
                    <div>
                      <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#ed791f] mb-1">
                        Regional &amp; International Presence
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl text-[#231e5c]">
                        Branch Offices
                      </h2>
                    </div>
                    <p className="font-sans text-xs text-[#5b5869]">
                      Local client support desks across Pakistan &amp; China
                    </p>
                  </div>
                </Reveal>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
                  {branchOffices.map((office, idx) => (
                    <Reveal key={office.city} variant="up" delay={idx * 75}>
                      <div className="h-full bg-white border border-[#e4dfef] hover:border-[#231e5c]/35 rounded-xl p-7 text-center flex flex-col justify-between shadow-[0_6px_18px_rgba(35,30,92,0.04)] bx-hover-lift">
                        <div>
                          <span className="inline-block font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5b5869] bg-[#f5f3fa] border border-[#e4dfef] px-2.5 py-1 rounded-full mb-3">
                            Branch Office
                          </span>
                          <h3 className="font-display text-2xl text-[#231e5c] mb-2">
                            <span className="text-[#f15723]">{office.city}</span> ({office.country})
                          </h3>
                          <p className="text-sm text-[#49445a] leading-relaxed">
                            {office.address}
                          </p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-[#e4dfef] space-y-1.5 text-xs font-sans">
                          {office.phone && (
                            <p className="text-[#49445a] tabular-nums">
                              Phone:{' '}
                              <a
                                href={`tel:${office.phone.replace(/[^+\d]/g, '')}`}
                                className="font-medium text-[#f15723] hover:text-[#231e5c] transition-colors"
                              >
                                {office.phone}
                              </a>
                            </p>
                          )}
                          {office.email && (
                            <p className="text-[#49445a]">
                              Mail:{' '}
                              <a
                                href={CONTACT_INFO.emailHref}
                                className="font-medium text-[#f15723] hover:text-[#231e5c] transition-colors"
                              >
                                {office.email}
                              </a>
                            </p>
                          )}
                          {office.wechat && (
                            <p className="text-[#49445a] tabular-nums">
                              WeChat:{' '}
                              <span className="font-semibold text-[#f15723]">
                                {office.wechat}
                              </span>
                            </p>
                          )}

                          <div className="pt-3">
                            <a
                              href={office.mapUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-[11px] font-semibold tracking-wide text-[#c4540c] border border-[#ed791f] hover:bg-[#ed791f] hover:text-white rounded-md transition-colors duration-300"
                            >
                              <span>VIEW LOCATION MAP</span>
                              <ExternalLink className="w-3 h-3" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </>
            );
          })()}

          {/* Say Hello! Split Card + Preview Form */}
          <Reveal variant="scale">
            <div className="bg-white border border-[#e4dfef] rounded-2xl overflow-hidden shadow-[0_12px_28px_rgba(35,30,92,0.06)] grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative min-h-[260px]">
                <ResilientImage
                  src={BRAND_IMAGES.hero}
                  alt="Brandex.pk consultation desk"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#1a1647]/72 p-8 flex flex-col justify-end text-white">
                  <h2 className="font-display text-3xl mb-3">
                    Say <span className="text-[#ed791f]">Hello!</span>
                  </h2>
                  <div className="space-y-2.5 text-sm">
                    <a href={CONTACT_INFO.primaryTel} className="flex items-center gap-2.5 hover:text-[#ed791f] tabular-nums">
                      <Phone className="w-4 h-4 text-[#ed791f]" aria-hidden="true" />
                      <span>{CONTACT_INFO.primaryPhone}</span>
                    </a>
                    <a href={CONTACT_INFO.secondaryTel} className="flex items-center gap-2.5 hover:text-[#ed791f] tabular-nums">
                      <Phone className="w-4 h-4 text-[#ed791f]" aria-hidden="true" />
                      <span>{CONTACT_INFO.secondaryPhone}</span>
                    </a>
                    <a href={CONTACT_INFO.emailHref} className="flex items-center gap-2.5 hover:text-[#ed791f]">
                      <Mail className="w-4 h-4 text-[#ed791f]" aria-hidden="true" />
                      <span>{CONTACT_INFO.email}</span>
                    </a>
                    <a
                      href={CONTACT_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-3 px-4 py-2 text-xs font-semibold bg-[#ed791f] hover:bg-[#d96712] text-white rounded-md transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>WhatsApp Support</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 p-2 sm:p-4">
                <InquiryForm
                  defaultMessage={prefillMessage}
                  heading="Send Us a Message"
                  subtitle="Your message is saved securely to our internal staff inbox, with instant WhatsApp or email copy options."
                  sourcePage="/contact"
                  extraServices={extraServices}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <DynamicPageSections page="contact" onNavigate={onNavigate} />
    </div>
  );
}

export function FaqPage({ onNavigate }: NavProps) {
  return (
    <div>
      <section className="bg-[#1a1647] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-up">
          <div className="flex items-center gap-2 font-sans text-xs text-white/65 mb-4">
            <button type="button" onClick={() => onNavigate('/')} className="hover:text-white cursor-pointer">
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#ed791f]">FAQs</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-tight max-w-3xl">
            Frequently Asked Questions
          </h1>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Dark left card matching screenshot */}
            <Reveal variant="left" className="lg:col-span-4">
              <div className="bg-[#231e5c] text-white rounded-xl p-8 shadow-[0_12px_28px_rgba(35,30,92,0.14)]">
                <h2 className="font-display text-3xl leading-tight mb-4">
                  Frequently <span className="text-[#ed791f]">Asked</span> Questions
                </h2>
                <p className="text-sm text-white/80 leading-relaxed mb-6">
                  We understand that you may have questions regarding our services. Explore our FAQ section for quick answers to common queries. If you need further assistance, feel free to reach out—our team is here to help!
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#f15723] hover:bg-[#d96712] rounded-md transition-colors cursor-pointer"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Contact Us</span>
                </button>
              </div>
            </Reveal>

            <Reveal variant="right" delay={80} className="lg:col-span-8">
              <FaqAccordion items={FAQS} defaultOpenIndex={0} />
            </Reveal>
          </div>

          {/* Bottom centered CTA matching screenshot */}
          <Reveal variant="up" className="mt-16 py-12 px-6 bg-[#f5f3fa] border border-[#e4dfef] rounded-2xl text-center">
            <h2 className="font-display text-2xl sm:text-3xl text-[#231e5c] mb-3">
              Still confused and want to ask further?
            </h2>
            <p className="text-sm text-[#49445a] max-w-lg mx-auto mb-6">
              We understand that you may have questions regarding our services. Reach out to our legal desk for clear, direct guidance.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#f15723] hover:bg-[#d96712] rounded-md transition-colors cursor-pointer"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Contact Us</span>
            </button>
          </Reveal>
        </div>
      </section>

      <DynamicPageSections page="faq" onNavigate={onNavigate} />
    </div>
  );
}

export function LegalPage({
  type,
  onNavigate,
}: NavProps & { type: 'privacy' | 'terms' }) {
  const isPrivacy = type === 'privacy';
  return (
    <div>
      <section className="bg-[#1a1647] text-white py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-up">
          <div className="flex items-center gap-2 font-sans text-xs text-white/65 mb-4">
            <button type="button" onClick={() => onNavigate('/')} className="hover:text-white cursor-pointer">
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#ed791f]">
              {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl">
            {isPrivacy ? 'Privacy Policy for Brandex.pk' : 'Terms & Conditions for Brandex.pk'}
          </h1>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-[15px] text-[#49445a] leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                At Brandex.pk, your privacy is our top priority. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our services, or interact with us.
              </p>
              {[
                {
                  title: 'Information We Collect',
                  text: 'We may collect contact information such as your name, email address, phone number, and business filing details when you request legal or registration services.',
                },
                {
                  title: 'How We Use Your Information',
                  text: 'Information is used solely to deliver trademark, copyright, patent, company incorporation, regulatory, and taxation services, and to respond to client inquiries.',
                },
                {
                  title: 'Data Sharing and Disclosure',
                  text: 'Client details are never sold. Information is shared only with relevant statutory bodies (such as IPO-Pakistan, SECP, DRAP, or FBR) as authorized to execute your filing.',
                },
                {
                  title: 'Third-Party Links',
                  text: 'Our website may contain links to external websites. We are not responsible for the privacy practices of these third-party sites.',
                },
              ].map((sec) => (
                <div key={sec.title}>
                  <h2 className="font-display text-xl text-[#231e5c] mb-2">{sec.title}</h2>
                  <p>{sec.text}</p>
                </div>
              ))}
            </>
          ) : (
            <>
              <p>
                These Terms and Conditions govern the use of the Brandex.pk website and services. By accessing or using our website and services, you agree to abide by these Terms.
              </p>
              {[
                {
                  title: 'Services',
                  text: 'Brandex.pk offers trademark registration, corporate law consultancy, and intellectual property (IP) services. The details of the services are based on specific agreements or consultations conducted with clients.',
                },
                {
                  title: 'Use of Website',
                  text: 'You agree to use the website in accordance with applicable laws and regulations. The website is provided for informational and service-related purposes.',
                },
                {
                  title: 'Limitation of Liability',
                  text: 'Brandex.pk strives to provide accurate and reliable services; however, we are not responsible for any loss, damages, or expenses arising from the use of our website or links to third parties, except where required by applicable law.',
                },
                {
                  title: 'Service Fees',
                  text: 'Fees for services are provided in specific agreements or invoices and must be paid as per the agreed terms. Brandex.pk reserves the right to adjust service fees with prior communication to clients.',
                },
                {
                  title: 'Third-Party Services',
                  text: 'Our website may contain links to third-party services or websites such as IPO Pakistan, PSEB, SECP, FBR, and other governmental bodies. We recommend reviewing the privacy policies and terms of these external websites before accessing them.',
                },
                {
                  title: 'Amendments',
                  text: 'Brandex.pk reserves the right to update or modify these Terms and Conditions at any time. The updated version will be posted on this page.',
                },
              ].map((sec) => (
                <div key={sec.title}>
                  <h2 className="font-display text-xl text-[#231e5c] mb-2">{sec.title}</h2>
                  <p>{sec.text}</p>
                </div>
              ))}
            </>
          )}

          <div className="pt-6 border-t border-[#e4dfef]">
            <h2 className="font-display text-xl text-[#231e5c] mb-2">Contact Us</h2>
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <MapPin className="w-4 h-4 text-[#ed791f]" aria-hidden="true" />
              <span>Email:</span>
              <a href={CONTACT_INFO.emailHref} className="text-[#c4540c] font-semibold underline">
                {CONTACT_INFO.email}
              </a>
              <span>,</span>
              <a href={CONTACT_INFO.secondaryEmailHref} className="text-[#c4540c] font-semibold underline">
                {CONTACT_INFO.secondaryEmail}
              </a>
              <span>· Phone:</span>
              <a href={CONTACT_INFO.primaryTel} className="text-[#231e5c] font-semibold tabular-nums">
                +92 336 0015004
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
