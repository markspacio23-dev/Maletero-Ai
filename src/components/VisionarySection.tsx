import React, { useState } from 'react';
import { Cpu, Network, Radio, ShieldCheck, Zap, ArrowUpRight } from 'lucide-react';
import type { Language } from '../data/translations';

interface VisionarySectionProps {
  lang: Language;
  onOpenEdgeNode: () => void;
}

interface Pillar {
  id: string;
  code: string;
  label: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  icon: 'cpu' | 'network' | 'radio';
  pipeline: { step: string; detail: string; ms: string }[];
}

const COPY: Record<
  Language,
  {
    eyebrow: string;
    titleStart: string;
    titleItalic: string;
    subtitle: string;
    openConsoleCta: string;
    pipelineTitle: string;
    badge: string;
    pillars: Pillar[];
  }
> = {
  es: {
    eyebrow: 'Visión 2026 – 2030',
    titleStart: 'Arquitectura de voz ',
    titleItalic: 'soberana y autónoma.',
    subtitle:
      'Mientras otros revenden wrappers lentos en la nube, Mbarete AI nace como un ecosistema híbrido capaz de correr en la nube o directamente en tu nodo local ARM64.',
    openConsoleCta: 'Abrir diagnóstico Nodo Edge',
    pipelineTitle: 'Flujo autónomo en una sola llamada',
    badge: 'ARQUITECTURA DE BORDE',
    pillars: [
      {
        id: 'edge',
        code: '01',
        label: 'Inferencia Soberana',
        title: 'Tu IA corre en tu propio hardware.',
        description:
          'Con el puente Python + base de datos WAL + llama-server (llama.cpp), Mbarete Edge procesa decisiones críticas en local. Si cae internet, tus pedidos y registros siguen intactos.',
        metric: '0%',
        metricLabel: 'Dependencia obligatoria de terceros',
        icon: 'cpu',
        pipeline: [
          { step: 'Audio entrante', detail: 'Captura SIP / línea local sin cola', ms: '12 ms' },
          { step: 'llama-server local', detail: 'Modelo destilado GGUF en puerto 8080', ms: '185 ms' },
          { step: 'SQLite WAL atómico', detail: 'Escritura segura ante cortes de luz', ms: '4 ms' },
          { step: 'Respuesta natural', detail: 'Síntesis de voz con tono humano', ms: '240 ms' },
        ],
      },
      {
        id: 'memory',
        code: '02',
        label: 'Memoria Comercial Viva',
        title: 'Cada llamada recuerda al cliente.',
        description:
          'Mbarete AI construye un grafo en vivo por cliente: último pedido, alérgenos, dirección frecuente, objeciones previas y horario preferido de contacto para cerrar más rápido.',
        metric: '3.2x',
        metricLabel: 'Mayor velocidad de recompra',
        icon: 'network',
        pipeline: [
          { step: 'Identificación', detail: 'Reconoce número y último historial', ms: '18 ms' },
          { step: 'Contexto activo', detail: 'Carga alérgenos, dirección y saldo', ms: '32 ms' },
          { step: 'Sugerencia útil', detail: 'Propone repetir pedido favorito en 1 frase', ms: '140 ms' },
          { step: 'Actualización', detail: 'Actualiza CRM y preferencias al colgar', ms: '22 ms' },
        ],
      },
      {
        id: 'orchestration',
        code: '03',
        label: 'Enjambre Multi-Agente',
        title: 'Una llamada dispara 4 operaciones.',
        description:
          'Al terminar de hablar, Mbarete AI no solo cuelga: manda la comanda a cocina, genera el link de pago por WhatsApp, reserva el envío y tipifica el evento en tu panel.',
        metric: '4 en 1',
        metricLabel: 'Acciones simultáneas por llamada',
        icon: 'radio',
        pipeline: [
          { step: 'Agente Voz', detail: 'Cierra intención y confirma totales', ms: '0.0s' },
          { step: 'Agente Cocina/POS', detail: 'Inyecta comanda con modificadores', ms: '0.3s' },
          { step: 'Agente WhatsApp', detail: 'Envía resumen + link de pago digital', ms: '0.6s' },
          { step: 'Agente CRM', detail: 'Tipifica resultado y actualiza métricas', ms: '0.9s' },
        ],
      },
    ],
  },
  en: {
    eyebrow: 'Vision 2026 – 2030',
    titleStart: 'Sovereign, autonomous ',
    titleItalic: 'voice architecture.',
    subtitle:
      'While others resell slow cloud wrappers, Mbarete AI is engineered as a hybrid ecosystem built to run in the cloud or directly on your own ARM64 edge node.',
    openConsoleCta: 'Open Edge Node diagnostics',
    pipelineTitle: 'Autonomous flow inside one call',
    badge: 'EDGE ARCHITECTURE',
    pillars: [
      {
        id: 'edge',
        code: '01',
        label: 'Sovereign Inference',
        title: 'Your AI runs on your own hardware.',
        description:
          'Using the Python bridge + SQLite WAL + llama-server (llama.cpp), Mbarete Edge executes critical decisions locally. Even if connectivity drops, your records remain atomic and safe.',
        metric: '0%',
        metricLabel: 'Forced vendor lock-in',
        icon: 'cpu',
        pipeline: [
          { step: 'Inbound audio', detail: 'SIP / local line capture with zero queue', ms: '12 ms' },
          { step: 'Local llama-server', detail: 'Distilled GGUF model on port 8080', ms: '185 ms' },
          { step: 'Atomic SQLite WAL', detail: 'Crash-safe local transaction commit', ms: '4 ms' },
          { step: 'Human response', detail: 'Natural low-latency voice output', ms: '240 ms' },
        ],
      },
      {
        id: 'memory',
        code: '02',
        label: 'Live Commerce Memory',
        title: 'Every call remembers the customer.',
        description:
          'Mbarete AI maintains a live per-customer graph: last order, allergens, saved address, past objections, and preferred callback hours to close faster.',
        metric: '3.2x',
        metricLabel: 'Faster repeat order rate',
        icon: 'network',
        pipeline: [
          { step: 'Caller lookup', detail: 'Matches number and prior history', ms: '18 ms' },
          { step: 'Active context', detail: 'Loads allergens, address, and balance', ms: '32 ms' },
          { step: 'Smart prompt', detail: 'Offers one-phrase favorite reorder', ms: '140 ms' },
          { step: 'Graph update', detail: 'Syncs CRM preferences on hang-up', ms: '22 ms' },
        ],
      },
      {
        id: 'orchestration',
        code: '03',
        label: 'Multi-Agent Swarm',
        title: 'One call triggers 4 live actions.',
        description:
          'Mbarete AI does more than talk: it pushes the ticket to kitchen POS, texts a WhatsApp payment link, schedules dispatch, and logs the CRM outcome automatically.',
        metric: '4 in 1',
        metricLabel: 'Parallel actions per call',
        icon: 'radio',
        pipeline: [
          { step: 'Voice Agent', detail: 'Confirms intent and order totals', ms: '0.0s' },
          { step: 'Kitchen/POS Agent', detail: 'Injects ticket with modifiers', ms: '0.3s' },
          { step: 'WhatsApp Agent', detail: 'Texts summary + payment link', ms: '0.6s' },
          { step: 'CRM Agent', detail: 'Logs disposition and live KPIs', ms: '0.9s' },
        ],
      },
    ],
  },
};

