import React from 'react';
import { BrandConfig } from '../../types/config';
import { ShieldCheck, MapPin } from 'lucide-react';
import { getComputedTheme } from '../../lib/themeUtils';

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
    theme,
  } = brand;
  const t = getComputedTheme(theme);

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
  const borderWidthPx = logoBorderWidth !== undefined ? logoBorderWidth : 2;

  const containerAlignClass = isRight
    ? 'items-end text-right px-6 sm:px-8'
    : isLeft
    ? 'items-start text-left px-6 sm:px-8'
    : 'items-center text-center px-4';

  const taglineMarginClass = isRight
    ? 'max-w-md ml-auto'
    : isLeft
    ? 'max-w-md mr-auto'
    : 'max-w-xs sm:max-w-md mx-auto';

  return (
    <div
      className={`w-full flex flex-col ${containerAlignClass} pt-8 pb-5 relative z-10 transition-all`}
    >
      {/* Logo with optional glow and custom shape/radius */}
      <div className="relative mb-3 group">
        {logoGlow && (
          <div
            className="absolute -inset-2 blur-xl opacity-60 group-hover:opacity-90 transition duration-500 pointer-events-none"
            style={{
              backgroundColor: t.primary,
              borderRadius: computedRadius,
            }}
          />
        )}
        <div
          className="relative overflow-hidden shadow-md flex items-center justify-center transition-all duration-200"
          style={{
            width: `${sizePx}px`,
            height: `${sizePx}px`,
            borderRadius: computedRadius,
            borderWidth: `${borderWidthPx}px`,
            borderColor: logoBorderColor || t.border,
            backgroundColor: t.cardBg,
            boxShadow: `0 8px 24px ${t.isDark ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.06)'}`,
          }}
        >
          {logoUrl ? (
            <img src={logoUrl} alt={name || 'Logo'} className="w-full h-full object-cover" />
          ) : (
            <span
              className="font-bold select-none leading-none"
              style={{
                color: t.primary,
                fontSize: `${Math.round(sizePx * 0.35)}px`,
              }}
            >
              {(name || '').slice(0, 2).toUpperCase() || '•'}
            </span>
          )}
        </div>
      </div>

      {/* Verified Badge */}
      {badge && (
        <div
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide border mb-2 shadow-2xs transition-colors"
          style={{
            backgroundColor: `${t.primary}18`,
            color: t.primary,
            borderColor: `${t.primary}33`,
          }}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{badge}</span>
        </div>
      )}

      {/* Brand Name */}
      {name ? (
        <h1
          className="text-2xl sm:text-3xl font-black tracking-tight mb-1"
          style={{ color: t.text }}
        >
          {name}
        </h1>
      ) : null}

      {/* Tagline */}
      {tagline && (
        <p
          className={`text-xs sm:text-sm ${taglineMarginClass} leading-relaxed mb-2 font-normal`}
          style={{ color: t.muted }}
        >
          {tagline}
        </p>
      )}

      {/* Location */}
      {locationText && (
        <div
          className="inline-flex items-center gap-1 text-[12px] font-medium"
          style={{ color: t.muted }}
        >
          <MapPin className="w-3.5 h-3.5 opacity-70" />
          <span>{locationText}</span>
        </div>
      )}
    </div>
  );
};
