import React from 'react';

interface LogoProps {
  layout?: 'vertical' | 'horizontal' | 'emblem';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'custom';
  className?: string;
  lightText?: boolean;
}

export default function Logo({
  layout = 'horizontal',
  size = 'md',
  className = '',
  lightText = false,
}: LogoProps) {
  const textPrimaryColor = lightText ? 'text-[#fdfaf5]' : 'text-editorial-bark';
  const textSecondaryColor = lightText ? 'text-[#ebdcb9]' : 'text-editorial-gold-dark';
  const tagColor = lightText ? 'text-white/60' : 'text-editorial-bark/75';

  // Layout rendering modes
  if (layout === 'emblem') {
    return (
      <div className={`flex flex-col items-center justify-center text-center select-none ${className}`} id="shree-logo">
        <span className={`font-serif font-bold tracking-tight leading-none ${
          size === 'sm' ? 'text-lg' : size === 'md' ? 'text-2xl' : size === 'lg' ? 'text-3xl' : size === 'xl' ? 'text-4xl' : 'text-xl'
        } ${textPrimaryColor}`} id="shree-monogram">
          S
        </span>
      </div>
    );
  }

  if (layout === 'vertical') {
    return (
      <div className={`flex flex-col items-center text-center justify-center select-none ${className}`} id="shree-logo">
        <div>
          <h1 className={`font-serif font-bold tracking-normal leading-tight ${
            size === 'sm' ? 'text-base' : size === 'md' ? 'text-xl' : 'text-2xl'
          } ${textPrimaryColor}`}>
            Shree Interior Designers
          </h1>
          <p className={`font-serif text-[10px] sm:text-xs tracking-wide mt-1.5 font-medium ${textSecondaryColor}`}>
            Creating the Art of Stylish Living
          </p>
        </div>
      </div>
    );
  }

  // Horizontal layout (Standard navbar layout)
  return (
    <div className={`flex flex-col justify-center text-left select-none ${className}`} id="shree-logo">
      <div className="flex flex-col leading-tight">
        <span className={`font-serif text-base md:text-lg font-bold tracking-tight ${textPrimaryColor}`}>
          Shree Interior Designers
        </span>
        <p className={`font-serif text-[9px] md:text-[10px] tracking-wide mt-0.5 font-medium ${tagColor}`}>
          Creating the Art of Stylish Living
        </p>
      </div>
    </div>
  );
}
