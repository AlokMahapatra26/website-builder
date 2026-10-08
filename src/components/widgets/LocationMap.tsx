import React, { useRef, useState, useEffect } from 'react';
import { LocationMapConfig, ThemeConfig } from '../../types/config';
import { getComputedTheme } from '../../lib/themeUtils';
import { useBuilderStore } from '../../store/useBuilderStore';
import {
  MapPin,
  Clock,
  Phone,
  Navigation,
  Compass,
} from 'lucide-react';

interface LocationMapProps {
  config?: LocationMapConfig;
  theme: ThemeConfig;
}

// Clean helper to safely extract or format Google Map Embed URL
function resolveMapEmbedUrl(rawUrlOrSnippet?: string): string {
  if (!rawUrlOrSnippet) {
    return 'https://maps.google.com/maps?q=Connaught%20Place,%20New%20Delhi&t=&z=13&ie=UTF8&iwloc=&output=embed';
  }

  const trimmed = rawUrlOrSnippet.trim();

  // If user pasted full iframe tag: <iframe src="..." ...>
  const iframeSrcMatch = trimmed.match(/src=["']([^"']+)["']/i);
  if (iframeSrcMatch && iframeSrcMatch[1]) {
    return iframeSrcMatch[1];
  }

  // If already standard google maps embed link
  if (trimmed.includes('google.com/maps/embed') || (trimmed.includes('google.com/maps') && trimmed.includes('output=embed'))) {
    return trimmed;
  }

  // If standard maps search or address query
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    try {
      const parsed = new URL(trimmed);
      const q = parsed.searchParams.get('q') || parsed.searchParams.get('daddr') || parsed.pathname;
      if (q && q !== '/') {
        return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
      }
    } catch {
      // Fallback
    }
    return trimmed;
  }

  // Plain address text
  return `https://maps.google.com/maps?q=${encodeURIComponent(trimmed)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
}

export const LocationMap: React.FC<LocationMapProps> = ({ config, theme }) => {
  const t = getComputedTheme(theme);
  const { deviceMode } = useBuilderStore();
  const containerRef = useRef<HTMLElement>(null);
  const [containerWidth, setContainerWidth] = useState<number | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Strict container-based chassis detection (bypasses window-level Tailwind breakpoints)
  const isPhone =
    containerWidth !== null ? containerWidth < 520 : deviceMode === 'phone';
  const isTablet =
    containerWidth !== null
      ? containerWidth >= 520 && containerWidth < 820
      : deviceMode === 'tablet';
  const isDesktop =
    containerWidth !== null ? containerWidth >= 820 : deviceMode === 'desktop';

  const badge = config?.badge || 'Visit Our Hub';
  const title = config?.title || 'Find Us on Google Maps';
  const subtitle =
    config?.subtitle ||
    'Conveniently located for rapid airport dispatch, customer pickup, and 24/7 dedicated fleet support.';
  const address = config?.address || 'Block A, Inner Circle, Connaught Place';
  const city = config?.city || 'New Delhi, Delhi 110001';
  const phone = config?.phone || '+91 98765 43210';
  const workingHours = config?.workingHours || 'Open 24 Hours • 7 Days a Week';
  const directionsUrl =
    config?.directionsUrl ||
    `https://maps.google.com/?q=${encodeURIComponent(`${address}, ${city}`)}`;
  const layout = config?.layout || 'split';
  const height = config?.height || 420;
  const fontSize = config?.fontSize || 'medium';
  const showInfoCard = config?.showInfoCard !== false;

  const embedUrl = resolveMapEmbedUrl(config?.mapEmbedUrl);

  const titleSizeClass =
    fontSize === 'small'
      ? isPhone
        ? 'text-lg font-bold'
        : 'text-xl font-bold'
      : fontSize === 'large'
      ? isPhone
        ? 'text-2xl font-extrabold'
        : 'text-3xl sm:text-4xl font-extrabold'
      : isPhone
      ? 'text-xl font-bold'
      : 'text-2xl sm:text-3xl font-extrabold';

  const subtitleSizeClass =
    fontSize === 'small'
      ? 'text-xs'
      : fontSize === 'large'
      ? 'text-sm'
      : 'text-xs sm:text-sm';

  const mapHeight = isPhone ? 260 : isTablet ? 340 : height;

  return (
    <section
      ref={containerRef}
      id="location-map"
      className={`w-full relative transition-all overflow-hidden ${
        isPhone ? 'px-3 py-6' : isTablet ? 'px-5 py-8' : 'px-8 py-14'
      }`}
    >
      {/* Subtle ambient backdrop glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10 select-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-64 rounded-full blur-3xl opacity-10 transition-all duration-700"
          style={{ backgroundColor: t.primary }}
        />
      </div>

      <div className="max-w-6xl mx-auto flex flex-col">
        {/* Section Header */}
        {(badge || title || subtitle) && (
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-9 select-none">
            {badge && (
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider mb-2.5 shadow-2xs border transition-all"
                style={{
                  backgroundColor: `${t.primary}12`,
                  color: t.primary,
                  borderColor: `${t.primary}25`,
                }}
              >
                <MapPin className="w-3.5 h-3.5 fill-current" />
                <span>{badge}</span>
              </div>
            )}

            {title && (
              <h2
                className={`${titleSizeClass} tracking-tight leading-tight mb-2`}
                style={{ color: t.text }}
              >
                {title}
              </h2>
            )}

            {subtitle && (
              <p
                className={`${subtitleSizeClass} font-normal leading-relaxed opacity-80 max-w-xl mx-auto`}
                style={{ color: t.muted }}
              >
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* SPLIT LAYOUT (Desktop Side-by-Side, Mobile/Tablet Clean Vertical Stack) */}
        {/* ========================================================================= */}
        {layout === 'split' && showInfoCard ? (
          isDesktop ? (
            /* DESKTOP: 12-COLUMN SIDE-BY-SIDE */
            <div className="grid grid-cols-12 gap-6 items-stretch">
              {/* Map Column (7 Cols) */}
              <div
                className="col-span-7 xl:col-span-8 rounded-[20px] overflow-hidden shadow-xl border border-black/8 relative bg-slate-100"
                style={{ minHeight: `${height}px` }}
              >
                <iframe
                  title="Google Maps Location"
                  src={embedUrl}
                  width="100%"
                  height="100%"
                  style={{
                    border: 0,
                    minHeight: `${height}px`,
                    display: 'block',
                  }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />

                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-md border border-slate-200/80 flex items-center gap-1.5 pointer-events-none select-none text-[11px] font-semibold text-slate-800">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Live Interactive Map</span>
                </div>
              </div>

              {/* Info Hub Column (5 Cols) */}
              <div
                className="col-span-5 xl:col-span-4 rounded-[20px] p-6 sm:p-7 flex flex-col justify-between shadow-xl border backdrop-blur-md select-none"
                style={{
                  backgroundColor: t.cardBg,
                  borderColor: t.border || 'rgba(0,0,0,0.08)',
                  color: t.text,
                }}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: t.border }}>
                    <div className="flex items-center gap-2">
                      <span
                        className="w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${t.primary}15`, color: t.primary }}
                      >
                        <MapPin className="w-4 h-4" />
                      </span>
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider">Office & Fleet Hub</h4>
                        <p className="text-[11px] opacity-70">Primary Dispatch Center</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
                      Open Now
                    </span>
                  </div>

                  <div className="space-y-4 text-xs">
                    <div className="flex items-start gap-3">
                      <div
                        className="w-7 h-7 rounded-[6px] shrink-0 flex items-center justify-center mt-0.5"
                        style={{ backgroundColor: `${t.primary}10`, color: t.primary }}
                      >
                        <Compass className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <p className="font-semibold text-xs mb-0.5">Physical Address</p>
                        <p className="opacity-80 text-[11px] leading-relaxed">
                          {address}
                          {city && <span className="block font-medium">{city}</span>}
                        </p>
                      </div>
                    </div>

                    {workingHours && (
                      <div className="flex items-start gap-3">
                        <div
                          className="w-7 h-7 rounded-[6px] shrink-0 flex items-center justify-center mt-0.5"
                          style={{ backgroundColor: `${t.primary}10`, color: t.primary }}
                        >
                          <Clock className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <p className="font-semibold text-xs mb-0.5">Operating Hours</p>
                          <p className="opacity-80 text-[11px]">{workingHours}</p>
                        </div>
                      </div>
                    )}

                    {phone && (
                      <div className="flex items-start gap-3">
                        <div
                          className="w-7 h-7 rounded-[6px] shrink-0 flex items-center justify-center mt-0.5"
                          style={{ backgroundColor: `${t.primary}10`, color: t.primary }}
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <p className="font-semibold text-xs mb-0.5">Direct Helpline</p>
                          <a
                            href={`tel:${phone}`}
                            className="font-medium text-xs hover:underline block truncate"
                            style={{ color: t.primary }}
                          >
                            {phone}
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-6 space-y-2 mt-4 border-t" style={{ borderColor: t.border }}>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-[10px] font-semibold text-xs flex items-center justify-center gap-2 shadow-md transition-all hover:scale-[1.01] active:scale-[0.99]"
                    style={{
                      backgroundColor: t.primary,
                      color: t.primaryContrast || '#ffffff',
                    }}
                  >
                    <Navigation className="w-3.5 h-3.5 fill-current" />
                    <span>Get Directions in Google Maps</span>
                  </a>

                  {phone && (
                    <a
                      href={`tel:${phone}`}
                      className="w-full py-2 px-4 rounded-[10px] font-semibold text-xs flex items-center justify-center gap-2 border transition-all hover:bg-black/5"
                      style={{
                        borderColor: t.border || 'rgba(0,0,0,0.15)',
                        color: t.text,
                      }}
                    >
                      <Phone className="w-3 h-3" />
                      <span>Call Dispatch Center</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* PHONE & TABLET: ERGONOMIC VERTICAL STACK */
            <div className="flex flex-col gap-3.5 w-full">
              {/* Top Map Card */}
              <div
                className="w-full rounded-[16px] overflow-hidden shadow-lg border border-black/8 relative bg-slate-100 shrink-0"
                style={{ height: `${mapHeight}px` }}
              >
                <iframe
                  title="Google Maps Location"
                  src={embedUrl}
                  width="100%"
                  height="100%"
                  style={{
                    border: 0,
                    width: '100%',
                    height: '100%',
                    display: 'block',
                  }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />

                <div className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full shadow-xs border border-slate-200/80 flex items-center gap-1.5 pointer-events-none select-none text-[10px] font-semibold text-slate-800">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Live Map</span>
                </div>
              </div>

              {/* Bottom Info Card */}
              <div
                className="w-full rounded-[16px] p-4 sm:p-5 flex flex-col gap-3.5 shadow-lg border backdrop-blur-md select-none"
                style={{
                  backgroundColor: t.cardBg,
                  borderColor: t.border || 'rgba(0,0,0,0.08)',
                  color: t.text,
                }}
              >
                {/* Header Tag */}
                <div className="flex items-center justify-between border-b pb-2.5" style={{ borderColor: t.border }}>
                  <div className="flex items-center gap-2">
                    <span
                      className="w-7 h-7 rounded-[7px] flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${t.primary}15`, color: t.primary }}
                    >
                      <MapPin className="w-3.5 h-3.5" />
                    </span>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider">Office & Fleet Hub</h4>
                      <p className="text-[10px] opacity-70">Primary Dispatch Center</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
                    Open Now
                  </span>
                </div>

                {/* Details Stack */}
                <div className="space-y-2.5 text-xs">
                  {/* Address */}
                  <div className="flex items-start gap-2.5">
                    <div
                      className="w-6 h-6 rounded-[6px] shrink-0 flex items-center justify-center mt-0.5"
                      style={{ backgroundColor: `${t.primary}10`, color: t.primary }}
                    >
                      <Compass className="w-3 h-3" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-[11px] mb-0.5">Physical Address</p>
                      <p className="opacity-80 text-[11px] leading-relaxed break-words">
                        {address}
                        {city && <span className="block font-medium">{city}</span>}
                      </p>
                    </div>
                  </div>

                  {/* Hours */}
                  {workingHours && (
                    <div className="flex items-start gap-2.5">
                      <div
                        className="w-6 h-6 rounded-[6px] shrink-0 flex items-center justify-center mt-0.5"
                        style={{ backgroundColor: `${t.primary}10`, color: t.primary }}
                      >
                        <Clock className="w-3 h-3" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-[11px] mb-0.5">Operating Hours</p>
                        <p className="opacity-80 text-[11px] break-words">{workingHours}</p>
                      </div>
                    </div>
                  )}

                  {/* Phone */}
                  {phone && (
                    <div className="flex items-start gap-2.5">
                      <div
                        className="w-6 h-6 rounded-[6px] shrink-0 flex items-center justify-center mt-0.5"
                        style={{ backgroundColor: `${t.primary}10`, color: t.primary }}
                      >
                        <Phone className="w-3 h-3" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-[11px] mb-0.5">Direct Helpline</p>
                        <a
                          href={`tel:${phone}`}
                          className="font-medium text-xs hover:underline block truncate"
                          style={{ color: t.primary }}
                        >
                          {phone}
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {/* Buttons Stack */}
                <div className="pt-3 border-t flex flex-col gap-2" style={{ borderColor: t.border }}>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-3 rounded-[8px] font-semibold text-xs flex items-center justify-center gap-2 shadow-xs transition-all active:scale-[0.98]"
                    style={{
                      backgroundColor: t.primary,
                      color: t.primaryContrast || '#ffffff',
                    }}
                  >
                    <Navigation className="w-3.5 h-3.5 fill-current" />
                    <span>Get Directions in Google Maps</span>
                  </a>

                  {phone && (
                    <a
                      href={`tel:${phone}`}
                      className="w-full py-2 px-3 rounded-[8px] font-semibold text-xs flex items-center justify-center gap-2 border transition-all active:scale-[0.98]"
                      style={{
                        borderColor: t.border || 'rgba(0,0,0,0.15)',
                        color: t.text,
                      }}
                    >
                      <Phone className="w-3 h-3" />
                      <span>Call Dispatch Center</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          )
        ) : (
          /* ========================================================================= */
          /* FULL-WIDTH CINEMATIC MAP LAYOUT */
          /* ========================================================================= */
          <div
            className="w-full rounded-[18px] sm:rounded-[24px] overflow-hidden shadow-xl border border-black/8 relative bg-slate-100"
            style={{ height: `${mapHeight}px` }}
          >
            <iframe
              title="Google Maps Location"
              src={embedUrl}
              width="100%"
              height="100%"
              style={{
                border: 0,
                width: '100%',
                height: '100%',
                display: 'block',
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            {/* Floating Glassmorphic Location Banner */}
            <div
              className={`absolute bottom-3 left-3 right-3 ${
                isDesktop ? 'max-w-md right-auto' : ''
              } bg-white/95 backdrop-blur-md p-3 sm:p-4 rounded-[14px] shadow-xl border border-slate-200/80 flex items-center justify-between gap-3 select-none`}
            >
              <div className="space-y-0.5 min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-700 truncate">
                    Office & Fleet Station
                  </span>
                </div>
                <p className="text-xs font-bold text-slate-900 leading-tight truncate">
                  {address}
                </p>
                {city && <p className="text-[11px] text-slate-500 truncate">{city}</p>}
              </div>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-3 py-2 rounded-[8px] font-semibold text-xs flex items-center gap-1.5 shadow-xs transition-all active:scale-95"
                style={{
                  backgroundColor: t.primary,
                  color: t.primaryContrast || '#ffffff',
                }}
              >
                <Navigation className="w-3 h-3 fill-current" />
                <span>Directions</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
