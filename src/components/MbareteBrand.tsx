import React, { useState } from 'react';

export const MBARETE_LOGO_SRC = '/src/assets/images/mbarete_ai_logo_mark_1797313657043.jpg';
export const MARKSPACIO_LOGO_SRC = '/assets/aistudio/1797158587623_26615429.png';

export const MbareteIsotipo: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="3" y="6" width="3" height="24" rx="1.5" fill="#FF7302" />
    <rect x="8" y="11" width="3" height="19" rx="1.5" fill="#FF7302" />
    <rect x="13" y="6" width="3" height="24" rx="1.5" fill="currentColor" />
    <rect x="18" y="15" width="3" height="12" rx="1.5" fill="#FF7302" />
    <rect x="23" y="6" width="3" height="24" rx="1.5" fill="currentColor" />
    <rect x="28" y="11" width="3" height="19" rx="1.5" fill="#FF7302" />
    <rect x="33" y="6" width="3" height="24" rx="1.5" fill="#FF7302" />
  </svg>
);

export const MbareteEmblem: React.FC<{ sizeClass?: string; alt?: string }> = ({
  sizeClass = 'w-8 h-8',
  alt = 'Mbarete AI logo',
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <span
      className={`inline-flex items-center justify-center rounded-lg bg-[#0b0b0b] text-white shrink-0 border border-white/15 overflow-hidden ${sizeClass}`}
    >
      {!imgError ? (
        <img
          src={MBARETE_LOGO_SRC}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <MbareteIsotipo className="w-3/4 h-3/4" />
      )}
    </span>
  );
};

export const MbareteLogo: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
    <MbareteEmblem sizeClass="w-8 h-8" alt="Mbarete AI" />
    <span className="font-display text-[18px] font-bold tracking-tight text-[#F5F5F7]">
      Mbarete <span className="text-[#FF7302]">AI</span>
    </span>
  </span>
);
