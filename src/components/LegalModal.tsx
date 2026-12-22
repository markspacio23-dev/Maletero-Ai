import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import type { TranslationContent } from '../data/translations';

interface LegalModalProps {
  type: 'terms' | 'privacy' | null;
  onClose: () => void;
  copy: TranslationContent['legal'];
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose, copy }) => {
  useEffect(() => {
    if (!type) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [type, onClose]);

  if (!type) return null;

  const isTerms = type === 'terms';
  const title = isTerms ? copy.termsTitle : copy.privacyTitle;
  const updated = isTerms ? copy.termsUpdated : copy.privacyUpdated;
  const paragraphs = isTerms ? copy.termsParagraphs : copy.privacyParagraphs;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[560px] bg-[#121212] border border-white/15 rounded-[24px] p-6 md:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h2
              id="legal-modal-title"
              className="font-display text-2xl font-bold text-[#F5F5F7] m-0"
            >
              {title}
            </h2>
            <p className="font-mono-alt text-[11px] text-white/45 m-0 mt-1">{updated}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-[#F5F5F7] hover:bg-white/15 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 text-sm text-white/70 leading-relaxed">
          {paragraphs.map((p, idx) => (
            <p key={idx} className="m-0">
              {p}
            </p>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="bg-[#F5F5F7] text-[#0D0D0D] rounded-full px-5 py-2 text-xs font-semibold hover:bg-white cursor-pointer"
          >
            {copy.close}
          </button>
        </div>
      </div>
    </div>
  );
};
