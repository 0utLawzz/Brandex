import { useMemo, useState } from 'react';
import { MapPin, Phone } from 'lucide-react';
import { TEAM_MEMBERS, PARTNER_FIRMS, CLIENT_BRANDS } from '../data/brandexData';
import { Reveal } from '../components/Reveal';
import { DynamicPageSections } from '../components/DynamicPageSections';

interface TeamPageProps {
  onNavigate: (path: string) => void;
}

const REGIONS = [
  'All',
  'Islamabad / Rawalpindi',
  'Lahore',
  'Karachi',
  'Multan & Punjab',
  'China',
  'Other Regions',
] as const;

export function TeamPage({ onNavigate }: TeamPageProps) {
  const [region, setRegion] = useState<(typeof REGIONS)[number]>('All');

  const visibleMembers = useMemo(() => {
    if (region === 'All') return TEAM_MEMBERS;
    return TEAM_MEMBERS.filter((m) => m.region === region);
  }, [region]);

  return (
    <div>
      <section className="bg-[#231e5c] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-white/70 mb-4 font-sans">
            <button type="button" onClick={() => onNavigate('/')} className="hover:text-white cursor-pointer">
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#ed791f]">Our Team</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight max-w-3xl">
            Meet the experts behind Brandex.pk’s success.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            Our diverse network of skilled attorneys, IP specialists, and corporate consultants operates across major cities in Pakistan and China to deliver exceptional results for our clients.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Region Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 pb-8 border-b border-[#e4dfef] mb-10">
            {REGIONS.map((item) => {
              const active = region === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setRegion(item)}
                  className={`font-sans px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#231e5c] text-white'
                      : 'bg-[#f5f3fa] text-[#231e5c]/85 border border-[#e4dfef] hover:border-[#231e5c]/40'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleMembers.map((member, idx) => (
              <Reveal key={member.name} delay={(idx % 6) * 45}>
                <div className="h-full p-6 bg-[#f5f3fa] border border-[#e4dfef] hover:border-[#ed791f]/70 rounded-xl flex items-start gap-4 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-[#231e5c] text-white font-display text-sm flex items-center justify-center shrink-0">
                    {member.initials}
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-lg text-[#231e5c]">
                      {member.name}
                    </h2>
                    {member.note && (
                      <p className="font-sans text-xs font-medium text-[#ed791f] mt-0.5 flex items-center gap-1.5 tabular-nums">
                        {member.note.startsWith('+') && (
                          <Phone className="w-3 h-3 shrink-0" aria-hidden="true" />
                        )}
                        <span>{member.note}</span>
                      </p>
                    )}
                    <p className="font-sans text-xs text-[#5b5869] mt-1.5 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#231e5c]/60 shrink-0" aria-hidden="true" />
                      <span>{member.city}</span>
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Partners & Brands */}
          <Reveal className="mt-16 pt-12 border-t border-[#e4dfef]">
            <h2 className="font-display text-2xl sm:text-3xl text-[#231e5c] mb-2">
              Honored to Collaborate with <span className="text-[#f15723]">Renowned Partners</span> Globally
            </h2>
            <p className="text-sm text-[#5b5869] mb-8 max-w-2xl leading-relaxed">
              At Brandex.pk, we take pride in our strong partnerships with industry-leading companies and trusted brands.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
              {PARTNER_FIRMS.map((p) => (
                <div key={p.name} className="p-5 border border-[#e4dfef] rounded-xl bg-white shadow-[0_6px_18px_rgba(35,30,92,0.04)]">
                  <p className="font-display text-base text-[#231e5c]">{p.name}</p>
                  <p className="font-sans text-xs text-[#5b5869] mt-1">{p.role}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-x-6 gap-y-3 font-sans text-xs font-semibold text-[#231e5c]/80">
              {CLIENT_BRANDS.slice(0, 18).map((b) => (
                <span key={b} className="truncate">{b}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <DynamicPageSections page="team" onNavigate={onNavigate} />
    </div>
  );
}
