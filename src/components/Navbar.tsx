import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Globe, Menu, X } from 'lucide-react';
import { MbareteLogo } from './MbareteBrand';
import type { Language, PageView, TranslationContent } from '../data/translations';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  activePage: PageView;
  onNavigatePage: (page: PageView, anchor?: string) => void;
  onOpenDemo: (industry?: string) => void;
  copy: TranslationContent['nav'];
}

export const LanguageSwitcher: React.FC<{
  lang: Language;
  onChangeLang: (lang: Language) => void;
  label: string;
}> = ({ lang, onChangeLang, label }) => (
  <div
    aria-label={label}
    className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.05] p-0.5 transition-colors duration-200 hover:border-white/30 shrink-0"
  >
    <Globe className="w-3.5 h-3.5 mx-1.5 text-white/50" aria-hidden="true" />
    <div className="relative flex">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-8 rounded-full bg-[#FF7302] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ transform: lang === 'es' ? 'translateX(0%)' : 'translateX(100%)' }}
      />
      <button
        type="button"
        aria-pressed={lang === 'es'}
        onClick={() => onChangeLang('es')}
        className={`relative z-10 w-8 rounded-full py-0.5 text-[11px] font-semibold uppercase transition-colors duration-150 whitespace-nowrap cursor-pointer ${
          lang === 'es' ? 'text-white' : 'text-white/55 hover:text-white'
        }`}
      >
        es
      </button>
      <button
        type="button"
        aria-pressed={lang === 'en'}
        onClick={() => onChangeLang('en')}
        className={`relative z-10 w-8 rounded-full py-0.5 text-[11px] font-semibold uppercase transition-colors duration-150 whitespace-nowrap cursor-pointer ${
          lang === 'en' ? 'text-white' : 'text-white/55 hover:text-white'
        }`}
      >
        en
      </button>
    </div>
  </div>
);

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onChangeLang,
  activePage,
  onNavigatePage,
  onOpenDemo,
  copy,
}) => {
  const [loginOpen, setLoginOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const loginRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (loginRef.current && !loginRef.current.contains(e.target as Node)) {
        setLoginOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLoginOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleLinkClick = (page: PageView, anchor?: string) => {
    setMobileOpen(false);
    setLoginOpen(false);
    onNavigatePage(page, anchor);
  };

  return (
    <div className="sticky top-0 z-50 border-b border-[#1f1f1f] bg-[#0D0D0D]/85 backdrop-blur-xl">
      <nav className="relative max-w-[1280px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand */}
        <button
          type="button"
          onClick={() => handleLinkClick('restaurants')}
          aria-label="Mbarete AI"
          className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7302] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
        >
          <MbareteLogo />
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <div className="hidden lg:flex items-center gap-6">
          <button
            type="button"
            onClick={() => handleLinkClick('restaurants')}
            className={`text-[13px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer pb-0.5 border-b ${
              activePage === 'restaurants'
                ? 'text-[#F5F5F7] font-semibold border-[#FF7302]'
                : 'text-white/60 hover:text-white font-medium border-transparent'
            }`}
          >
            {copy.restaurants}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('call-centers')}
            className={`text-[13px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer pb-0.5 border-b ${
              activePage === 'call-centers'
                ? 'text-[#F5F5F7] font-semibold border-[#FF7302]'
                : 'text-white/60 hover:text-white font-medium border-transparent'
            }`}
          >
            {copy.callCenters}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('restaurants', 'comparativa')}
            className="text-[13px] font-medium text-white/60 hover:text-white whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer pb-0.5 border-b border-transparent hover:border-white/25"
          >
            {lang === 'es' ? 'Comparativa' : 'Compare'}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('restaurants', 'vision')}
            className="text-[13px] font-medium text-white/60 hover:text-white whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer pb-0.5 border-b border-transparent hover:border-white/25"
          >
            {lang === 'es' ? 'Visión' : 'Vision'}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(activePage, 'player')}
            className="text-[13px] font-medium text-white/60 hover:text-white whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer pb-0.5 border-b border-transparent hover:border-white/25"
          >
            {copy.demo}
          </button>
        </div>

        {/* Zone 3: Language + Login + Primary CTA */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <LanguageSwitcher lang={lang} onChangeLang={onChangeLang} label={copy.langLabel} />

          <div className="relative" ref={loginRef}>
            <button
              type="button"
              onClick={() => setLoginOpen((prev) => !prev)}
              aria-expanded={loginOpen}
              aria-haspopup="true"
              className="inline-flex items-center gap-1 h-9 px-3 rounded-full text-[13px] font-medium text-white/75 hover:text-white hover:bg-white/[0.06] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{copy.login}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  loginOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {loginOpen && (
              <div className="absolute top-full right-0 mt-2 w-56 bg-[#141414] rounded-2xl shadow-2xl border border-white/15 py-1.5 z-50">
                <a
                  href="https://restaurant.mbarete.ai/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setLoginOpen(false)}
                  className="block px-4 py-2.5 hover:bg-white/[0.06] transition-colors"
                >
                  <p className="text-sm font-semibold text-[#F5F5F7]">{copy.restaurantTitle}</p>
                  <p className="text-xs text-white/50">{copy.restaurantDesc}</p>
                </a>
                <a
                  href="https://barber.mbarete.ai/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setLoginOpen(false)}
                  className="block px-4 py-2.5 hover:bg-white/[0.06] transition-colors"
                >
                  <p className="text-sm font-semibold text-[#F5F5F7]">{copy.barberTitle}</p>
                  <p className="text-xs text-white/50">{copy.barberDesc}</p>
                </a>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenDemo(activePage === 'call-centers' ? 'Call center' : 'Restaurante')}
            className="group inline-flex items-center justify-center gap-1.5 bg-[#F5F5F7] hover:bg-white text-[#0D0D0D] rounded-full h-9 px-4 font-semibold text-[13px] whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-px cursor-pointer"
          >
            <span>{copy.bookDemo}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={copy.menuLabel}
          className="md:hidden p-2 rounded-full hover:bg-white/10 text-[#F5F5F7] cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-[#121212] p-4 shadow-2xl border-b border-white/15 flex flex-col gap-1.5">
            <div className="flex items-center justify-between pb-2.5 mb-1 border-b border-white/10">
              <span className="text-xs font-medium text-white/50">{copy.langLabel}</span>
              <LanguageSwitcher lang={lang} onChangeLang={onChangeLang} label={copy.langLabel} />
            </div>

            <button
              type="button"
              onClick={() => handleLinkClick('restaurants')}
              className={`text-left px-3 py-2.5 rounded-xl text-sm ${
                activePage === 'restaurants'
                  ? 'bg-white/[0.08] font-semibold text-[#F5F5F7]'
                  : 'text-white/75 font-medium hover:bg-white/[0.04]'
              }`}
            >
              {copy.restaurants}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('call-centers')}
              className={`text-left px-3 py-2.5 rounded-xl text-sm ${
                activePage === 'call-centers'
                  ? 'bg-white/[0.08] font-semibold text-[#F5F5F7]'
                  : 'text-white/75 font-medium hover:bg-white/[0.04]'
              }`}
            >
              {copy.callCenters}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('restaurants', 'comparativa')}
              className="text-left px-3 py-2.5 rounded-xl text-sm text-white/75 font-medium hover:bg-white/[0.04]"
            >
              {lang === 'es' ? 'Comparativa' : 'Compare'}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('restaurants', 'vision')}
              className="text-left px-3 py-2.5 rounded-xl text-sm text-white/75 font-medium hover:bg-white/[0.04]"
            >
              {lang === 'es' ? 'Visión' : 'Vision'}
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDemo(activePage === 'call-centers' ? 'Call center' : 'Restaurante');
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 w-full bg-[#FF7302] hover:bg-[#FF590E] text-white font-semibold rounded-xl py-3 text-sm"
            >
              <span>{copy.bookDemo}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </nav>
    </div>
  );
};
