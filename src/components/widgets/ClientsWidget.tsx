import React, { useRef, useState, useEffect } from 'react';
import { ClientsConfig, ClientLogoItem, ThemeConfig } from '../../types/config';
import { getComputedTheme } from '../../lib/themeUtils';
import { useBuilderStore } from '../../store/useBuilderStore';
import { Sparkles, Building2, ExternalLink } from 'lucide-react';

interface ClientsWidgetProps {
  config?: ClientsConfig;
  theme: ThemeConfig;
}

// Crisp inline SVGs for prominent brands
export const BrandLogoSvg: React.FC<{ preset?: string; name: string; className?: string }> = ({
  preset,
  name,
  className = 'h-6 sm:h-7 w-auto',
}) => {
  const p = (preset || name).toLowerCase();

  if (p.includes('airbnb')) {
    return (
      <svg className={className} viewBox="0 0 118 36" fill="currentColor">
        <path d="M15.5 28.3c-2.4 0-4.6-1.5-5.6-3.7-.4-.8-.6-1.7-.6-2.6 0-3.4 2.2-7.5 6.2-12.8 4-5.3 6.2-9.4 6.2-12.8 0-.9-.2-1.8-.6-2.6-1-2.2-3.2-3.7-5.6-3.7-2.4 0-4.6 1.5-5.6 3.7-.4.8-.6 1.7-.6 2.6 0 3.4 2.2 7.5 6.2 12.8 4 5.3 6.2 9.4 6.2 12.8 0 .9-.2 1.8-.6 2.6-1 2.2-3.2 3.7-5.6 3.7zm0-3.3c1.3 0 2.5-.9 3-2.1.2-.5.3-1 .3-1.6 0-2.3-1.6-5.8-5.1-10.4-3.5-4.6-5.1-8.1-5.1-10.4 0-.6.1-1.1.3-1.6.5-1.2 1.7-2.1 3-2.1 1.3 0 2.5.9 3 2.1.2.5.3 1 .3 1.6 0 2.3-1.6 5.8-5.1 10.4-3.5 4.6-5.1 8.1-5.1 10.4 0 .6.1 1.1.3 1.6.5 1.2 1.7 2.1 3 2.1z" />
        <text x="35" y="25" fontSize="20" fontWeight="700" letterSpacing="-0.5" fontFamily="sans-serif">airbnb</text>
      </svg>
    );
  }

  if (p.includes('google')) {
    return (
      <svg className={className} viewBox="0 0 95 32" fill="currentColor">
        <text x="0" y="24" fontSize="23" fontWeight="600" letterSpacing="-0.8" fontFamily="sans-serif">Google</text>
      </svg>
    );
  }

  if (p.includes('microsoft')) {
    return (
      <svg className={className} viewBox="0 0 130 30" fill="currentColor">
        <rect x="0" y="5" width="8.5" height="8.5" />
        <rect x="10.5" y="5" width="8.5" height="8.5" />
        <rect x="0" y="15.5" width="8.5" height="8.5" />
        <rect x="10.5" y="15.5" width="8.5" height="8.5" />
        <text x="25" y="22" fontSize="17" fontWeight="600" fontFamily="sans-serif">Microsoft</text>
      </svg>
    );
  }

  if (p.includes('spotify')) {
    return (
      <svg className={className} viewBox="0 0 115 32" fill="currentColor">
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.6 14.4c-.2.3-.6.4-.9.2-2.4-1.5-5.5-1.8-9.1-1-.4.1-.7-.1-.8-.5-.1-.4.1-.7.5-.8 4-.9 7.4-.5 10.1 1.2.3.2.4.6.2.9zm1.2-2.7c-.2.4-.8.5-1.2.3-2.8-1.7-7-2.2-10.3-1.2-.4.1-.9-.1-1-.6-.1-.4.1-.9.6-1 3.8-1.1 8.4-.6 11.6 1.4.4.1.5.7.3 1.1zm.1-2.8c-3.3-2-8.8-2.1-12-1.2-.5.2-1.1-.1-1.2-.6-.2-.5.1-1.1.6-1.2 3.8-1.1 9.8-.9 13.6 1.4.5.3.6.9.3 1.4-.3.4-.9.5-1.3.2z" />
        <text x="28" y="22" fontSize="18" fontWeight="700" letterSpacing="-0.5" fontFamily="sans-serif">Spotify</text>
      </svg>
    );
  }

  if (p.includes('mailchimp')) {
    return (
      <svg className={className} viewBox="0 0 120 32" fill="currentColor">
        <path d="M7 6c-2.8 0-5 2.2-5 5 0 2.2 1.4 4.1 3.4 4.7-.2.7-.4 1.4-.4 2.3 0 2.8 2.2 5 5 5s5-2.2 5-5c0-.9-.2-1.6-.4-2.3 2-.6 3.4-2.5 3.4-4.7 0-2.8-2.2-5-5-5-1.2 0-2.3.4-3.1 1.1C9.1 6.4 8.1 6 7 6z" />
        <text x="22" y="22" fontSize="17" fontWeight="700" letterSpacing="-0.4" fontFamily="sans-serif">mailchimp</text>
      </svg>
    );
  }

  if (p.includes('mashable')) {
    return (
      <svg className={className} viewBox="0 0 115 32" fill="currentColor">
        <text x="0" y="23" fontSize="21" fontWeight="800" letterSpacing="-0.6" fontFamily="sans-serif">Mashable</text>
      </svg>
    );
  }

  if (p.includes('slack')) {
    return (
      <svg className={className} viewBox="0 0 95 32" fill="currentColor">
        <path d="M7 13.5a2.5 2.5 0 1 1-2.5-2.5H7v2.5zm1.5 0a2.5 2.5 0 1 1 2.5 2.5v-2.5H8.5zM13.5 7a2.5 2.5 0 1 1-2.5-2.5V7h2.5zm0 1.5a2.5 2.5 0 1 1 2.5 2.5h-2.5V8.5z" />
        <text x="22" y="23" fontSize="20" fontWeight="700" fontFamily="sans-serif">slack</text>
      </svg>
    );
  }

  if (p.includes('amazon')) {
    return (
      <svg className={className} viewBox="0 0 100 32" fill="currentColor">
        <text x="0" y="20" fontSize="19" fontWeight="700" letterSpacing="-0.6" fontFamily="sans-serif">amazon</text>
        <path d="M4 25c15 6 35 4 48-3-8 5-26 7-48 3z" />
      </svg>
    );
  }

  if (p.includes('uber')) {
    return (
      <svg className={className} viewBox="0 0 85 32" fill="currentColor">
        <text x="0" y="23" fontSize="22" fontWeight="700" letterSpacing="0.5" fontFamily="sans-serif">Uber</text>
      </svg>
    );
  }

  // Fallback: clean typography badge
  return (
    <span className="font-extrabold text-sm sm:text-base tracking-tight select-none uppercase">
      {name}
    </span>
  );
};

