import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { MbareteEmblem } from './MbareteBrand';
import type { CallScript, Language, TranslationContent } from '../data/translations';

interface CallPlayerProps {
  scripts: CallScript[];
  labels: TranslationContent['hero']['player'];
  lang: Language;
}

const BAR_HEIGHTS = [
  0.28, 0.45, 0.72, 0.56, 0.92, 0.64, 0.38, 0.84, 0.95, 0.52,
  0.41, 0.78, 0.88, 0.46, 0.62, 0.96, 0.74, 0.35, 0.58, 0.86,
  0.91, 0.48, 0.66, 0.82, 0.54, 0.39, 0.76, 0.93, 0.61, 0.44,
  0.71, 0.85, 0.50, 0.34, 0.68, 0.89, 0.57, 0.42, 0.75, 0.60,
  0.36, 0.49, 0.31, 0.24,
];

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export const CallPlayer: React.FC<CallPlayerProps> = ({ scripts, labels, lang }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [tick, setTick] = useState(0);
  const speechActiveRef = useRef(false);

  const safeIndex = activeIndex % scripts.length;
  const current = scripts[safeIndex];
  const duration = current.durationSeconds;

  // Progress timer + waveform animation tick
  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setTick((t) => t + 1);
      setElapsed((prev) => {
        if (prev + 0.1 >= duration) {
          setActiveIndex((idx) => (idx + 1) % scripts.length);
          return 0;
        }
        return prev + 0.1;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [isPlaying, duration, scripts.length]);

  // Cancel speech synthesis on unmount or script change
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakConversation = (script: CallScript) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    speechActiveRef.current = true;

    const locale = lang === 'es' ? 'es-MX' : 'en-US';
    const callerUtt = new SpeechSynthesisUtterance(script.caller);
    callerUtt.lang = locale;
    callerUtt.rate = 1.02;
    callerUtt.pitch = 0.92;

    const agentUtt = new SpeechSynthesisUtterance(script.agent);
    agentUtt.lang = locale;
    agentUtt.rate = 1.04;
    agentUtt.pitch = 1.05;

    callerUtt.onend = () => {
      if (speechActiveRef.current) {
        window.speechSynthesis.speak(agentUtt);
      }
    };

    window.speechSynthesis.speak(callerUtt);
  };

  useEffect(() => {
    if (voiceEnabled && isPlaying) {
      speakConversation(current);
    } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      speechActiveRef.current = false;
      window.speechSynthesis.cancel();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [voiceEnabled, safeIndex, isPlaying, lang]);

  const selectScript = (index: number) => {
    setActiveIndex((index + scripts.length) % scripts.length);
    setElapsed(0);
    setIsPlaying(true);
  };

  const progress = Math.min(1, elapsed / duration);

  // Progressive transcript reveal synced with playback progress
  const callerRevealRatio = Math.min(1, progress / 0.34);
  const agentRevealRatio = progress <= 0.32 ? 0 : Math.min(1, (progress - 0.32) / 0.56);

  const visibleCallerText = useMemo(() => {
    const chars = Math.max(8, Math.floor(current.caller.length * callerRevealRatio));
    return current.caller.slice(0, chars);
  }, [current.caller, callerRevealRatio]);

  const visibleAgentText = useMemo(() => {
    if (agentRevealRatio <= 0) return '';
    const chars = Math.floor(current.agent.length * agentRevealRatio);
    return current.agent.slice(0, chars);
  }, [current.agent, agentRevealRatio]);

  const showSummary = progress >= 0.72 || !isPlaying;

  return (
    <div id="player" className="relative mt-7 max-w-[860px] mx-auto z-[3] text-left">
      <div
        className="absolute -inset-6 -z-10 blur-[24px] opacity-40 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.45), transparent 65%)' }}
      />

      <div className="relative bg-[#0b0b0b] text-white rounded-[20px] p-4 md:p-5 overflow-hidden border border-white/15 shadow-[0_40px_90px_-20px_rgba(0,0,0,0.5)]">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5">
            <MbareteEmblem sizeClass="w-7 h-7 border-white/15" alt="Mbarete AI" />
            <span
              className="w-2 h-2 rounded-full bg-[#ff4545]"
              style={{
                boxShadow: '0 0 0 4px rgba(255,69,69,0.22)',
                animation: isPlaying ? 'heroLiveDot 1.6s ease-in-out infinite' : 'none',
              }}
            />
            <span className="font-mono-alt text-[11px] md:text-[11.5px] tracking-[1.4px] text-[#bbb] uppercase">
              {lang === 'es' ? 'LLAMADA' : 'CALL'}{' '}
              <b className="text-white">{current.callNumber}</b> · {current.contextLabel}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setVoiceEnabled((v) => !v)}
              title={voiceEnabled ? labels.voiceOn : labels.voiceOff}
              className={`h-8 px-2.5 rounded-full border text-[11px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                voiceEnabled
                  ? 'bg-[#FF7302]/20 border-[#FF7302] text-[#ffb067]'
                  : 'bg-white/5 border-white/10 text-[#bbb] hover:bg-white/15 hover:text-white'
              }`}
            >
              {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{voiceEnabled ? labels.voiceOn : labels.voiceOff}</span>
            </button>

            <button
              type="button"
              onClick={() => selectScript(safeIndex - 1)}
              aria-label={labels.previous}
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center transition-colors cursor-pointer"
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? labels.pause : labels.play}
              className="w-9 h-9 rounded-full bg-[#FF7302] hover:bg-[#FF590E] border border-[#FF7302] flex items-center justify-center transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-white text-white" />
              ) : (
                <Play className="w-4 h-4 fill-white text-white ml-0.5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => selectScript(safeIndex + 1)}
              aria-label={labels.next}
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center transition-colors cursor-pointer"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>

            <span className="font-mono-alt text-[12px] text-[#9a9a9a] ml-1 whitespace-nowrap">
              {formatTime(elapsed)} / {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* Interactive waveform scrubber */}
        <div
          role="slider"
          aria-label="Audio timeline"
          aria-valuemin={0}
          aria-valuemax={duration}
          aria-valuenow={Math.floor(elapsed)}
          tabIndex={0}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            setElapsed(ratio * duration);
          }}
          className="h-[52px] flex items-center justify-between gap-[3px] px-1 py-1 cursor-pointer select-none"
        >
          {BAR_HEIGHTS.map((baseHeight, i) => {
            const barProgress = i / BAR_HEIGHTS.length;
            const passed = barProgress <= progress;
            const jitter = isPlaying
              ? 0.78 + 0.35 * Math.abs(Math.sin(tick * 0.45 + i * 0.7))
              : 1;
            const scaleY = Math.max(0.18, Math.min(1, baseHeight * jitter));
            return (
              <span
                key={i}
                className={`flex-1 h-full rounded-full origin-center transition-colors duration-150 ${
                  passed ? 'bg-[#FF7302]' : 'bg-white/20 hover:bg-white/35'
                }`}
                style={{
                  transform: `scaleY(${scaleY})`,
                  transition: 'transform 120ms ease-out, background-color 150ms ease',
                }}
              />
            );
          })}
        </div>

        {/* Script selector tabs */}
        <div className="flex flex-wrap items-center gap-1.5 mt-1 mb-2.5">
          {scripts.map((sc, idx) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => selectScript(idx)}
              className={`px-2.5 py-1 rounded-md font-mono-alt text-[10.5px] uppercase tracking-wider transition-colors cursor-pointer ${
                idx === safeIndex
                  ? 'bg-white/15 text-white font-semibold'
                  : 'bg-white/[0.04] text-[#8f8f8f] hover:text-white hover:bg-white/10'
              }`}
            >
              {sc.callNumber} · {sc.id}
            </button>
          ))}
        </div>

        {/* Live transcript box */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-3 md:px-4 flex flex-col gap-2 font-mono-alt text-[12.5px] leading-[1.45] min-h-[82px]">
          <div className="flex gap-2.5 items-baseline">
            <span className="text-[10.5px] tracking-[1px] uppercase font-bold text-[#8ab4f8] min-w-[60px] shrink-0">
              {labels.callerLabel}
            </span>
            <span className="text-[#eaeaea] flex-1">
              {isPlaying ? visibleCallerText : current.caller}
            </span>
          </div>

          <div className="flex gap-2.5 items-baseline">
            <span className="text-[10.5px] tracking-[1px] uppercase font-bold text-[#FF7302] min-w-[68px] shrink-0">
              {labels.agentLabel}
            </span>
            <span className="text-[#eaeaea] flex-1">
              {isPlaying ? visibleAgentText : current.agent}
              {isPlaying && (
                <span
                  className="inline-block w-[7px] h-[14px] align-text-bottom ml-1 bg-[#FF7302]"
                  style={{ animation: 'heroBlink 1s infinite' }}
                />
              )}
            </span>
          </div>
        </div>

        {/* Order confirmation & channel sync bar */}
        <div
          className={`mt-2.5 flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg font-mono-alt text-[11px] transition-opacity duration-300 ${
            showSummary ? 'opacity-100' : 'opacity-65'
          }`}
          style={{
            background: 'rgba(29,138,91,0.16)',
            border: '1px solid rgba(29,138,91,0.34)',
            color: '#a3e3be',
          }}
        >
          <span className="inline-flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 shrink-0" />
            <span>{current.orderSummary}</span>
          </span>
          <span className="hidden sm:flex items-center gap-1.5 text-[10.5px] text-[#d6f5e3]">
            {current.channels.map((ch, idx) => (
              <React.Fragment key={ch}>
                {idx > 0 && <span aria-hidden="true">·</span>}
                <span>{ch}</span>
              </React.Fragment>
            ))}
          </span>
        </div>
      </div>
    </div>
  );
};
