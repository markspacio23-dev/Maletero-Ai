import React, { useEffect, useState } from 'react';
import { ArrowRight, MessageCircle, Minus, Phone, Plus, ShoppingBag } from 'lucide-react';
import { CallPlayer } from './components/CallPlayer';
import { CallCentersView } from './components/CallCentersView';
import { ComparisonSection } from './components/ComparisonSection';
import { DemoModal } from './components/DemoModal';
import { EdgeNodeConsole } from './components/EdgeNodeConsole';
import { FaqAccordion } from './components/FaqAccordion';
import { Footer } from './components/Footer';
import { IndustriesSection } from './components/IndustriesSection';
import { MbareteIsotipo } from './components/MbareteBrand';
import { LegalModal } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { TrustedBySection } from './components/TrustedBySection';
import { VisionarySection } from './components/VisionarySection';
import { TRANSLATIONS, type Language, type PageView } from './data/translations';

export default function App() {
  const [lang, setLang] = useState<Language>('es');
  const [activePage, setActivePage] = useState<PageView>('restaurants');
  const [verticalIdx, setVerticalIdx] = useState(0);
  const [openStep, setOpenStep] = useState<string>('01');
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoIndustry, setDemoIndustry] = useState('');
  const [legalModalType, setLegalModalType] = useState<'terms' | 'privacy' | null>(null);
  const [edgeNodeOpen, setEdgeNodeOpen] = useState(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Rotate hero vertical word: restaurante -> call center -> empresa
  useEffect(() => {
    const interval = window.setInterval(() => {
      setVerticalIdx((idx) => (idx + 1) % t.hero.verticals.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, [t.hero.verticals.length]);

  const handleNavigatePage = (page: PageView, anchor?: string) => {
    setActivePage(page);
    if (anchor) {
      window.setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenDemo = (industry = '') => {
    setDemoIndustry(industry);
    setDemoModalOpen(true);
  };

  const stepIcon = (icon: 'phone' | 'message' | 'bag') => {
    if (icon === 'phone') return <Phone className="w-[18px] h-[18px]" />;
    if (icon === 'message') return <MessageCircle className="w-[18px] h-[18px]" />;
    return <ShoppingBag className="w-[18px] h-[18px]" />;
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#F5F5F7] flex flex-col">
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        activePage={activePage}
        onNavigatePage={handleNavigatePage}
        onOpenDemo={handleOpenDemo}
        copy={t.nav}
      />

      <main className="flex-1">
        {activePage === 'restaurants' ? (
          <>
            {/* Dark Obsidian Editorial Hero */}
            <section className="relative overflow-hidden bg-[#0D0D0D] obsidian-grid px-6 md:px-10 pt-16 md:pt-22 pb-16 md:pb-24">
              {/* Atmospheric radial orange glow */}
              <div
                className="pointer-events-none absolute top-[-140px] left-1/2 -translate-x-1/2 w-[960px] h-[520px] opacity-30"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(255,115,2,0.45) 0%, rgba(197,40,8,0.16) 45%, transparent 72%)',
                }}
              />

              <MbareteIsotipo className="hidden lg:block absolute top-[12%] left-[4%] w-32 h-32 text-white/[0.03] -rotate-12 pointer-events-none" />
              <MbareteIsotipo className="hidden lg:block absolute bottom-[18%] right-[4%] w-28 h-28 text-white/[0.03] rotate-12 pointer-events-none" />

              <div className="relative z-[2] max-w-[1060px] mx-auto text-center">
                <div className="blueprint-mono text-[#FF7302] mb-6 inline-flex items-center gap-2.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#FF7302]" />
                  <span>{t.manifesto.eyebrow}</span>
                </div>

                <h1
                  className="font-display font-bold leading-[1.0] tracking-[-0.035em] text-[#F5F5F7] m-0 pb-1"
                  style={{ fontSize: 'clamp(40px, 5.6vw, 76px)' }}
                >
                  {t.hero.line1}
                  <br />
                  {t.hero.line2}{' '}
                  <span className="inline-block text-[#FF7302] transition-all duration-300">
                    {t.hero.verticals[verticalIdx]}
                  </span>
                  <em
                    className="block font-serif italic text-[#F5F5F7] mt-2 font-normal"
                    style={{
                      fontSize: 'clamp(48px, 6.8vw, 96px)',
                      lineHeight: 0.96,
                      letterSpacing: '-0.025em',
                    }}
                  >
                    {t.hero.italicLine}
                  </em>
                </h1>

                <div className="mt-9 flex gap-3 justify-center flex-wrap">
                  <button
                    type="button"
                    onClick={() => handleOpenDemo(lang === 'es' ? 'Restaurante' : 'Restaurant')}
                    className="inline-flex items-center justify-center gap-2 bg-[#FF7302] hover:bg-[#FF590E] text-white rounded-full px-6 py-3.5 font-semibold text-[14.5px] transition-all duration-150 hover:-translate-y-px hover:shadow-[0_12px_32px_rgba(255,115,2,0.35)] cursor-pointer"
                  >
                    <span>{t.hero.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setEdgeNodeOpen(true)}
                    className="inline-flex items-center justify-center gap-2 bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-[#F5F5F7] rounded-full px-5 py-3.5 font-mono-alt text-[12.5px] transition-colors cursor-pointer"
                  >
                    <span>⚡ Nodo Edge (Termux)</span>
                  </button>
                </div>

                <CallPlayer
                  scripts={t.hero.scripts}
                  labels={t.hero.player}
                  lang={lang}
                />
              </div>
            </section>

            {/* Editorial Manifesto Metrics Strip */}
            <section className="bg-[#0D0D0D] border-y border-[#1f1f1f]">
              <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#1f1f1f]">
                {t.manifesto.stats.map((stat) => (
                  <div key={stat.meta} className="px-6 md:px-10 py-9 text-center sm:text-left">
                    <div className="blueprint-mono text-white/35 mb-2">{stat.meta}</div>
                    <div className="font-display text-[38px] md:text-[46px] font-bold tracking-[-0.03em] leading-none text-[#F5F5F7]">
                      {stat.value}
                    </div>
                    <p className="mt-2 text-[14px] text-white/55">{stat.label}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* How It Works — Numbered Editorial Accordion */}
            <section
              id="como-funciona"
              className="scroll-mt-20 px-6 md:px-10 py-24 md:py-32 bg-[#0D0D0D]"
            >
              <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                <div className="lg:col-span-5 lg:sticky lg:top-28">
                  <div className="blueprint-mono text-[#FF7302] mb-5 flex items-center gap-3">
                    <span className="inline-block w-6 h-px bg-[#FF7302]" aria-hidden="true" />
                    <span>{t.howItWorks.eyebrow}</span>
                  </div>
                  <h2
                    className="font-display text-[#F5F5F7] tracking-[-0.03em] leading-[1.03] mb-5"
                    style={{
                      fontSize: 'clamp(34px, 4.4vw, 56px)',
                      fontWeight: 700,
                      textWrap: 'balance',
                    }}
                  >
                    {t.howItWorks.titleStart}
                    <em className="font-serif italic text-[#FF7302] font-normal">
                      {t.howItWorks.titleItalic}
                    </em>
                  </h2>
                  <p className="text-[16px] text-white/60 leading-[1.6] max-w-[420px] m-0">
                    {t.howItWorks.subtitle}
                  </p>
                </div>

                <div className="lg:col-span-7 border-t border-[#1f1f1f]">
                  {t.howItWorks.steps.map((step) => {
                    const isOpen = openStep === step.n;
                    return (
                      <div key={step.n} className="border-b border-[#1f1f1f]">
                        <button
                          type="button"
                          onClick={() => setOpenStep(isOpen ? '' : step.n)}
                          aria-expanded={isOpen}
                          className="w-full py-7 flex items-start justify-between gap-6 text-left group cursor-pointer"
                        >
                          <div className="flex items-start gap-5 min-w-0">
                            <span
                              className={`font-mono-alt text-[12px] tracking-[0.16em] pt-2 shrink-0 ${
                                isOpen ? 'text-[#FF7302]' : 'text-white/35 group-hover:text-white/65'
                              }`}
                            >
                              {step.n}
                            </span>
                            <div>
                              <div className="blueprint-mono text-white/40 mb-1.5 flex items-center gap-2">
                                <span className="text-[#FF7302]">{stepIcon(step.icon)}</span>
                                <span>{step.tag}</span>
                              </div>
                              <h3 className="font-display text-[22px] md:text-[26px] leading-[1.1] tracking-[-0.025em] font-bold text-[#F5F5F7]">
                                {step.title}
                              </h3>
                            </div>
                          </div>
                          <span
                            className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 mt-1 transition-colors ${
                              isOpen
                                ? 'border-[#FF7302] bg-[#FF7302]/10 text-[#FF7302]'
                                : 'border-white/15 text-white/50 group-hover:border-white/35 group-hover:text-white'
                            }`}
                          >
                            {isOpen ? (
                              <Minus className="w-3.5 h-3.5" />
                            ) : (
                              <Plus className="w-3.5 h-3.5" />
                            )}
                          </span>
                        </button>
                        {isOpen && (
                          <div className="pl-11 pr-8 pb-7">
                            <p className="text-[15.5px] text-white/65 leading-[1.68] m-0">
                              {step.body}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Industries Section */}
            <IndustriesSection
              copy={t.industries}
              onGoCallCenters={() => handleNavigatePage('call-centers')}
              onOpenDemo={handleOpenDemo}
            />
          </>
        ) : (
          <CallCentersView
            lang={lang}
            copy={t.callCentersPage}
            playerLabels={t.hero.player}
            onOpenDemo={handleOpenDemo}
          />
        )}

        {/* Competitive Comparison Section */}
        <ComparisonSection lang={lang} onOpenDemo={handleOpenDemo} />

        {/* Visionary Sovereign Voice Architecture Section */}
        <VisionarySection lang={lang} onOpenEdgeNode={() => setEdgeNodeOpen(true)} />

        {/* Editorial Testimonial */}
        <section className="px-6 py-24 text-center border-t border-[#1f1f1f] bg-[#0D0D0D]">
          <div className="max-w-[920px] mx-auto">
            <blockquote
              className="font-serif italic leading-[1.28] tracking-[-0.01em] font-normal m-0 text-[#F5F5F7]"
              style={{ fontSize: 'clamp(26px, 3.3vw, 42px)' }}
            >
              {t.testimonial.quoteStart}
              <span className="text-[#FF7302]">{t.testimonial.quoteHighlight}</span>
              {t.testimonial.quoteEnd}
            </blockquote>
            <div className="mt-7 blueprint-mono text-white/45">
              {t.testimonial.attribution}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section id="cta" className="px-6 md:px-10 py-20 bg-[#0D0D0D] border-t border-[#1f1f1f]">
          <div
            className="max-w-[1200px] mx-auto rounded-[28px] px-6 md:px-12 py-20 text-center text-white relative overflow-hidden border border-white/10"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 75% 60% at 20% 15%, rgba(255,140,36,0.95) 0%, transparent 55%), radial-gradient(ellipse 65% 50% at 85% 30%, rgba(255,115,2,0.85) 0%, transparent 55%), linear-gradient(145deg, #c73008 0%, #992205 100%)',
            }}
          >
            <h2
              className="relative font-display m-0 mb-5 tracking-[-0.03em] leading-[0.96] text-white"
              style={{ fontSize: 'clamp(38px, 5.8vw, 76px)', fontWeight: 700, textWrap: 'balance' }}
            >
              {t.cta.titleStart}
              <em className="font-serif italic text-white/95 font-normal block mt-1">
                {t.cta.titleItalic}
              </em>
            </h2>
            <p className="relative text-[17px] max-w-[540px] mx-auto mb-8 text-white/90 leading-[1.55]">
              {t.cta.subtitle}
            </p>
            <div className="relative flex justify-center">
              <button
                type="button"
                onClick={() =>
                  handleOpenDemo(activePage === 'call-centers' ? 'Call center' : 'Restaurante')
                }
                className="inline-flex items-center justify-center gap-2 bg-[#0D0D0D] hover:bg-black text-white rounded-full px-7 py-3.5 font-semibold text-[14.5px] transition-all hover:-translate-y-px hover:shadow-[0_12px_28px_rgba(0,0,0,0.45)] cursor-pointer"
              >
                <span>{t.cta.primary}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Numbered FAQ Accordion */}
        <FaqAccordion content={t.faq} />

        {/* Trusted By right before Footer */}
        <TrustedBySection copy={t.trustedBy} />
      </main>

      <Footer
        lang={lang}
        onChangeLang={setLang}
        langLabel={t.nav.langLabel}
        onNavigatePage={handleNavigatePage}
        onOpenLegal={setLegalModalType}
        copy={t.footer}
      />

      <DemoModal
        open={demoModalOpen}
        initialIndustry={demoIndustry}
        onClose={() => setDemoModalOpen(false)}
        onOpenPrivacy={() => {
          setDemoModalOpen(false);
          setLegalModalType('privacy');
        }}
        copy={t.contactForm}
      />

      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
        copy={t.legal}
      />

      <EdgeNodeConsole
        open={edgeNodeOpen}
        lang={lang}
        onClose={() => setEdgeNodeOpen(false)}
        copy={t.edgeNode}
      />
    </div>
  );
}