export const VisionarySection: React.FC<VisionarySectionProps> = ({ lang, onOpenEdgeNode }) => {
  const c = COPY[lang];
  const [activeId, setActiveId] = useState(c.pillars[0].id);
  const active = c.pillars.find((p) => p.id === activeId) ?? c.pillars[0];

  const renderIcon = (icon: Pillar['icon']) => {
    if (icon === 'cpu') return <Cpu className="w-4 h-4" />;
    if (icon === 'network') return <Network className="w-4 h-4" />;
    return <Radio className="w-4 h-4" />;
  };

  return (
    <section
      id="vision"
      className="relative scroll-mt-20 bg-[#0D0D0D] border-t border-[#1f1f1f] px-6 md:px-10 py-24 md:py-32 overflow-hidden"
    >
      {/* Subtle radial ambient glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[420px] opacity-25"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255,115,2,0.35), transparent 70%)',
        }}
      />

      <div className="relative max-w-[1200px] mx-auto">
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
          <p className="text-[16px] leading-[1.6] text-white/60 max-w-[420px] lg:text-right">
            {c.subtitle}
          </p>
        </div>

        {/* Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#1f1f1f] border border-[#1f1f1f] rounded-t-2xl overflow-hidden">
          {c.pillars.map((pillar) => {
            const isSelected = pillar.id === active.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveId(pillar.id)}
                className={`p-6 text-left transition-colors cursor-pointer relative ${
                  isSelected
                    ? 'bg-[#161616] text-[#F5F5F7]'
                    : 'bg-[#101010] text-white/55 hover:bg-[#141414] hover:text-white/85'
                }`}
              >
                {isSelected && (
                  <span
                    className="absolute top-0 left-0 right-0 h-[2px] bg-[#FF7302]"
                    aria-hidden="true"
                  />
                )}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`font-mono-alt text-[11px] tracking-[0.18em] ${
                      isSelected ? 'text-[#FF7302]' : 'text-white/35'
                    }`}
                  >
                    {pillar.code} · {c.badge}
                  </span>
                  <span className={isSelected ? 'text-[#FF7302]' : 'text-white/35'}>
                    {renderIcon(pillar.icon)}
                  </span>
                </div>
                <div className="font-display text-[19px] font-bold tracking-tight">
                  {pillar.label}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Showcase Panel */}
        <div className="border-x border-b border-[#1f1f1f] rounded-b-2xl bg-[#121212] p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Narrative + Metric */}
          <div className="lg:col-span-6">
            <h3 className="font-display text-[28px] md:text-[34px] font-bold tracking-[-0.025em] leading-[1.08] text-[#F5F5F7]">
              {active.title}
            </h3>
            <p className="mt-4 text-[15.5px] leading-[1.65] text-white/65">
              {active.description}
            </p>

            <div className="mt-8 pt-6 border-t border-[#1f1f1f] flex flex-wrap items-end justify-between gap-6">
              <div>
                <div className="font-display text-[40px] md:text-[48px] font-bold leading-none text-[#FF7302] tracking-[-0.03em]">
                  {active.metric}
                </div>
                <div className="font-mono-alt text-[11px] uppercase tracking-[0.16em] text-white/45 mt-2">
                  {active.metricLabel}
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenEdgeNode}
                className="inline-flex items-center gap-2 rounded-full border border-[#FF7302]/40 bg-[#FF7302]/10 hover:bg-[#FF7302]/20 text-[#ffb067] px-4 py-2.5 font-mono-alt text-[12px] transition-colors cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>{c.openConsoleCta}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Live Execution Pipeline */}
          <div className="lg:col-span-6 bg-[#0D0D0D] border border-[#1f1f1f] rounded-xl p-5 md:p-6">
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#1f1f1f]">
              <span className="blueprint-mono text-white/50">{c.pipelineTitle}</span>
              <span className="inline-flex items-center gap-1.5 font-mono-alt text-[10.5px] text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>WAL · ATOMIC</span>
              </span>
            </div>

            <div className="space-y-3">
              {active.pipeline.map((item, idx) => (
                <div
                  key={item.step}
                  className="flex items-start justify-between gap-4 p-3.5 rounded-lg bg-[#141414] border border-white/[0.06] hover:border-[#FF7302]/30 transition-colors"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="font-mono-alt text-[11px] text-[#FF7302] pt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <div>
                      <div className="text-[14px] font-semibold text-[#F5F5F7]">
                        {item.step}
                      </div>
                      <div className="text-[12.5px] text-white/50 mt-0.5">
                        {item.detail}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono-alt text-[11px] text-white/45 shrink-0 pt-0.5">
                    {item.ms}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
