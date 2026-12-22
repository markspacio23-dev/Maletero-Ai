import React from 'react';
import { Check, Minus, X, Sparkles } from 'lucide-react';
import type { Language } from '../data/translations';

interface ComparisonSectionProps {
  lang: Language;
  onOpenDemo: (industry?: string) => void;
}

interface ComparisonRow {
  metric: string;
  mbarete: string;
  mbareteWin?: boolean;
  traditional: string;
  traditionalType: 'bad' | 'neutral';
  ivr: string;
  ivrType: 'bad' | 'neutral';
}

const COPY: Record<
  Language,
  {
    eyebrow: string;
    titleStart: string;
    titleItalic: string;
    subtitle: string;
    colMetric: string;
    colMbarete: string;
    colMbareteBadge: string;
    colTraditional: string;
    colIvr: string;
    rows: ComparisonRow[];
    cta: string;
    ctaNote: string;
  }
> = {
  es: {
    eyebrow: 'Comparativa directa',
    titleStart: 'Por qué los líderes dejan atrás ',
    titleItalic: 'el modelo tradicional.',
    subtitle:
      'Una comparación clara entre operar con Mbarete AI, un call center humano convencional y los bots IVR rígidos de "presiona 1".',
    colMetric: 'Capacidad operativa',
    colMbarete: 'Mbarete AI',
    colMbareteBadge: 'VENTAJA SOBERANA',
    colTraditional: 'Call center tradicional',
    colIvr: 'Bots IVR genéricos',
    cta: 'Probar diferencia en vivo',
    ctaNote: 'Demo de 15 min con tu propio número o guion comercial',
    rows: [
      {
        metric: 'Tiempo de respuesta',
        mbarete: 'Al primer ring (< 0.8s)',
        mbareteWin: true,
        traditional: '30s – 8 min en cola',
        traditionalType: 'bad',
        ivr: 'Menú largo antes de hablar',
        ivrType: 'bad',
      },
      {
        metric: 'Costo por llamada perdida / buzón',
        mbarete: '$0 · Solo minuto efectivo',
        mbareteWin: true,
        traditional: 'Sueldo fijo + ociosidad',
        traditionalType: 'bad',
        ivr: 'Licencia por asiento / mes',
        ivrType: 'neutral',
      },
      {
        metric: 'Concurrencia en hora pico',
        mbarete: '100+ llamadas simultáneas',
        mbareteWin: true,
        traditional: 'Limitada a estaciones libres',
        traditionalType: 'bad',
        ivr: 'Alta, pero tasa de abandono alta',
        ivrType: 'neutral',
      },
      {
        metric: 'Idiomas y modismos regionales',
        mbarete: 'ES / EN / PT + acentos reales',
        mbareteWin: true,
        traditional: 'Requiere contratar bilingües',
        traditionalType: 'neutral',
        ivr: 'Frases rígidas y robóticas',
        ivrType: 'bad',
      },
      {
        metric: 'Ejecución local soberana (Edge)',
        mbarete: 'Termux + llama-server + WAL',
        mbareteWin: true,
        traditional: 'No aplica',
        traditionalType: 'bad',
        ivr: 'Solo nube de terceros',
        ivrType: 'bad',
      },
      {
        metric: 'Sync en vivo con POS / WhatsApp / CRM',
        mbarete: 'Automático en cada llamada',
        mbareteWin: true,
        traditional: 'Carga manual post-llamada',
        traditionalType: 'neutral',
        ivr: 'Integraciones costosas',
        ivrType: 'neutral',
      },
      {
        metric: 'Puesta en marcha',
        mbarete: '48 horas en tu número actual',
        mbareteWin: true,
        traditional: '4 – 8 semanas de reclutamiento',
        traditionalType: 'bad',
        ivr: '2 – 4 semanas de árboles',
        ivrType: 'neutral',
      },
    ],
  },
  en: {
    eyebrow: 'Side-by-side comparison',
    titleStart: 'Why fast teams leave ',
    titleItalic: 'legacy systems behind.',
    subtitle:
      'A direct look at how Mbarete AI compares against traditional human call centers and rigid "press 1" IVR bots.',
    colMetric: 'Operational capability',
    colMbarete: 'Mbarete AI',
    colMbareteBadge: 'SOVEREIGN EDGE',
    colTraditional: 'Traditional call center',
    colIvr: 'Generic IVR bots',
    cta: 'See the difference live',
    ctaNote: '15-min demo using your own phone flow or sales script',
    rows: [
      {
        metric: 'Answer speed',
        mbarete: 'First ring (< 0.8s)',
        mbareteWin: true,
        traditional: '30s – 8 min hold queue',
        traditionalType: 'bad',
        ivr: 'Long menu before help',
        ivrType: 'bad',
      },
      {
        metric: 'Cost on voicemails / missed rings',
        mbarete: '$0 · Pay per live minute',
        mbareteWin: true,
        traditional: 'Fixed payroll + idle time',
        traditionalType: 'bad',
        ivr: 'Monthly per-seat licensing',
        ivrType: 'neutral',
      },
      {
        metric: 'Peak-hour concurrency',
        mbarete: '100+ simultaneous calls',
        mbareteWin: true,
        traditional: 'Capped by available seats',
        traditionalType: 'bad',
        ivr: 'High, but high drop-off rate',
        ivrType: 'neutral',
      },
      {
        metric: 'Languages & regional accents',
        mbarete: 'ES / EN / PT + real slang',
        mbareteWin: true,
        traditional: 'Requires bilingual hiring',
        traditionalType: 'neutral',
        ivr: 'Rigid, robotic prompts',
        ivrType: 'bad',
      },
      {
        metric: 'Sovereign local edge execution',
        mbarete: 'Termux + llama-server + WAL',
        mbareteWin: true,
        traditional: 'Not applicable',
        traditionalType: 'bad',
        ivr: 'Third-party cloud only',
        ivrType: 'bad',
      },
      {
        metric: 'Live POS / WhatsApp / CRM sync',
        mbarete: 'Automated on every call',
        mbareteWin: true,
        traditional: 'Manual after-call entry',
        traditionalType: 'neutral',
        ivr: 'Costly custom connectors',
        ivrType: 'neutral',
      },
      {
        metric: 'Time to go live',
        mbarete: '48 hours on your current line',
        mbareteWin: true,
        traditional: '4 – 8 weeks hiring & training',
        traditionalType: 'bad',
        ivr: '2 – 4 weeks building trees',
        ivrType: 'neutral',
      },
    ],
  },
};

