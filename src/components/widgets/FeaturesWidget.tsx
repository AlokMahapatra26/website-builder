import React, { useRef, useState, useEffect } from 'react';
import { AppConfig, FeaturesConfig, FeatureItem } from '../../types/config';
import { getComputedTheme } from '../../lib/themeUtils';
import { useBuilderStore } from '../../store/useBuilderStore';
import {
  Zap,
  ShieldCheck,
  Layers,
  Sparkles,
  Globe,
  Cpu,
  BarChart,
  Smartphone,
  Clock,
  CheckCircle,
  Star,
  Heart,
  Settings,
  Lock,
  Compass,
  Award,
  Bell,
  Users,
  CreditCard,
  Rocket,
  Target,
  FileText,
  ArrowRight,
  LucideIcon,
} from 'lucide-react';

export const FEATURE_ICON_MAP: Record<string, LucideIcon> = {
  Zap,
  ShieldCheck,
  Layers,
  Sparkles,
  Globe,
  Cpu,
  BarChart,
  Smartphone,
  Clock,
  CheckCircle,
  Star,
  Heart,
  Settings,
  Lock,
  Compass,
  Award,
  Bell,
  Users,
  CreditCard,
  Rocket,
  Target,
  FileText,
};

interface FeaturesWidgetProps {
  config: AppConfig;
  featuresConfig?: FeaturesConfig;
}

