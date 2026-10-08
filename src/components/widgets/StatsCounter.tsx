import React, { useRef, useState, useEffect } from 'react';
import { StatsCounterConfig, ThemeConfig, StatItem } from '../../types/config';
import { getComputedTheme } from '../../lib/themeUtils';
import { useBuilderStore } from '../../store/useBuilderStore';
import {
  Car,
  Star,
  ShieldCheck,
  Clock,
  Award,
  Users,
  CheckCircle,
  TrendingUp,
  Heart,
  Zap,
} from 'lucide-react';

interface StatsCounterProps {
  config?: StatsCounterConfig;
  theme: ThemeConfig;
}

const STAT_ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Car,
  Star,
  ShieldCheck,
  Clock,
  Award,
  Users,
  CheckCircle,
  TrendingUp,
  Heart,
  Zap,
};

export const StatsCounter: React.FC<StatsCounterProps> = ({ config, theme }) => {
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

  const isPhone =
    containerWidth !== null ? containerWidth < 520 : deviceMode === 'phone';
  const isTablet =
    containerWidth !== null
      ? containerWidth >= 520 && containerWidth < 820
      : deviceMode === 'tablet';

  const badge = config?.badge;
  const title = config?.title;
  const subtitle = config?.subtitle;
  const fontSize = config?.fontSize || 'medium';
  const items: StatItem[] = config?.items?.length
    ? config.items
    : [
        { id: 's1', value: '15,000+', label: 'Happy Trips Completed', description: 'Across 40+ highway corridors', icon: 'Car' },
        { id: 's2', value: '4.9 ★', label: 'Google Review Score', description: 'From 1,200+ verified ratings', icon: 'Star' },
        { id: 's3', value: '100%', label: 'Verified Chauffeurs', description: 'Background-checked professionals', icon: 'ShieldCheck' },
        { id: 's4', value: '24/7', label: 'Instant Helpline Support', description: 'Under 60-second direct response', icon: 'Clock' },
      ];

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

  const valueSizeClass =
    fontSize === 'small'
      ? isPhone
        ? 'text-xl font-extrabold'
        : 'text-2xl font-black'
      : fontSize === 'large'
      ? isPhone
        ? 'text-3xl font-black'
        : 'text-4xl sm:text-5xl font-black'
      : isPhone
      ? 'text-2xl font-black'
      : 'text-3xl sm:text-4xl font-extrabold';

  return (
    <section
      ref={containerRef}
      id="stats-counter"
      className={`w-full relative transition-all overflow-hidden ${
        isPhone ? 'px-3 py-6' : isTablet ? 'px-5 py-8' : 'px-8 py-12'
      }`}
    >
      {/* Ambient backdrop glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10 select-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-48 rounded-full blur-3xl opacity-10 transition-all duration-700"
          style={{ backgroundColor: t.primary }}
        />
      </div>

      <div className="max-w-6xl mx-auto flex flex-col">
        {/* Header (if present) */}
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
                <Award className="w-3.5 h-3.5 fill-current" />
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

        {/* Stats Grid: 2 columns on phone, 2 or 4 on tablet, 4 columns on desktop */}
        <div
          className={`grid gap-3 sm:gap-5 select-none ${
            isPhone
              ? 'grid-cols-2'
              : isTablet
              ? items.length > 2
                ? 'grid-cols-2 sm:grid-cols-4'
                : 'grid-cols-2'
              : `grid-cols-2 lg:grid-cols-${Math.min(items.length, 4)}`
          }`}
        >
          {items.map((item, idx) => {
            const IconComponent = (item.icon && STAT_ICON_MAP[item.icon]) || Award;

            return (
              <div
                key={item.id || idx}
                className="relative rounded-[16px] sm:rounded-[20px] p-4 sm:p-6 border shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.02] flex flex-col justify-between"
                style={{
                  backgroundColor: t.cardBg,
                  borderColor: t.border || 'rgba(0,0,0,0.08)',
                }}
              >
                {/* Top Icon Disk */}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="w-9 h-9 sm:w-11 sm:h-11 rounded-[12px] flex items-center justify-center transition-transform"
                    style={{
                      backgroundColor: `${t.primary}15`,
                      color: t.primary,
                    }}
                  >
                    <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                  </span>

                  <span
                    className="w-2 h-2 rounded-full opacity-60"
                    style={{ backgroundColor: t.primary }}
                  />
                </div>

                {/* Big Number */}
                <div className="space-y-1">
                  <div
                    className={`${valueSizeClass} tracking-tight leading-none`}
                    style={{ color: t.primary }}
                  >
                    {item.value}
                  </div>

                  <p
                    className="font-bold text-xs sm:text-sm tracking-tight leading-snug pt-1"
                    style={{ color: t.text }}
                  >
                    {item.label}
                  </p>

                  {item.description && (
                    <p
                      className="text-[10px] sm:text-[11px] leading-relaxed opacity-75 line-clamp-2"
                      style={{ color: t.muted }}
                    >
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
