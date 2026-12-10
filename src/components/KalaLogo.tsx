import React, { useState } from 'react';

interface KalaLogoProps {
  className?: string;
  size?: number;
}

const LOGO_SRC = '/assets/aistudio/Kala.ai_22b47421.png';

/**
 * Official uploaded Kala.ai brand logo.
 * Rendered at 1:1 aspect ratio on a clean high-contrast surface without recoloring or distortion.
 */
export const KalaLogo: React.FC<KalaLogoProps> = ({
  className = '',
  size = 32,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <span
      style={{ width: size, height: size }}
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-md border border-white/15 bg-white ${className}`}
    >
      {!imgError ? (
        <img
          src={LOGO_SRC}
          alt="Kala.ai logo"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-contain"
        />
      ) : (
        <span className="font-display text-xs font-bold text-[#06070A]">K</span>
      )}
    </span>
  );
};
