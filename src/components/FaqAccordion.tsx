import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../data/brandexData';

interface FaqAccordionProps {
  items: FaqItem[];
  defaultOpenIndex?: number;
}

export function FaqAccordion({ items, defaultOpenIndex = 0 }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className={`rounded-lg border overflow-hidden transition-colors duration-200 ${
              isOpen ? 'border-[#ed791f]' : 'border-[#e4dfef]'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className={`w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer transition-colors ${
                isOpen
                  ? 'bg-[#f15723] text-white'
                  : 'bg-[#f5f3fa]/70 hover:bg-[#f5f3fa] text-[#231e5c]'
              }`}
            >
              <span className="font-sans text-sm sm:text-base font-medium leading-snug">
                {item.question}
              </span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-white' : 'text-[#5b5869]'
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-5 py-4 bg-white text-sm sm:text-[15px] text-[#49445a] leading-relaxed font-serif animate-journal-reveal">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
