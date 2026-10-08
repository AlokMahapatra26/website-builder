import React, { useRef, useEffect, useState } from 'react';
import { BrandConfig } from '../../types/config';
import { ShieldCheck, MapPin, Sparkles } from 'lucide-react';
import { getComputedTheme } from '../../lib/themeUtils';
import { useBuilderStore } from '../../store/useBuilderStore';

interface HeroHeaderProps {
  brand: BrandConfig;
}

export const HeroHeader: React.FC<HeroHeaderProps> = ({ brand }) => {
  const {
    name,
    tagline,
    locationText,
    badge,
    logoUrl,
    logoShape = 'circle',
    logoRadius,
    logoGlow,
    logoSize = 80,
    logoBorderWidth = 2,
    logoBorderColor,
    alignment = 'center',
    fontSize = 'medium',
    showAmbientGlow = true,
    theme,
  } = brand;

  const t = getComputedTheme(theme);
  const deviceMode = useBuilderStore((s) => s.deviceMode);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    ro.observe(sectionRef.current);
    return () => ro.disconnect();
  }, []);

  const isPhone =
    containerWidth !== null
      ? containerWidth < 520
      : deviceMode === 'phone';

  // Compute exact borderRadius based on logoShape or custom logoRadius
  const getComputedRadius = (): string => {
    if (logoRadius && logoRadius !== '') {
      return logoRadius.endsWith('%') || logoRadius.endsWith('px')
        ? logoRadius
        : `${logoRadius}px`;
    }
    switch (logoShape) {
      case 'circle':
        return '50%';
      case 'squircle':
        return '28%';
      case 'rounded':
        return '16px';
      case 'square':
        return '0px';
      default:
        return '50%';
    }
  };

  const computedRadius = getComputedRadius();
  const isLeft = alignment === 'left';
  const isRight = alignment === 'right';
  const sizePx = logoSize && logoSize > 0 ? logoSize : 80;
  // On mobile viewports, smoothly constrain logo size if set very large
  const responsiveSizePx = isPhone ? Math.min(sizePx, 76) : sizePx;
  const borderWidthPx = logoBorderWidth !== undefined ? logoBorderWidth : 2;

  // Alignment classes
  const containerAlignClass = isRight
    ? 'items-end text-right px-5 sm:px-8'
    : isLeft
    ? 'items-start text-left px-5 sm:px-8'
    : 'items-center text-center px-4 sm:px-6';

  const contentMarginClass = isRight
    ? 'max-w-xl ml-auto'
    : isLeft
    ? 'max-w-xl mr-auto'
    : 'max-w-xl mx-auto';

  // Typography scale classes according to fontSize setting
  const titleSizeClass =
    fontSize === 'small'
      ? 'text-xl sm:text-2xl md:text-3xl'
      : fontSize === 'large'
      ? 'text-3xl sm:text-4xl md:text-5xl'
      : 'text-2xl sm:text-3xl md:text-4xl'; // medium

  const taglineSizeClass =
    fontSize === 'small'
      ? 'text-xs sm:text-xs'
      : fontSize === 'large'
      ? 'text-sm sm:text-base md:text-lg'
      : 'text-xs sm:text-sm md:text-base'; // medium

  const badgeSizeClass =
    fontSize === 'small'
      ? 'text-[10px] px-2.5 py-0.5'
      : fontSize === 'large'
      ? 'text-xs px-3.5 py-1.5'
      : 'text-[11px] px-3 py-1';

  return (
    <header
      ref={sectionRef}
      className={`w-full relative z-10 transition-all overflow-hidden ${
        isPhone ? 'pt-6 pb-4' : 'pt-8 sm:pt-10 md:pt-12 pb-5 sm:pb-7'
      }`}
      id="hero-header"
    >
      {/* Ambient Lighting Backdrop Glow */}
      {showAmbientGlow && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10 select-none">
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-80 sm:w-96 md:w-[520px] h-32 sm:h-44 rounded-full blur-3xl opacity-20 dark:opacity-30 transition-all duration-700"
            style={{ backgroundColor: t.primary }}
          />
          <div
            className="absolute top-6 left-1/3 -translate-x-1/2 w-56 sm:w-72 h-28 rounded-full blur-3xl opacity-10 dark:opacity-15 transition-all duration-700"
            style={{ backgroundColor: t.accent || t.primary }}
          />
        </div>
      )}

      <div className={`max-w-4xl mx-auto flex flex-col ${containerAlignClass}`}>
        {/* Logo Avatar with Optional Glow and Geometry */}
        <div className="relative mb-3.5 sm:mb-4 group">
          {logoGlow && (
            <div
              className="absolute -inset-2.5 blur-xl opacity-60 group-hover:opacity-90 transition duration-500 pointer-events-none"
              style={{
                backgroundColor: t.primary,
                borderRadius: computedRadius,
              }}
            />
          )}

          <div
            className="relative overflow-hidden shadow-md flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg"
            style={{
              width: `${responsiveSizePx}px`,
              height: `${responsiveSizePx}px`,
              borderRadius: computedRadius,
              borderWidth: `${borderWidthPx}px`,
              borderColor: logoBorderColor || t.border,
              backgroundColor: t.cardBg,
              boxShadow: `0 10px 30px ${
                t.isDark ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.06)'
              }`,
            }}
          >
            {logoUrl ? (
              <img
                src={logoUrl}
                alt={name || 'Logo'}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center font-black select-none leading-none"
                style={{
                  backgroundColor: `${t.primary}12`,
                  color: t.primary,
                  fontSize: `${Math.round(responsiveSizePx * 0.36)}px`,
                }}
              >
                {(name || '').slice(0, 2).toUpperCase() || '•'}
              </div>
            )}
          </div>
        </div>

        {/* Verified Badge Pill */}
        {badge && (
          <div
            className={`inline-flex items-center gap-1.5 rounded-full font-semibold tracking-wide border shadow-2xs transition-all mb-2.5 backdrop-blur-sm ${badgeSizeClass}`}
            style={{
              backgroundColor: `${t.primary}14`,
              color: t.primary,
              borderColor: `${t.primary}30`,
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full inline-block animate-pulse shrink-0"
              style={{ backgroundColor: t.primary }}
            />
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{badge}</span>
          </div>
        )}

        {/* Brand Name / Title */}
        {name && (
          <h1
            className={`${titleSizeClass} font-black tracking-tight leading-tight mb-2 drop-shadow-2xs transition-colors`}
            style={{ color: t.text }}
          >
            {name}
          </h1>
        )}

        {/* Tagline / Subtitle */}
        {tagline && (
          <p
            className={`${taglineSizeClass} ${contentMarginClass} leading-relaxed font-normal mb-3 transition-colors`}
            style={{ color: t.muted }}
          >
            {tagline}
          </p>
        )}

        {/* Location & Trust Indicator */}
        {locationText && (
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-medium border shadow-2xs transition-all"
            style={{
              backgroundColor: t.cardBg,
              borderColor: t.border,
              color: t.muted,
            }}
          >
            <MapPin
              className="w-3.5 h-3.5 shrink-0"
              style={{ color: t.primary }}
            />
            <span className="font-medium tracking-tight truncate">
              {locationText}
            </span>
          </div>
        )}
      </div>
    </header>
  );
};
