import { useEffect, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  fetchPublishedPageSections,
  sanitizeCtaPath,
  type CmsPageId,
  type PageSectionDoc,
} from '../lib/brandexDb';
import { Reveal } from './Reveal';

interface DynamicPageSectionsProps {
  page: CmsPageId;
  onNavigate: (path: string, anchor?: string) => void;
}

export function DynamicPageSections({
  page,
  onNavigate,
}: DynamicPageSectionsProps) {
  const [sections, setSections] = useState<PageSectionDoc[]>([]);

  useEffect(() => {
    let active = true;
    void fetchPublishedPageSections(page).then((rows) => {
      if (active) setSections(rows);
    });
    return () => {
      active = false;
    };
  }, [page]);

  if (sections.length === 0) return null;

  const handleInternalCta = (rawPath: string) => {
    const safe = sanitizeCtaPath(rawPath);
    if (!safe || safe.startsWith('https://')) return;
    const [routePart, hashAnchor] = safe.split('#');
    onNavigate(routePart || '/', hashAnchor || undefined);
  };

  return (
    <div aria-label="Additional page sections">
      {sections.map((section) => {
        const isDark = section.theme === 'dark';
        const isAccent = section.theme === 'accent';
        const isLavender = section.theme === 'lavender';

        const bgClass = isDark
          ? 'bg-[#231e5c] text-white'
          : isAccent
          ? 'bg-[#d94d00] text-white'
          : isLavender
          ? 'bg-[#f5f3fa] text-[#231e5c] border-y border-[#e4dfef]'
          : 'bg-white text-[#231e5c] border-y border-[#e4dfef]';

        const eyebrowClass = isDark
          ? 'text-[#ffb776]'
          : isAccent
          ? 'text-white/90'
          : 'text-[#d94d00]';

        const bodyClass = isDark || isAccent ? 'text-white/88' : 'text-[#49445a]';
        const bulletIconClass = isDark
          ? 'text-[#ffb776]'
          : isAccent
          ? 'text-white'
          : 'text-[#d94d00]';
        const btnClass = isDark
          ? 'bg-[#d94d00] hover:bg-[#bc4200] text-white'
          : isAccent
          ? 'bg-white text-[#231e5c] hover:bg-[#f5f3fa]'
          : 'bg-[#231e5c] hover:bg-[#601fe4] text-white';

        const safeCta = sanitizeCtaPath(section.ctaPath);
        const isExternal = safeCta.startsWith('https://');

        return (
          <section key={section.sectionId} className={`py-14 sm:py-18 ${bgClass}`}>
            <Reveal variant="up" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                {section.eyebrow && (
                  <p className={`font-sans text-xs font-semibold uppercase tracking-[0.14em] mb-2 ${eyebrowClass}`}>
                    {section.eyebrow}
                  </p>
                )}
                <h2 className="font-display text-2xl sm:text-4xl leading-tight">
                  {section.title}
                </h2>
                <p className={`mt-4 text-sm sm:text-base leading-relaxed whitespace-pre-line ${bodyClass}`}>
                  {section.body}
                </p>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans text-sm">
                    {section.bullets.map((bullet, idx) => (
                      <li key={`${section.sectionId}-b-${idx}`} className="flex items-start gap-2.5">
                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${bulletIconClass}`} aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.ctaLabel && safeCta && (
                  isExternal ? (
                    <a
                      href={safeCta}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-7 inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg transition-colors bx-hover-glow ${btnClass}`}
                    >
                      <span>{section.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleInternalCta(safeCta)}
                      className={`mt-7 inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg transition-colors cursor-pointer bx-hover-glow ${btnClass}`}
                    >
                      <span>{section.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )
                )}
              </div>
            </Reveal>
          </section>
        );
      })}
    </div>
  );
}
