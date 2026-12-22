import React, { useState } from 'react';
import { ArrowRight, Check, Plus } from 'lucide-react';
import type { DashboardRow, TranslationContent } from '../data/translations';

interface IndustriesSectionProps {
  copy: TranslationContent['industries'];
  onGoCallCenters: () => void;
  onOpenDemo: (industry?: string) => void;
}

const InteractivePanel: React.FC<{
  label: string;
  title: string;
  initialRows: DashboardRow[];
  simulatedPool: DashboardRow[];
  simulateLabel: string;
  inspectHint: string;
}> = ({ label, title, initialRows, simulatedPool, simulateLabel, inspectHint }) => {
  const [rows, setRows] = useState<DashboardRow[]>(initialRows);
  const [selectedId, setSelectedId] = useState<string>(initialRows[0]?.id ?? '');
  const [simIndex, setSimIndex] = useState(0);

  // Reset rows when language changes
  React.useEffect(() => {
    setRows(initialRows);
    setSelectedId(initialRows[0]?.id ?? '');
  }, [initialRows]);

  const handleSimulate = () => {
    const nextItem = simulatedPool[simIndex % simulatedPool.length];
    const uniqueRow: DashboardRow = {
      ...nextItem,
      id: `${nextItem.id}-${Date.now()}`,
    };
    setRows((prev) => [uniqueRow, ...prev.slice(0, 4)]);
    setSelectedId(uniqueRow.id);
    setSimIndex((i) => i + 1);
  };

  const selectedRow = rows.find((r) => r.id === selectedId) ?? rows[0];

  return (
    <div className="bg-[#0D0D0D] rounded-2xl p-6 border border-[#1f1f1f] flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="font-mono-alt text-[10.5px] text-white/45 tracking-[1.2px] uppercase">
            {label}
          </div>
          <button
            type="button"
            onClick={handleSimulate}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#161616] border border-white/10 text-[11px] font-medium text-[#F5F5F7] hover:border-[#FF7302] hover:text-[#FF7302] transition-colors cursor-pointer"
          >
            <Plus className="w-3 h-3" />
            <span>{simulateLabel.replace(/^\+\s*/, '')}</span>
          </button>
        </div>

        <h4 className="font-serif italic text-[22px] m-0 mb-2 font-normal text-[#F5F5F7]">
          {title}
        </h4>

        <div className="divide-y divide-dashed divide-white/10">
          {rows.map((row) => {
            const isSelected = row.id === selectedId;
            return (
              <button
                key={row.id}
                type="button"
                onClick={() => setSelectedId(row.id)}
                className={`w-full text-left grid grid-cols-[50px_1fr_56px] gap-2.5 py-2.5 px-2 -mx-2 rounded-lg items-center text-[13px] transition-colors cursor-pointer ${
                  isSelected ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'
                }`}
              >
                <span className="text-white/40 font-mono-alt text-[11px]">{row.t}</span>
                <span className="font-semibold text-[#F5F5F7] truncate">{row.n}</span>
                <span
                  className={`font-mono-alt text-[10px] px-1.5 py-0.5 rounded text-center font-semibold ${
                    row.live
                      ? 'bg-[#FF7302]/20 text-[#ffb067]'
                      : 'bg-emerald-500/15 text-emerald-400'
                  }`}
                >
                  {row.s}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {selectedRow && (
        <div className="mt-4 pt-3 border-t border-white/10 text-xs text-white/55 flex flex-col gap-1">
          <div className="flex items-center justify-between gap-2 font-mono-alt text-[10.5px] text-white/40">
            <span>{selectedRow.channel}</span>
            <span>{inspectHint}</span>
          </div>
          <p className="text-[12.5px] text-[#F5F5F7] font-medium leading-snug m-0">
            {selectedRow.detail}
          </p>
        </div>
      )}
    </div>
  );
};

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({
  copy,
  onGoCallCenters,
  onOpenDemo,
}) => {
  return (
    <section id="industrias" className="px-6 md:px-10 py-24 border-t border-[#1f1f1f] bg-[#0D0D0D]">
      <div className="max-w-[1200px] mx-auto">
        <div className="max-w-[680px] mx-auto text-center mb-12">
          <h2
            className="font-display text-[#F5F5F7] tracking-[-0.03em] leading-[1.02] m-0 mb-3"
            style={{ fontSize: 'clamp(34px, 4.4vw, 56px)', fontWeight: 700, textWrap: 'balance' }}
          >
            {copy.titleStart}
            <em className="font-serif italic text-[#FF7302] font-normal text-[1.05em]">
              {copy.titleItalic}
            </em>
            {copy.titleEnd}
          </h2>
          <p className="text-[16px] text-white/60 leading-[1.55] max-w-[520px] mx-auto m-0">
            {copy.subtitle}
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {/* Restaurant Card */}
          <div
            id="restaurantes"
            className="relative scroll-mt-24 bg-[#121212] border border-[#1f1f1f] rounded-[24px] p-6 md:p-9 grid md:grid-cols-2 gap-8 items-stretch overflow-hidden"
          >
            <div className="flex flex-col justify-between">
              <div>
                <div className="blueprint-mono text-[#FF7302] mb-3">
                  {copy.restaurant.kicker}
                </div>
                <h3
                  className="font-display m-0 mb-3 tracking-[-0.03em] leading-[1.02] text-[#F5F5F7]"
                  style={{ fontSize: 'clamp(28px, 3.2vw, 42px)', fontWeight: 700 }}
                >
                  {copy.restaurant.title}
                </h3>
                <p className="text-[15px] text-white/65 leading-[1.6] m-0">
                  {copy.restaurant.body}
                </p>
                <ul className="list-none p-0 mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {copy.restaurant.features.map((feat) => (
                    <li key={feat} className="text-[13.5px] text-white/75 flex gap-2 items-start">
                      <Check className="w-4 h-4 text-[#FF7302] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <InteractivePanel
              label={copy.restaurant.panelLabel}
              title={copy.restaurant.panelTitle}
              initialRows={copy.restaurant.rows}
              simulatedPool={copy.restaurant.simulatedPool}
              simulateLabel={copy.simulateCall}
              inspectHint={copy.inspectHint}
            />
          </div>

          {/* Call Centers Card */}
          <div
            id="call-centers"
            className="relative scroll-mt-24 bg-[#121212] border border-[#1f1f1f] rounded-[24px] p-6 md:p-9 grid md:grid-cols-2 gap-8 items-stretch overflow-hidden"
          >
            <div className="flex flex-col justify-between">
              <div>
                <div className="blueprint-mono text-[#FF7302] mb-3">
                  {copy.callCenter.kicker}
                </div>
                <h3
                  className="font-display m-0 mb-3 tracking-[-0.03em] leading-[1.02] text-[#F5F5F7]"
                  style={{ fontSize: 'clamp(28px, 3.2vw, 42px)', fontWeight: 700 }}
                >
                  {copy.callCenter.title}
                </h3>
                <p className="text-[15px] text-white/65 leading-[1.6] m-0">
                  {copy.callCenter.body}
                </p>
                <ul className="list-none p-0 mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {copy.callCenter.features.map((feat) => (
                    <li key={feat} className="text-[13.5px] text-white/75 flex gap-2 items-start">
                      <Check className="w-4 h-4 text-[#FF7302] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={onGoCallCenters}
                  className="group inline-flex items-center gap-1.5 font-semibold text-[14px] text-[#F5F5F7] hover:text-[#FF7302] transition-colors cursor-pointer"
                >
                  <span>{copy.callCenter.more}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>

            <InteractivePanel
              label={copy.callCenter.panelLabel}
              title={copy.callCenter.panelTitle}
              initialRows={copy.callCenter.rows}
              simulatedPool={copy.callCenter.simulatedPool}
              simulateLabel={copy.simulateCall}
              inspectHint={copy.inspectHint}
            />
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 flex-wrap px-5 py-4 border-t border-dashed border-white/15 blueprint-mono text-white/45">
          <span>{copy.otherIndustry}</span>
          <button
            type="button"
            onClick={() => onOpenDemo('')}
            className="text-[#F5F5F7] font-semibold underline-offset-4 transition-colors hover:text-[#FF7302] hover:underline cursor-pointer"
          >
            {copy.otherIndustryCta}
          </button>
        </div>
      </div>
    </section>
  );
};
