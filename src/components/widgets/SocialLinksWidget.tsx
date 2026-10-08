import React, { useState, useRef, useEffect } from 'react';
import { SocialLink, SocialLinksSectionConfig, ThemeConfig } from '../../types/config';
import { ExternalLink, Share2, Copy, Check } from 'lucide-react';
import { SocialIcon } from './SocialIcon';
import { getComputedTheme } from '../../lib/themeUtils';
import { useBuilderStore } from '../../store/useBuilderStore';

interface SocialLinksWidgetProps {
  socialLinks: SocialLink[];
  config?: SocialLinksSectionConfig;
  theme: ThemeConfig;
}

export const SocialLinksWidget: React.FC<SocialLinksWidgetProps> = ({ socialLinks, config, theme }) => {
  const { deviceMode } = useBuilderStore();
  const t = getComputedTheme(theme);
  const sectionRef = useRef<HTMLElement>(null);
  const [containerWidth, setContainerWidth] = useState<number | null>(null);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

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

  const isTablet =
    containerWidth !== null
      ? containerWidth >= 520 && containerWidth < 840
      : deviceMode === 'tablet';

  const isDesktop =
    containerWidth !== null
      ? containerWidth >= 840
      : deviceMode === 'desktop';

  if (!socialLinks || socialLinks.length === 0) return null;

  const fontSize = config?.fontSize || 'medium';

  const titleSizeClass =
    fontSize === 'small'
      ? (isPhone ? 'text-base font-bold' : 'text-lg md:text-xl font-bold')
      : fontSize === 'large'
      ? (isPhone ? 'text-xl font-extrabold' : 'text-2xl md:text-3xl font-extrabold')
      : (isPhone ? 'text-lg font-extrabold' : 'text-xl md:text-2xl font-extrabold');

  const subtitleSizeClass =
    fontSize === 'small'
      ? 'text-[11px]'
      : fontSize === 'large'
      ? 'text-xs md:text-sm'
      : 'text-[11px] md:text-xs';

  const labelSizeClass =
    fontSize === 'small'
      ? 'text-xs font-bold'
      : fontSize === 'large'
      ? 'text-sm font-bold'
      : 'text-xs sm:text-sm font-bold';

  const gridColsClass = isPhone
    ? 'grid-cols-1'
    : isTablet
    ? 'grid-cols-2'
    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  const handleCopy = (e: React.MouseEvent, url: string) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  return (
    <section
      ref={sectionRef}
      id="social"
      className={`w-full relative transition-all ${
        isPhone ? 'px-3 py-3' : isTablet ? 'px-5 py-5' : 'px-6 py-6 sm:py-8'
      }`}
    >
      {/* Ambient Lighting Backdrop Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10 select-none">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 md:w-[600px] h-44 rounded-full blur-3xl opacity-15 dark:opacity-20 transition-all duration-700"
          style={{ backgroundColor: t.primary }}
        />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        {(config?.title || config?.badge || config?.subtitle) && (
          <div className="mb-3.5 sm:mb-5">
            {config.badge && (
              <div className="flex items-center gap-1.5 mb-1.5">
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wide border shadow-2xs whitespace-nowrap"
                  style={{
                    backgroundColor: `${t.primary}12`,
                    borderColor: `${t.primary}30`,
                    color: t.primary,
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0 inline-block" />
                  <span>{config.badge}</span>
                </span>

                <span
                  className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-md border whitespace-nowrap"
                  style={{
                    borderColor: t.border,
                    backgroundColor: t.isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                    color: t.muted,
                  }}
                >
                  <Share2 className="w-3 h-3 opacity-60 shrink-0" />
                  <span>{socialLinks.length} Links</span>
                </span>
              </div>
            )}

            {config.title && (
              <h2 className={`${titleSizeClass} tracking-tight leading-tight`} style={{ color: t.text }}>
                {config.title}
              </h2>
            )}

            {config.subtitle && (
              <p className={`${subtitleSizeClass} mt-1 leading-relaxed max-w-2xl`} style={{ color: t.muted }}>
                {config.subtitle}
              </p>
            )}
          </div>
        )}

        {/* Links Grid */}
        <div className={`grid ${gridColsClass} gap-2.5 sm:gap-3`}>
          {socialLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 sm:p-3.5 border hover:shadow-xs active:scale-98 transition-all duration-200 group shadow-2xs select-none"
              style={{
                backgroundColor: t.cardBg,
                borderColor: t.border,
                borderRadius: t.cardRadius || '0.75rem',
              }}
            >
              <div className="flex items-center gap-3 min-w-0 pr-2">
                <div
                  className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 shadow-2xs"
                  style={{
                    backgroundColor: t.isDark ? 'rgba(255,255,255,0.06)' : '#f1f5f9',
                    borderColor: t.border,
                    color: t.primary,
                  }}
                >
                  <SocialIcon type={link.type} className="w-4 h-4" />
                </div>
                <div className="text-left min-w-0">
                  <span className={`${labelSizeClass} block truncate leading-tight`} style={{ color: t.text }}>
                    {link.label}
                  </span>
                  {link.subtitle && (
                    <span className="text-[10px] sm:text-[11px] block truncate mt-0.5" style={{ color: t.muted }}>
                      {link.subtitle}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={(e) => handleCopy(e, link.url)}
                  className="p-1.5 rounded-md opacity-40 group-hover:opacity-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all cursor-pointer"
                  title="Copy link"
                  style={{ color: t.muted }}
                >
                  {copiedUrl === link.url ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
                <ExternalLink
                  className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 transition-opacity"
                  style={{ color: t.muted }}
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
