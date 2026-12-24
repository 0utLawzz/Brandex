import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_IMAGES, CONTACT_INFO, CORE_SERVICES } from '../data/brandexData';

interface FooterProps {
  onNavigate: (path: string, anchor?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#181442] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center bg-white rounded-xl px-3.5 py-2 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ff5b00]"
              aria-label="Brandex.pk Home"
            >
              <img
                src={BRAND_IMAGES.logo}
                alt="Brandex.pk"
                className="h-8 w-auto object-contain block"
                width={946}
                height={280}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              Intellectual property, trademark registration, company incorporation, copyright, patent, drug registration, and taxation solutions across Pakistan and China since 2004.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-4 text-sm">
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/90 hover:text-[#ed791f] transition-colors font-medium"
              >
                <MessageCircle className="w-4 h-4 text-[#ed791f]" aria-hidden="true" />
                <span>WhatsApp Support</span>
              </a>
            </div>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-base text-white tracking-wide">Services</h3>
            <ul className="space-y-2.5">
              {CORE_SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/services/${service.slug}`)}
                    className="text-sm text-white/72 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Firm Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-base text-white tracking-wide">Firm</h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Our Team', path: '/team' },
                { label: 'Careers', path: '/careers' },
                { label: 'FAQs', path: '/faq' },
                { label: 'Contact Us', path: '/contact' },
              ].map((item) => (
                <li key={item.path}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.path)}
                    className="text-sm text-white/72 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Base Office Contact (Islamabad HQ) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-base text-white tracking-wide flex items-center gap-2">
              <span>Base Office · Islamabad</span>
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#ed791f] shrink-0 mt-0.5" aria-hidden="true" />
                <span>1st Floor, Abdullah Plaza, Ghauri Garden, Islamabad, Pakistan.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#ed791f] shrink-0" aria-hidden="true" />
                <a href={CONTACT_INFO.secondaryTel} className="hover:text-white transition-colors tabular-nums">
                  {CONTACT_INFO.secondaryPhone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#ed791f] shrink-0" aria-hidden="true" />
                <a href={CONTACT_INFO.primaryTel} className="hover:text-white transition-colors tabular-nums">
                  {CONTACT_INFO.primaryPhone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#ed791f] shrink-0" aria-hidden="true" />
                <a href={CONTACT_INFO.emailHref} className="hover:text-white transition-colors">
                  {CONTACT_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <p className="font-sans">All rights reserved · © {new Date().getFullYear()} Brandex.pk</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/privacy-policy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('/terms-conditions')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms & Conditions
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('/', 'journal-check')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Journal Check
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('/admin')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Staff Portal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