export const ComparisonSection: React.FC<ComparisonSectionProps> = ({ lang, onOpenDemo }) => {
  const c = COPY[lang];

  return (
    <section
      id="comparativa"
      className="relative scroll-mt-20 bg-[#0D0D0D] border-t border-[#1f1f1f] px-6 md:px-10 py-24 md:py-32"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-[700px]">
            <div className="blueprint-mono text-[#FF7302] mb-5 flex items-center gap-3">
              <span className="inline-block w-6 h-px bg-[#FF7302]" aria-hidden="true" />
              <span>{c.eyebrow}</span>
            </div>
            <h2 className="font-display text-[36px] md:text-[52px] font-bold tracking-[-0.03em] leading-[1.02] text-[#F5F5F7]">
              {c.titleStart}
              <em className="font-serif italic font-normal text-[#FF7302]">{c.titleItalic}</em>
            </h2>
          </div>
          <p className="text-[16px] leading-[1.6] text-white/60 max-w-[400px] lg:text-right">
            {c.subtitle}
          </p>
        </div>

        {/* Comparison Matrix */}
        <div className="overflow-x-auto rounded-2xl border border-[#1f1f1f] bg-[#121212]">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#1f1f1f]">
                <th className="py-5 px-6 blueprint-mono text-white/40 font-medium w-[28%]">
                  {c.colMetric}
                </th>
                <th className="py-5 px-6 bg-[#FF7302]/[0.08] border-x border-[#FF7302]/25 w-[26%]">
                  <div className="flex items-center gap-2 text-[#F5F5F7] font-display text-[17px] font-bold">
                    <Sparkles className="w-4 h-4 text-[#FF7302]" />
                    <span>{c.colMbarete}</span>
                  </div>
                  <span className="block font-mono-alt text-[9.5px] tracking-[0.18em] text-[#FF7302] mt-1">
                    {c.colMbareteBadge}
                  </span>
                </th>
                <th className="py-5 px-6 font-display text-[15px] font-semibold text-white/65 w-[23%]">
                  {c.colTraditional}
                </th>
                <th className="py-5 px-6 font-display text-[15px] font-semibold text-white/65 w-[23%]">
                  {c.colIvr}
                </th>
              </tr>
            </thead>
            <tbody>
              {c.rows.map((row) => (
                <tr
                  key={row.metric}
                  className="border-b border-[#1f1f1f] last:border-b-0 hover:bg-white/[0.02] transition-colors"
                >
                  <td className="py-4 px-6 text-[14.5px] font-medium text-white/85">
                    {row.metric}
                  </td>
                  <td className="py-4 px-6 bg-[#FF7302]/[0.05] border-x border-[#FF7302]/20">
                    <div className="flex items-center gap-2.5 text-[14px] font-semibold text-[#F5F5F7]">
                      <span className="w-5 h-5 rounded-full bg-[#FF7302]/20 text-[#FF7302] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>{row.mbarete}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-[13.5px] text-white/55">
                    <div className="flex items-center gap-2">
                      {row.traditionalType === 'bad' ? (
                        <X className="w-4 h-4 text-red-400/75 shrink-0" />
                      ) : (
                        <Minus className="w-4 h-4 text-white/35 shrink-0" />
                      )}
                      <span>{row.traditional}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-[13.5px] text-white/55">
                    <div className="flex items-center gap-2">
                      {row.ivrType === 'bad' ? (
                        <X className="w-4 h-4 text-red-400/75 shrink-0" />
                      ) : (
                        <Minus className="w-4 h-4 text-white/35 shrink-0" />
                      )}
                      <span>{row.ivr}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom inline action */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-1">
          <p className="font-mono-alt text-[12px] text-white/45 tracking-wide">
            {c.ctaNote}
          </p>
          <button
            type="button"
            onClick={() => onOpenDemo(lang === 'es' ? 'Comparativa / Demo' : 'Comparison / Demo')}
            className="inline-flex items-center justify-center gap-2 bg-[#F5F5F7] hover:bg-white text-[#0D0D0D] rounded-full px-6 py-3 font-semibold text-[13.5px] transition-all hover:-translate-y-px cursor-pointer"
          >
            <span>{c.cta}</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
};
