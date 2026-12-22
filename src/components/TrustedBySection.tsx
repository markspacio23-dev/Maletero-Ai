import React, { useState } from 'react';
import type { TranslationContent } from '../data/translations';

export type PartnerCategory = 'all' | 'restaurants' | 'logistics' | 'retail';

interface TrustedBySectionProps {
  copy: TranslationContent['trustedBy'];
}

const PartnerLogoMark: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'brasa':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <rect x="4" y="24" width="28" height="3" rx="1.5" fill="currentColor" />
          <path
            d="M12 20C12 15.5 16.5 13 18 7C21 11 24 14.5 24 20"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="18" r="2.2" fill="#FF7302" />
        </svg>
      );
    case 'rioverde':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <path
            d="M5 13H24L30 18L24 23H5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M5 18H19" stroke="#FF7302" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'mercado24':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <rect x="6" y="7" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="2.3" />
          <rect x="20" y="7" width="10" height="10" rx="2" fill="#FF7302" />
          <rect x="6" y="21" width="10" height="8" rx="2" stroke="currentColor" strokeWidth="2.3" />
          <rect x="20" y="21" width="10" height="8" rx="2" stroke="currentColor" strokeWidth="2.3" />
        </svg>
      );
    case 'takito':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <path
            d="M6 24C6 15.7 11.4 10 18 10C24.6 10 30 15.7 30 24H6Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="18" r="1.8" fill="#FF7302" />
          <circle cx="22" cy="18" r="1.8" fill="#FF7302" />
        </svg>
      );
    case 'andescargo':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <path
            d="M6 25L15 11L21 19L25 14L30 25H6Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="25" cy="9.5" r="2.2" fill="#FF7302" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <path
            d="M7 26V17C7 10.9 11.9 6 18 6C24.1 6 29 10.9 29 17V26"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="18" cy="17" r="4" fill="#FF7302" />
          <path d="M5 26H31" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
  }
};

export const TrustedBySection: React.FC<TrustedBySectionProps> = ({ copy }) => {
  const [filter, setFilter] = useState<PartnerCategory>('all');

  const filteredPartners =
    filter === 'all'
      ? copy.partners
      : copy.partners.filter((partner) => partner.category === filter);

  return (
    <section
      aria-labelledby="trusted-by-heading"
      className="px-6 md:px-10 py-24 border-t border-[#1f1f1f] bg-[#0D0D0D]"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-[580px]">
            <div className="blueprint-mono text-[#FF7302] mb-4 flex items-center gap-3">
              <span className="inline-block w-6 h-px bg-[#FF7302]" aria-hidden="true" />
              <span>{copy.eyebrow}</span>
            </div>
            <h2
              id="trusted-by-heading"
              className="font-display text-[#F5F5F7] tracking-[-0.03em] leading-[1.06] m-0"
              style={{
                fontSize: 'clamp(28px, 3.6vw, 44px)',
                fontWeight: 700,
                textWrap: 'balance',
              }}
            >
              {copy.titleStart}
              <em className="font-serif italic text-[#FF7302] font-normal">
                {copy.titleItalic}
              </em>
            </h2>
          </div>

          {/* Interactive category filter */}
          <div
            role="tablist"
            aria-label={copy.filterLabel}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#121212] border border-[#1f1f1f] rounded-xl self-start md:self-auto"
          >
            {copy.filters.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#FF7302] text-white'
                      : 'text-white/55 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`grid gap-px bg-[#1f1f1f] border border-[#1f1f1f] rounded-[24px] overflow-hidden ${
            filteredPartners.length <= 2
              ? 'grid-cols-1 sm:grid-cols-2'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {filteredPartners.map((partner) => (
            <div
              key={partner.id}
              className="bg-[#121212] p-7 md:p-8 flex flex-col justify-between gap-5 transition-colors hover:bg-[#171717]"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-[#F5F5F7]">
                  <PartnerLogoMark id={partner.id} />
                  <span className="font-display text-[19px] font-bold tracking-tight text-[#F5F5F7]">
                    {partner.name}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-3 border-t border-dashed border-white/10 text-xs">
                <span className="font-mono-alt text-[10.5px] uppercase tracking-[1.2px] text-white/45">
                  {partner.categoryLabel}
                </span>
                <span className="font-mono-alt text-[11.5px] font-medium text-[#FF7302]">
                  {partner.outcome}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
