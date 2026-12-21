import React, { useState } from 'react';
import { OFFICIAL_LOGO_URL } from '../data/restaurantData';

interface BrandLogoProps {
  brandName: string;
  logoUrl?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  brandName,
  logoUrl = OFFICIAL_LOGO_URL,
  size = 'md',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const imgSrc = logoUrl || OFFICIAL_LOGO_URL;

  const sizeClass =
    size === 'lg'
      ? 'w-24 h-24'
      : size === 'sm'
      ? 'w-[72px] h-[72px] sm:w-[76px] sm:h-[76px]'
      : 'w-[76px] h-[76px] sm:w-[84px] sm:h-[84px]';

  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-[#ffffff] ring-1 ring-[#292925]/10 shadow-[0_6px_22px_rgba(28,28,23,0.18)] overflow-hidden shrink-0 transition-transform duration-300 ease-out hover:rotate-3 will-change-transform ${sizeClass}`}
    >
      {!imgFailed ? (
        <img
          src={imgSrc}
          alt={brandName}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-[92%] h-[92%] object-contain mix-blend-multiply scale-[1.08]"
        />
      ) : (
        <span className="flex flex-col items-center justify-center leading-none">
          <span className="inline-flex items-center -space-x-1.5 mb-1" aria-hidden="true">
            <span className="w-3.5 h-3.5 rounded-full bg-[#a96f4d]" />
            <span className="w-3.5 h-3.5 rounded-full bg-[#767b65] mix-blend-multiply" />
          </span>
          <span className="font-display text-[13px] font-semibold tracking-tight text-[#292925] lowercase">
            alma&amp;sal.
          </span>
          <span className="text-[7px] text-[#292925]/80 tracking-wide lowercase">
            restaurante
          </span>
        </span>
      )}
    </span>
  );
};