export const ClientsWidget: React.FC<ClientsWidgetProps> = ({ config, theme }) => {
  const { deviceMode } = useBuilderStore();
  const t = getComputedTheme(theme);
  const sectionRef = useRef<HTMLElement>(null);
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

  const isTablet =
    containerWidth !== null
      ? containerWidth >= 520 && containerWidth < 840
      : deviceMode === 'tablet';

  const items: ClientLogoItem[] = config?.items?.length
    ? config.items
    : [
        { id: 'c1', name: 'Airbnb', brandPreset: 'airbnb' },
        { id: 'c2', name: 'Google', brandPreset: 'google' },
        { id: 'c3', name: 'Microsoft', brandPreset: 'microsoft' },
        { id: 'c4', name: 'Spotify', brandPreset: 'spotify' },
        { id: 'c5', name: 'Mailchimp', brandPreset: 'mailchimp' },
        { id: 'c6', name: 'Mashable', brandPreset: 'mashable' },
      ];

  const fontSize = config?.fontSize || 'medium';
  const isMarquee = config?.layout === 'marquee';
  const isGrayscale = config?.grayscale !== false;
  const direction = config?.direction || 'left';
  const rawSpeed = config?.speed ?? 25;
  const speedSeconds = Math.max(5, Math.min(120, Number(rawSpeed) || 25));

  const titleSizeClass =
    fontSize === 'small'
      ? (isPhone ? 'text-sm font-bold' : 'text-base sm:text-lg font-bold')
      : fontSize === 'large'
      ? (isPhone ? 'text-lg font-extrabold' : 'text-xl sm:text-2xl font-extrabold')
      : (isPhone ? 'text-base font-extrabold' : 'text-lg sm:text-xl font-bold');

  const subtitleSizeClass =
    fontSize === 'small'
      ? 'text-[11px]'
      : fontSize === 'large'
      ? 'text-xs md:text-sm'
      : 'text-[11px] md:text-xs';

  // For infinite marquee, duplicate items to loop smoothly
  const marqueeItems = [...items, ...items, ...items];

  return (
    <section
      ref={sectionRef}
      id="clients"
      className={`w-full relative transition-all overflow-hidden ${
        isPhone ? 'px-3 py-5' : isTablet ? 'px-5 py-7' : 'px-6 py-8 sm:py-10'
      }`}
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10 select-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 md:w-[600px] h-32 rounded-full blur-3xl opacity-10 transition-all duration-700"
          style={{ backgroundColor: t.primary }}
        />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Section Header (Centered, exactly like reference) */}
        <div className="text-center mb-5 sm:mb-8 px-4">
          {config?.badge && (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wide mb-2 border shadow-2xs whitespace-nowrap"
              style={{
                backgroundColor: `${t.primary}12`,
                borderColor: `${t.primary}30`,
                color: t.primary,
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0 inline-block" />
              <span>{config.badge}</span>
            </div>
          )}

          <h2
            className={`${titleSizeClass} tracking-tight leading-tight`}
            style={{ color: t.text }}
          >
            {config?.title || "You'll be in good company"}
          </h2>

          {config?.subtitle && (
            <p
              className={`${subtitleSizeClass} mt-1 max-w-xl mx-auto leading-relaxed`}
              style={{ color: t.muted }}
            >
              {config.subtitle}
            </p>
          )}
        </div>

        {/* Logos Display */}
        {isMarquee ? (
          /* INFINITE MARQUEE TICKER */
          <div className="relative w-full overflow-hidden mask-fade-edges">
            {/* Edge fade gradients */}
            <div
              className="absolute left-0 inset-y-0 w-12 z-10 pointer-events-none"
              style={{
                background: `linear-gradient(to right, ${t.background || t.cardBg}, transparent)`,
              }}
            />
            <div
              className="absolute right-0 inset-y-0 w-12 z-10 pointer-events-none"
              style={{
                background: `linear-gradient(to left, ${t.background || t.cardBg}, transparent)`,
              }}
            />

            <div
              className="flex items-center gap-8 sm:gap-14 animate-marquee hover:[animation-play-state:paused] py-2 w-max select-none"
              style={{
                animationDuration: `${speedSeconds}s`,
                animationDirection: direction === 'right' ? 'reverse' : 'normal',
              }}
            >
              {marqueeItems.map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className={`flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isGrayscale
                      ? 'opacity-65 hover:opacity-100 hover:scale-105 filter grayscale contrast-125'
                      : 'opacity-85 hover:opacity-100 hover:scale-105'
                  }`}
                  style={{ color: t.text }}
                  title={item.name}
                >
                  {item.logoUrl ? (
                    <img
                      src={item.logoUrl}
                      alt={item.name}
                      className="h-6 sm:h-8 w-auto max-w-[130px] object-contain"
                    />
                  ) : (
                    <BrandLogoSvg preset={item.brandPreset} name={item.name} />
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* RESPONSIVE FLEX / GRID */
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 md:gap-14 py-2 select-none">
            {items.map((item) => (
              <div
                key={item.id}
                className={`flex items-center justify-center transition-all duration-300 ${
                  isGrayscale
                    ? 'opacity-65 hover:opacity-100 hover:scale-105 filter grayscale contrast-125'
                    : 'opacity-85 hover:opacity-100 hover:scale-105'
                }`}
                style={{ color: t.text }}
                title={item.name}
              >
                {item.logoUrl ? (
                  <img
                    src={item.logoUrl}
                    alt={item.name}
                    className="h-6 sm:h-8 w-auto max-w-[130px] object-contain"
                  />
                ) : (
                  <BrandLogoSvg preset={item.brandPreset} name={item.name} />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
