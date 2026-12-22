import React from 'react';
import { Instagram, Linkedin } from 'lucide-react';
import { MbareteLogo } from './MbareteBrand';
import { LanguageSwitcher } from './Navbar';
import type { Language, PageView, TranslationContent } from '../data/translations';

interface FooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  langLabel: string;
  onNavigatePage: (page: PageView, anchor?: string) => void;
  onOpenLegal: (type: 'terms' | 'privacy') => void;
  copy: TranslationContent['footer'];
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onChangeLang,
  langLabel,
  onNavigatePage,
  onOpenLegal,
  copy,
}) => {
  return (
    <footer className="bg-[#0D0D0D] px-6 md:px-10 pt-16 pb-6 border-t border-[#1f1f1f] overflow-hidden">
      <div className="max-w-[1200px] mx-auto grid md:grid-cols-[2fr_1fr_1fr_1fr] gap-10 md:gap-12">
        <div>
          <div className="mb-4">
            <MbareteLogo />
          </div>
          <p className="text-white/50 text-[13.5px] max-w-[300px] leading-[1.6] m-0 mb-5">
            {copy.tagline}
          </p>
          <div className="flex gap-2">
            <a
              href="https://www.linkedin.com/company/mbareteai"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-full flex items-center justify-center bg-[#141414] border border-white/15 text-[#F5F5F7] transition-colors hover:bg-[#FF7302] hover:border-[#FF7302]"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com/mbarete.ai"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full flex items-center justify-center bg-[#141414] border border-white/15 text-[#F5F5F7] transition-colors hover:bg-[#FF7302] hover:border-[#FF7302]"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="blueprint-mono text-white/35 m-0 mb-4">
            {copy.product}
          </h4>
          <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
            <li>
              <button
                type="button"
                onClick={() => onNavigatePage('restaurants', 'como-funciona')}
                className="text-[14px] text-white/65 hover:text-[#FF7302] transition-colors cursor-pointer"
              >
                {copy.howItWorks}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigatePage('restaurants', 'comparativa')}
                className="text-[14px] text-white/65 hover:text-[#FF7302] transition-colors cursor-pointer"
              >
                {lang === 'es' ? 'Comparativa' : 'Compare'}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigatePage('restaurants', 'vision')}
                className="text-[14px] text-white/65 hover:text-[#FF7302] transition-colors cursor-pointer"
              >
                {lang === 'es' ? 'Visión' : 'Vision'}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigatePage('call-centers')}
                className="text-[14px] text-white/65 hover:text-[#FF7302] transition-colors cursor-pointer"
              >
                {copy.callCenters}
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="blueprint-mono text-white/35 m-0 mb-4">
            {copy.contact}
          </h4>
          <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
            <li>
              <a
                href="mailto:hola@mbarete.ai"
                className="text-[14px] text-white/65 hover:text-[#FF7302] transition-colors"
              >
                hola@mbarete.ai
              </a>
            </li>
            <li>
              <a
                href="tel:+528123801773"
                className="text-[14px] text-white/65 hover:text-[#FF7302] transition-colors"
              >
                +52 81 2380 1773
              </a>
            </li>
            <li className="text-[14px] text-white/50">{copy.location}</li>
          </ul>
        </div>

        <div>
          <h4 className="blueprint-mono text-white/35 m-0 mb-4">
            {copy.legal}
          </h4>
          <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
            <li>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="text-[14px] text-white/65 hover:text-[#FF7302] transition-colors cursor-pointer"
              >
                {copy.terms}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="text-[14px] text-white/65 hover:text-[#FF7302] transition-colors cursor-pointer"
              >
                {copy.privacy}
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto mt-14 pt-6 border-t border-[#1f1f1f] flex flex-wrap items-center justify-between gap-4 font-mono-alt text-[11.5px] text-white/45">
        <div className="flex flex-wrap items-center gap-3">
          <span>{copy.copyright}</span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span className="inline-flex items-center gap-2 text-white/85 font-medium">
            <img
              src="/assets/aistudio/1797158587623_26615429.png"
              alt="MarkSpacio"
              referrerPolicy="no-referrer"
              className="w-6 h-6 rounded-full object-contain border border-white/15 bg-black"
            />
            <span>{lang === 'es' ? 'Desarrollado por MarkSpacio' : 'Built by MarkSpacio'}</span>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span>
            {copy.madeIn.split('♥')[0]}
            <span className="text-[#FF7302]">♥</span>
            {copy.madeIn.split('♥')[1]}
          </span>
          <LanguageSwitcher lang={lang} onChangeLang={onChangeLang} label={langLabel} />
        </div>
      </div>

      {/* Massive Editorial Watermark Wordmark */}
      <div className="max-w-[1280px] mx-auto mt-10 select-none pointer-events-none" aria-hidden="true">
        <div className="font-display font-extrabold tracking-[-0.045em] leading-[0.82] text-center text-white/[0.035] text-[clamp(48px,14vw,180px)] whitespace-nowrap">
          MBARETE AI
        </div>
      </div>
    </footer>
  );
};
