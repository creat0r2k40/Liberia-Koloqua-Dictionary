import React from 'react';

export const BRAND_LOGO_ON_DARK_SRC =
  '/assets/aistudio/Black_and_White_Minimalist_Monogram_Personal_Logo__1_-Photoroom_8fb00cab.png';

export const BRAND_LOGO_ON_LIGHT_SRC =
  '/assets/aistudio/Black_and_White_Minimalist_Monogram_Personal_Logo__2_-Photoroom_4d568ad0.png';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'onDark' | 'onLight';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  variant = 'onLight',
}) => {
  const src =
    variant === 'onDark' ? BRAND_LOGO_ON_DARK_SRC : BRAND_LOGO_ON_LIGHT_SRC;

  const containerClasses =
    size === 'lg'
      ? 'w-[176px] h-[112px] sm:w-[204px] sm:h-[128px]'
      : size === 'sm'
        ? 'w-[90px] h-[60px]'
        : 'w-[96px] h-[62px] md:w-[116px] md:h-[76px]';

  const imgClasses =
    size === 'lg'
      ? 'w-[250px] h-[250px] sm:w-[280px] sm:h-[280px]'
      : size === 'sm'
        ? 'w-[132px] h-[132px]'
        : 'w-[140px] h-[140px] md:w-[172px] md:h-[172px]';

  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden bg-transparent shrink-0 ${containerClasses}`}
    >
      <img
        src={src}
        alt="KoloMine"
        referrerPolicy="no-referrer"
        className={`${imgClasses} max-w-none object-contain select-none`}
      />
    </span>
  );
};
