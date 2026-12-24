import { useState, useEffect, useRef } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BRAND_IMAGES, CORE_SERVICES } from '../data/brandexData';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string, anchor?: string) => void;
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [currentPath]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isActive = (path: string) => {
    if (path === '/services') return currentPath.startsWith('/services');
    return currentPath === path;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#e4dfef] shadow-[0_1px_12px_rgba(35,30,92,0.05)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[74px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Exact preserved Brandex.pk original transparent PNG logo */}
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="flex items-center shrink-0 cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-[#ff5b00] transition-opacity duration-300 hover:opacity-90"
          aria-label="Brandex.pk Home"
        >
          <img
            src={BRAND_IMAGES.logo}
            alt="Brandex.pk"
            className="h-8 sm:h-9 md:h-[38px] w-auto object-contain block"
            width={946}
            height={280}
            loading="eager"
            decoding="sync"
            referrerPolicy="no-referrer"
          />
        </button>

        {/* Zone 2: Clean single-line navigation with Services submenu */}
        <nav
          className="hidden lg:flex items-center gap-6"
          aria-label="Primary navigation"
        >
          <button
            type="button"
            onClick={() => onNavigate('/about')}
            className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-300 ${
              isActive('/about') ? 'text-[#231e5c] font-semibold' : 'text-[#231e5c]/75 hover:text-[#601fe4] bx-link-underline'
            }`}
          >
            About
            <span
              aria-hidden="true"
              className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#ff5b00] transition-opacity ${
                isActive('/about') ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </button>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setServicesOpen((o) => !o)}
              aria-expanded={servicesOpen}
              className={`relative py-2 inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-300 ${
                isActive('/services') ? 'text-[#231e5c] font-semibold' : 'text-[#231e5c]/75 hover:text-[#601fe4]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  servicesOpen ? 'rotate-180 text-[#ff5b00]' : ''
                }`}
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#ff5b00] transition-opacity ${
                  isActive('/services') ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full mt-2 w-64 bg-white border border-[#e4dfef] rounded-xl shadow-[0_14px_34px_rgba(35,30,92,0.14)] py-2 animate-journal-reveal">
                <button
                  type="button"
                  onClick={() => {
                    setServicesOpen(false);
                    onNavigate('/services');
                  }}
                  className="w-full text-left px-4 py-2 text-xs font-semibold text-[#c4540c] hover:bg-[#f5f3fa] border-b border-[#e4dfef] cursor-pointer"
                >
                  View All Services →
                </button>
                {CORE_SERVICES.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => {
                      setServicesOpen(false);
                      onNavigate(`/services/${service.slug}`);
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm text-[#231e5c] hover:bg-[#f5f3fa] hover:text-[#c4540c] transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          {[
            { label: 'Team', path: '/team' },
            { label: 'Careers', path: '/careers' },
            { label: 'FAQs', path: '/faq' },
            { label: 'Contact', path: '/contact' },
          ].map((item) => {
            const active = isActive(item.path);
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => onNavigate(item.path)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-300 ${
                  active ? 'text-[#231e5c] font-semibold' : 'text-[#231e5c]/75 hover:text-[#601fe4] bx-link-underline'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#ff5b00] transition-opacity ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action labeled "Journal Check" */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('/', 'journal-check')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-xs md:text-sm font-semibold text-white bg-[#d94d00] hover:bg-[#bc4200] rounded-md whitespace-nowrap shrink-0 cursor-pointer bx-hover-glow"
          >
            Journal Check
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#231e5c] hover:bg-[#f5f3fa] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#e4dfef] shadow-xl px-4 pt-3 pb-5 max-h-[82vh] overflow-y-auto animate-fade-up">
          <nav className="flex flex-col divide-y divide-[#e4dfef]" aria-label="Mobile navigation">
            {[
              { label: 'Home', path: '/' },
              { label: 'About', path: '/about' },
              { label: 'Services', path: '/services' },
              { label: 'Team', path: '/team' },
              { label: 'Careers', path: '/careers' },
              { label: 'FAQs', path: '/faq' },
              { label: 'Contact', path: '/contact' },
            ].map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => onNavigate(item.path)}
                className={`w-full text-left py-3 text-base cursor-pointer transition-colors ${
                  isActive(item.path) ? 'text-[#601fe4] font-semibold' : 'text-[#231e5c] font-medium hover:text-[#601fe4]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-4 pt-3 border-t border-[#e4dfef] space-y-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('/', 'journal-check');
              }}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#d94d00] hover:bg-[#bc4200] rounded-md transition-colors cursor-pointer"
            >
              Journal Check
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('/', 'status-tracker');
              }}
              className="w-full py-2.5 px-4 text-sm font-medium text-[#231e5c] border border-[#231e5c]/25 hover:bg-[#f5f3fa] rounded-md transition-colors cursor-pointer"
            >
              Application Status Tracker
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
