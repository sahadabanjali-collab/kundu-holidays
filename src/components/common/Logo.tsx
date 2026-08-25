import React from 'react';
import { ASSETS } from '../../assets/images';

interface LogoProps {
  variant?: 'header' | 'footer' | 'compact' | 'hero';
  className?: string;
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'header',
  className = '',
  onClick,
}) => {
  const sizeClasses = {
    header: 'h-14 sm:h-16 md:h-20 max-w-[200px] sm:max-w-[240px] md:max-w-[280px]',
    footer: 'h-16 sm:h-20 max-w-[240px] sm:max-w-[280px]',
    compact: 'h-12 max-w-[160px]',
    hero: 'h-24 sm:h-28 md:h-32 max-w-[320px] sm:max-w-[380px]',
  };

  return (
    <div
      id="brand-logo-container"
      onClick={onClick}
      className={`inline-flex items-center select-none cursor-pointer transition-transform duration-200 hover:scale-[1.02] ${className}`}
      role="banner"
      aria-label="Kundu Holidays & Events — Tour & Travel Company"
    >
      <img
        src={ASSETS.logo}
        alt="Kundu Holidays & Events — Tour & Travel Company official logo"
        className={`w-auto object-contain ${sizeClasses[variant]} drop-shadow-sm`}
        referrerPolicy="no-referrer"
        loading="eager"
        width="380"
        height="240"
      />
    </div>
  );
};
