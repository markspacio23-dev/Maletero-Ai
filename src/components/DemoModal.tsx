import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import type { TranslationContent } from '../data/translations';

interface DemoModalProps {
  open: boolean;
  initialIndustry?: string;
  onClose: () => void;
  onOpenPrivacy: () => void;
  copy: TranslationContent['contactForm'];
}

export const DemoModal: React.FC<DemoModalProps> = ({
  open,
  initialIndustry = '',
  onClose,
  onOpenPrivacy,
  copy,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [industry, setIndustry] = useState(initialIndustry);
  const [employees, setEmployees] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setIndustry(initialIndustry);
      setError(null);
      setSubmitted(false);
    }
  }, [open, initialIndustry]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError(copy.errors.MISSING_FIELDS);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError(copy.errors.INVALID_EMAIL);
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      setError(copy.errors.INVALID_PHONE);
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 550);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[540px] max-h-[92vh] overflow-y-auto bg-[#121212] border border-white/15 rounded-[24px] p-6 md:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2
              id="demo-modal-title"
              className="font-display text-[26px] font-bold tracking-[-0.02em] text-[#F5F5F7] m-0"
            >
              {copy.title}
            </h2>
            <p className="text-sm text-white/55 m-0 mt-1">{copy.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-[#F5F5F7] hover:bg-white/15 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="bg-[#0D0D0D] rounded-2xl border border-white/10 p-8 text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#F5F5F7] m-0 mb-2">
              {copy.successTitle}
            </h3>
            <p className="text-sm text-white/60 m-0 mb-6">{copy.successBody}</p>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center bg-[#F5F5F7] text-[#0D0D0D] rounded-full px-6 py-2.5 text-sm font-semibold hover:bg-white transition-colors cursor-pointer"
            >
              {copy.close}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {error && (
              <div
                role="alert"
                className="rounded-xl bg-red-500/15 border border-red-500/35 px-3.5 py-2.5 text-xs font-medium text-red-300"
              >
                {error}
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1.5">
                  {copy.name}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={copy.namePlaceholder}
                  className="w-full rounded-xl bg-[#0D0D0D] border border-white/15 px-3.5 py-2.5 text-sm text-[#F5F5F7] placeholder:text-white/30 focus:outline-none focus:border-[#FF7302]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1.5">
                  {copy.phone}
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={copy.phonePlaceholder}
                  className="w-full rounded-xl bg-[#0D0D0D] border border-white/15 px-3.5 py-2.5 text-sm text-[#F5F5F7] placeholder:text-white/30 focus:outline-none focus:border-[#FF7302]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1.5">
                  {copy.email}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={copy.emailPlaceholder}
                  className="w-full rounded-xl bg-[#0D0D0D] border border-white/15 px-3.5 py-2.5 text-sm text-[#F5F5F7] placeholder:text-white/30 focus:outline-none focus:border-[#FF7302]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1.5">
                  {copy.company}
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={copy.companyPlaceholder}
                  className="w-full rounded-xl bg-[#0D0D0D] border border-white/15 px-3.5 py-2.5 text-sm text-[#F5F5F7] placeholder:text-white/30 focus:outline-none focus:border-[#FF7302]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1.5">
                  {copy.industry}
                </label>
                <input
                  type="text"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  placeholder={copy.industryPlaceholder}
                  className="w-full rounded-xl bg-[#0D0D0D] border border-white/15 px-3.5 py-2.5 text-sm text-[#F5F5F7] placeholder:text-white/30 focus:outline-none focus:border-[#FF7302]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1.5">
                  {copy.employees}
                </label>
                <input
                  type="text"
                  value={employees}
                  onChange={(e) => setEmployees(e.target.value)}
                  placeholder={copy.employeesPlaceholder}
                  className="w-full rounded-xl bg-[#0D0D0D] border border-white/15 px-3.5 py-2.5 text-sm text-[#F5F5F7] placeholder:text-white/30 focus:outline-none focus:border-[#FF7302]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1.5">
                {copy.message}
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={copy.messagePlaceholder}
                className="w-full rounded-xl bg-[#0D0D0D] border border-white/15 px-3.5 py-2.5 text-sm text-[#F5F5F7] placeholder:text-white/30 focus:outline-none focus:border-[#FF7302] resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#FF7302] hover:bg-[#FF590E] disabled:opacity-60 text-white font-bold rounded-full py-3.5 text-sm transition-colors cursor-pointer"
            >
              {submitting ? copy.submitting : copy.submit}
            </button>

            <p className="text-center text-xs text-white/50 m-0">
              {copy.privacyPrefix}
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="underline text-white/85 hover:text-[#FF7302] cursor-pointer"
              >
                {copy.privacyLink}
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};
