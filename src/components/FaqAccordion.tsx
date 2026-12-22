import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import type { TranslationContent } from '../data/translations';

interface FaqAccordionProps {
  content: TranslationContent['faq'];
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ content }) => {
  const [openId, setOpenId] = useState<string | null>(content.items[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="relative bg-[#0D0D0D] border-t border-[#1f1f1f] px-6 md:px-10 py-24 md:py-32"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Sticky Left Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="blueprint-mono text-[#FF7302] mb-5 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-[#FF7302]" aria-hidden="true" />
            <span>{content.eyebrow}</span>
          </div>
          <h2 className="font-display text-[36px] md:text-[50px] font-bold tracking-[-0.03em] leading-[1.03] text-[#F5F5F7]">
            {content.titleStart}
            <em className="font-serif italic font-normal text-[#FF7302]">{content.titleItalic}</em>
          </h2>
          <p className="mt-5 text-[16px] leading-[1.6] text-white/60 max-w-[400px]">
            {content.subtitle}
          </p>
        </div>

        {/* Numbered Accordion Right Column */}
        <div className="lg:col-span-7 border-t border-[#1f1f1f]">
          {content.items.map((item, idx) => {
            const isOpen = openId === item.id;
            const num = String(idx + 1).padStart(2, '0');

            return (
              <div
                key={item.id}
                className="border-b border-[#1f1f1f] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full py-6 md:py-7 flex items-start justify-between gap-6 text-left group cursor-pointer"
                >
                  <div className="flex items-start gap-4 md:gap-6 min-w-0">
                    <span
                      className={`font-mono-alt text-[12px] tracking-[0.14em] pt-1.5 shrink-0 transition-colors ${
                        isOpen ? 'text-[#FF7302]' : 'text-white/35 group-hover:text-white/65'
                      }`}
                    >
                      {num}
                    </span>
                    <span
                      className={`font-display text-[17px] md:text-[20px] font-semibold leading-[1.3] transition-colors ${
                        isOpen ? 'text-[#F5F5F7]' : 'text-white/85 group-hover:text-[#F5F5F7]'
                      }`}
                    >
                      {item.question}
                    </span>
                  </div>
                  <span
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                      isOpen
                        ? 'border-[#FF7302] bg-[#FF7302]/10 text-[#FF7302]'
                        : 'border-white/15 text-white/50 group-hover:border-white/35 group-hover:text-white'
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="pl-9 md:pl-11 pr-8 pb-7">
                    <p className="text-[15px] leading-[1.68] text-white/65">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
