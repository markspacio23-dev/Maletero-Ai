import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CallPlayer } from './CallPlayer';
import type { Language, TranslationContent } from '../data/translations';

interface CallCentersViewProps {
  lang: Language;
  copy: TranslationContent['callCentersPage'];
  playerLabels: TranslationContent['hero']['player'];
  onOpenDemo: (industry?: string) => void;
}

export const CallCentersView: React.FC<CallCentersViewProps> = ({
  lang,
  copy,
  playerLabels,
  onOpenDemo,
}) => {
  const [dailyCalls, setDailyCalls] = useState(400);
  const [avgMinutes, setAvgMinutes] = useState(3.2);

  const monthlyMinutes = Math.round(dailyCalls * avgMinutes * 26);
  const equivalentSeats = Math.max(1, Math.round((dailyCalls * avgMinutes) / (8 * 60 * 0.65)));

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0D0D0D] obsidian-grid px-6 md:px-10 pt-16 md:pt-22 pb-16 md:pb-24">
        <div
          className="pointer-events-none absolute top-[-140px] left-1/2 -translate-x-1/2 w-[900px] h-[480px] opacity-30"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,115,2,0.45) 0%, rgba(197,40,8,0.16) 45%, transparent 72%)',
          }}
        />

        <div className="relative z-[2] max-w-[960px] mx-auto text-center">
          <div className="blueprint-mono text-[#FF7302] mb-5 inline-flex items-center gap-2.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#FF7302]" />
            <span>
              {copy.eyebrow} · {copy.proof}
            </span>
          </div>

          <h1
            className="font-display font-bold leading-[1.02] tracking-[-0.03em] text-[#F5F5F7] m-0"
            style={{ fontSize: 'clamp(36px, 5vw, 68px)', textWrap: 'balance' }}
          >
            {copy.titleStart}
            <em className="font-serif italic font-normal text-[#FF7302] block mt-1">
              {copy.titleItalic}
            </em>
          </h1>

          <p className="mt-5 text-[17px] text-white/65 max-w-[640px] mx-auto leading-[1.6]">
            {copy.subtitle}
          </p>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => onOpenDemo('Call center')}
              className="inline-flex items-center justify-center gap-2 bg-[#FF7302] hover:bg-[#FF590E] text-white rounded-full px-6 py-3.5 font-semibold text-[14.5px] transition-all hover:-translate-y-px hover:shadow-[0_12px_32px_rgba(255,115,2,0.35)] cursor-pointer"
            >
              <span>{copy.cta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <CallPlayer scripts={copy.scripts} labels={playerLabels} lang={lang} />
        </div>
      </section>

      {/* Capabilities grid */}
      <section className="px-6 md:px-10 py-24 bg-[#0D0D0D] border-t border-[#1f1f1f]">
        <div className="max-w-[1200px] mx-auto">
          <div className="max-w-[680px] mx-auto text-center mb-12">
            <h2
              className="font-display text-[#F5F5F7] tracking-[-0.03em] leading-[1.04] m-0 mb-3"
              style={{ fontSize: 'clamp(30px, 4vw, 52px)', fontWeight: 700, textWrap: 'balance' }}
            >
              {copy.capabilitiesTitle}
            </h2>
            <p className="text-[16px] text-white/60 leading-[1.55] m-0">
              {copy.capabilitiesSubtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-[#1f1f1f] border border-[#1f1f1f] rounded-[24px] overflow-hidden">
            {copy.capabilities.map((item) => (
              <div
                key={item.code}
                className="bg-[#121212] p-8 flex flex-col justify-between gap-5 hover:bg-[#171717] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="font-mono-alt text-[12px] font-bold tracking-[1.5px] text-[#FF7302]">
                      {item.code}.
                    </span>
                    <span className="font-mono-alt text-[11px] uppercase tracking-wider text-white/45">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="font-display text-[24px] font-bold tracking-[-0.02em] text-[#F5F5F7] m-0 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[15px] text-white/60 leading-[1.6] m-0">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capacity Estimator */}
      <section className="px-6 md:px-10 py-24 bg-[#0D0D0D] border-t border-[#1f1f1f]">
        <div className="max-w-[1040px] mx-auto bg-[#121212] border border-[#1f1f1f] rounded-[24px] p-7 md:p-10 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="blueprint-mono text-[#FF7302] mb-3">
              {copy.calculator.eyebrow}
            </div>
            <h2 className="font-display text-[30px] md:text-[36px] font-bold tracking-[-0.03em] leading-[1.06] text-[#F5F5F7] m-0 mb-3">
              {copy.calculator.title}
            </h2>
            <p className="text-[15px] text-white/60 leading-[1.6] m-0 mb-6">
              {copy.calculator.subtitle}
            </p>

            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-sm font-medium text-[#F5F5F7] mb-2">
                  <span>{copy.calculator.dailyCallsLabel}</span>
                  <span className="font-mono-alt font-bold text-[#FF7302]">
                    {dailyCalls.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={2500}
                  step={50}
                  value={dailyCalls}
                  onChange={(e) => setDailyCalls(Number(e.target.value))}
                  className="w-full accent-[#FF7302] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm font-medium text-[#F5F5F7] mb-2">
                  <span>{copy.calculator.avgMinutesLabel}</span>
                  <span className="font-mono-alt font-bold text-[#FF7302]">
                    {avgMinutes.toFixed(1)} min
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={8}
                  step={0.2}
                  value={avgMinutes}
                  onChange={(e) => setAvgMinutes(Number(e.target.value))}
                  className="w-full accent-[#FF7302] cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="bg-[#0D0D0D] border border-[#1f1f1f] rounded-2xl p-6 md:p-7 flex flex-col justify-between gap-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#141414] rounded-xl p-4 border border-white/[0.08]">
                <div className="text-xs text-white/50 mb-1">
                  {copy.calculator.monthlyTalkMinutes}
                </div>
                <div className="font-mono-alt text-2xl md:text-3xl font-bold text-[#F5F5F7]">
                  {monthlyMinutes.toLocaleString()}
                </div>
              </div>
              <div className="bg-[#141414] rounded-xl p-4 border border-white/[0.08]">
                <div className="text-xs text-white/50 mb-1">
                  {copy.calculator.agentsNeededLabel}
                </div>
                <div className="font-mono-alt text-2xl md:text-3xl font-bold text-[#FF7302]">
                  {equivalentSeats}
                </div>
              </div>
            </div>

            <p className="text-[13px] text-white/55 leading-[1.55] m-0">
              {copy.calculator.billingNote}
            </p>

            <button
              type="button"
              onClick={() =>
                onOpenDemo(
                  `Call center (${dailyCalls} llamadas/día, ${monthlyMinutes.toLocaleString()} min/mes)`
                )
              }
              className="inline-flex items-center justify-center gap-2 bg-[#FF7302] hover:bg-[#FF590E] text-white rounded-full py-3 px-6 text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>{copy.calculator.cta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
