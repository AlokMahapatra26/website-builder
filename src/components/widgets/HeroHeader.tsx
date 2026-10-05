import React from 'react';
import { BrandConfig } from '../../types/config';
import { ShieldCheck, MapPin } from 'lucide-react';

interface HeroHeaderProps {
  brand: BrandConfig;
}

export const HeroHeader: React.FC<HeroHeaderProps> = ({ brand }) => {
  const { name, tagline, locationText, badge, logoUrl, logoShape, logoGlow } = brand;

  const shapeClass =
    logoShape === 'circle'
      ? 'rounded-full'
      : logoShape === 'rounded'
      ? 'rounded-2xl'
      : 'rounded-md';

  return (
    <div className="w-full flex flex-col items-center text-center pt-8 pb-5 px-4 relative z-10">
      {/* Logo with optional glow */}
      <div className="relative mb-3 group">
        {logoGlow && (
          <div
            className="absolute -inset-1.5 rounded-full blur-md opacity-40 group-hover:opacity-70 transition duration-500"
            style={{ backgroundColor: brand.theme.primary }}
          />
        )}
        <div
          className={`relative w-20 h-20 overflow-hidden shadow-md border-2 border-white bg-slate-100 flex items-center justify-center ring-1 ring-slate-200/80 ${shapeClass}`}
        >
          {logoUrl ? (
            <img src={logoUrl} alt={name} className="w-full h-full object-cover" />
          ) : (
            <span className="text-2xl font-bold text-slate-800">{name.slice(0, 2).toUpperCase()}</span>
          )}
        </div>
      </div>

      {/* Verified Badge */}
      {badge && (
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide bg-emerald-50 text-emerald-700 border border-emerald-200/80 mb-2 shadow-2xs">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>{badge}</span>
        </div>
      )}

      {/* Brand Name */}
      <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 mb-1">
        {name}
      </h1>

      {/* Tagline */}
      {tagline && (
        <p className="text-xs sm:text-sm text-slate-600 max-w-xs sm:max-w-md mx-auto leading-relaxed mb-2 font-normal">
          {tagline}
        </p>
      )}

      {/* Location */}
      {locationText && (
        <div className="inline-flex items-center gap-1 text-[12px] text-slate-500 font-medium">
          <MapPin className="w-3.5 h-3.5 text-slate-400" />
          <span>{locationText}</span>
        </div>
      )}
    </div>
  );
};