export const FeaturesWidget: React.FC<FeaturesWidgetProps> = ({ config, featuresConfig }) => {
  const { brand } = config;
  const { theme } = brand;
  const t = getComputedTheme(theme);

  const sectionRef = useRef<HTMLElement>(null);
  const [containerWidth, setContainerWidth] = useState<number | null>(null);

  // Read active device mode from builder store (phone | tablet | desktop)
  const deviceMode = useBuilderStore((s) => s.deviceMode);

  // Observe container width dynamically to ensure responsiveness inside any chassis or frame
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

  const fc: FeaturesConfig = featuresConfig || config.features || {
    badge: 'Features & Capabilities',
    title: 'Engineered for Scale & Reliability',
    subtitle: 'Everything you need to deliver high-performance digital experiences.',
    columns: 3,
    align: 'center',
    cardStyle: 'bordered',
    items: [
      {
        id: 'feat-1',
        icon: 'Zap',
        title: 'Blazing Fast Speed',
        description: 'Optimized performance delivering instant response times and ultra-smooth interactions.',
        badge: 'Fast',
        linkText: 'Learn more',
        linkUrl: '#',
      },
      {
        id: 'feat-2',
        icon: 'ShieldCheck',
        title: 'Enterprise Security',
        description: 'Bank-grade encryption, privacy-first protocols, and comprehensive compliance standards.',
        linkText: 'Security overview',
        linkUrl: '#',
      },
      {
        id: 'feat-3',
        icon: 'Layers',
        title: 'Modular Architecture',
        description: 'Easily rearrange, extend, and adapt components with full compositional flexibility.',
        badge: 'Flexible',
        linkText: 'Explore stack',
        linkUrl: '#',
      },
      {
        id: 'feat-4',
        icon: 'Smartphone',
        title: 'Pixel-Perfect Mobile',
        description: 'Designed mobile-first with ergonomic touch controls and adaptive responsive layouts.',
        linkText: 'View responsive',
        linkUrl: '#',
      },
      {
        id: 'feat-5',
        icon: 'BarChart',
        title: 'Actionable Analytics',
        description: 'Gain real-time clarity into user engagement, conversion paths, and key performance metrics.',
        linkText: 'See insights',
        linkUrl: '#',
      },
      {
        id: 'feat-6',
        icon: 'Clock',
        title: '24/7 Always Available',
        description: 'Uninterrupted reliability backed by automated resilience and dedicated round-the-clock support.',
        linkText: 'Contact support',
        linkUrl: '#',
      },
    ],
  };

  // Determine viewport level safely using deviceMode or actual container width
  const isPhone =
    deviceMode === 'phone' ||
    (containerWidth !== null ? containerWidth < 520 : false);

  const isTablet =
    !isPhone &&
    (deviceMode === 'tablet' ||
      (containerWidth !== null ? containerWidth < 820 : false));

  // Determine grid columns: strictly 1 on phone, 2 on tablet, configured (2/3/4) on desktop
  const computedColumns = isPhone
    ? 1
    : isTablet
    ? 2
    : fc.columns || 3;

  const isCenter = fc.align !== 'left';

  return (
    <section
      ref={sectionRef}
      className={`w-full ${isPhone ? 'px-3.5 py-6' : isTablet ? 'px-5 py-8' : 'px-6 py-10 sm:py-14'}`}
      id="features"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div
          className={`mb-6 sm:mb-10 ${
            isCenter ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl'
          }`}
        >
          {fc.badge && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase mb-2.5 sm:mb-3 border shadow-2xs">
              <span
                className="w-1.5 h-1.5 rounded-full inline-block"
                style={{ backgroundColor: t.primary }}
              />
              <span style={{ color: t.primary }}>{fc.badge}</span>
            </div>
          )}

          <h2
            className={`${
              isPhone ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl md:text-3xl'
            } font-extrabold tracking-tight leading-tight`}
            style={{ color: t.text }}
          >
            {fc.title}
          </h2>

          {fc.subtitle && (
            <p
              className="text-xs sm:text-sm mt-1.5 sm:mt-2.5 leading-relaxed"
              style={{ color: t.muted }}
            >
              {fc.subtitle}
            </p>
          )}
        </div>

        {/* Features Responsive Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${computedColumns}, minmax(0, 1fr))`,
            gap: isPhone ? '0.75rem' : '1.25rem',
          }}
        >
          {fc.items.map((item: FeatureItem) => {
            const IconComponent = FEATURE_ICON_MAP[item.icon] || Zap;

            return (
              <div
                key={item.id}
                className={`group relative ${
                  isPhone ? 'p-4' : 'p-5 sm:p-6'
                } transition-all duration-300 border flex flex-col justify-between hover:-translate-y-1 hover:shadow-md`}
                style={{
                  backgroundColor: t.cardBg,
                  borderColor: t.border,
                  borderRadius: t.cardRadius,
                }}
              >
                {/* Top: Icon + Optional Badge */}
                <div>
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div
                      className={`${
                        isPhone ? 'w-9 h-9' : 'w-10 h-10 sm:w-11 sm:h-11'
                      } rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shrink-0`}
                      style={{
                        backgroundColor: `${t.primary}12`,
                        color: t.primary,
                      }}
                    >
                      <IconComponent className={`${isPhone ? 'w-4 h-4' : 'w-5 h-5'} stroke-[2]`} />
                    </div>

                    {item.badge && (
                      <span
                        className="px-2 py-0.5 rounded-md text-[9px] sm:text-[10px] font-bold tracking-wide uppercase border shrink-0"
                        style={{
                          backgroundColor: `${t.primary}08`,
                          borderColor: `${t.primary}20`,
                          color: t.primary,
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3
                    className={`${
                      isPhone ? 'text-sm' : 'text-sm sm:text-base'
                    } font-bold tracking-tight leading-snug break-words`}
                    style={{ color: t.text }}
                  >
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-xs sm:text-sm mt-1.5 leading-relaxed break-words"
                    style={{ color: t.muted }}
                  >
                    {item.description}
                  </p>
                </div>

                {/* Bottom: Optional Interactive Link */}
                {item.linkText && (
                  <div
                    className="mt-4 pt-2.5 border-t"
                    style={{ borderColor: `${t.border}` }}
                  >
                    <a
                      href={item.linkUrl || '#'}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold transition-all group/link"
                      style={{ color: t.primary }}
                    >
                      <span>{item.linkText}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
