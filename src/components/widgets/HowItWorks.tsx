import React, { useRef, useState, useEffect } from 'react';
import { HowItWorksConfig, ThemeConfig, StepItem } from '../../types/config';
import { getComputedTheme } from '../../lib/themeUtils';
import { useBuilderStore } from '../../store/useBuilderStore';
import {
  MapPin,
  Zap,
  ShieldCheck,
  Car,
  Clock,
  Phone,
  CreditCard,
  Compass,
  ArrowRight,
  CheckCircle,
  Sparkles,
} from 'lucide-react';

interface HowItWorksProps {
  config?: HowItWorksConfig;
  theme: ThemeConfig;
}

const STEP_ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  MapPin,
  Zap,
  ShieldCheck,
  Car,
  Clock,
  Phone,
  CreditCard,
  Compass,
  CheckCircle,
  Sparkles,
};

export const HowItWorks: React.FC<HowItWorksProps> = ({ config, theme }) => {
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
  const isDesktop =
    containerWidth !== null ? containerWidth >= 820 : deviceMode === 'desktop';

  const badge = config?.badge || 'Simple 3-Step Process';
  const title = config?.title || 'How It Works';
  const subtitle =
    config?.subtitle ||
    'Booking your journey is seamless, transparent, and confirmed in under 60 seconds.';
  const fontSize = config?.fontSize || 'medium';
  const ctaText = config?.ctaText;
  const ctaUrl = config?.ctaUrl || '#booking';

  const steps: StepItem[] = config?.steps?.length
    ? config.steps
    : [
        { id: 'step-1', stepNumber: '01', title: 'Choose Route & Vehicle', description: 'Select your pickup point, destination, and vehicle class suited to your party size and luggage.', icon: 'MapPin' },
        { id: 'step-2', stepNumber: '02', title: 'Get Fixed Pricing & Confirm', description: 'Receive an instant transparent fare estimate with all toll taxes and fuel included.', icon: 'Zap' },
        { id: 'step-3', stepNumber: '03', title: 'Enjoy Safe, VIP Travel', description: 'Your verified chauffeur arrives early in a sanitized vehicle with live GPS sharing.', icon: 'ShieldCheck' },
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

  return (
    <section
      ref={containerRef}
      id="how-it-works"
      className={`w-full relative transition-all overflow-hidden ${
        isPhone ? 'px-3 py-6' : isTablet ? 'px-5 py-8' : 'px-8 py-14'
      }`}
    >
      {/* Subtle ambient backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10 select-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-64 rounded-full blur-3xl opacity-10 transition-all duration-700"
          style={{ backgroundColor: t.primary }}
        />
      </div>

      <div className="max-w-6xl mx-auto flex flex-col">
        {/* Header Block */}
        {(badge || title || subtitle) && (
          <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-11 select-none">
            {badge && (
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider mb-2.5 shadow-2xs border transition-all"
                style={{
                  backgroundColor: `${t.primary}12`,
                  color: t.primary,
                  borderColor: `${t.primary}25`,
                }}
              >
                <Sparkles className="w-3.5 h-3.5 fill-current" />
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

        {/* Steps Display */}
        {isDesktop ? (
          /* DESKTOP: HORIZONTAL STEP CARDS WITH CONNECTOR LINE */
          <div className="grid grid-cols-3 gap-6 relative select-none">
            {steps.map((step, idx) => {
              const IconComponent = (step.icon && STEP_ICON_MAP[step.icon]) || Zap;

              return (
                <div
                  key={step.id || idx}
                  className="relative rounded-[20px] p-6 border shadow-sm flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:scale-[1.02]"
                  style={{
                    backgroundColor: t.cardBg,
                    borderColor: t.border || 'rgba(0,0,0,0.08)',
                  }}
                >
                  <div>
                    {/* Step Number Badge & Icon Disk */}
                    <div className="flex items-center justify-between mb-5">
                      <span
                        className="text-xs font-black px-2.5 py-1 rounded-full border shadow-2xs"
                        style={{
                          backgroundColor: `${t.primary}15`,
                          color: t.primary,
                          borderColor: `${t.primary}25`,
                        }}
                      >
                        STEP {step.stepNumber || `0${idx + 1}`}
                      </span>

                      <span
                        className="w-10 h-10 rounded-[12px] flex items-center justify-center shadow-xs"
                        style={{
                          backgroundColor: `${t.primary}12`,
                          color: t.primary,
                        }}
                      >
                        <IconComponent className="w-5 h-5" />
                      </span>
                    </div>

                    <h3
                      className="font-bold text-base sm:text-lg mb-2 tracking-tight"
                      style={{ color: t.text }}
                    >
                      {step.title}
                    </h3>

                    <p
                      className="text-xs sm:text-sm leading-relaxed opacity-80"
                      style={{ color: t.muted }}
                    >
                      {step.description}
                    </p>
                  </div>

                  <div
                    className="w-full h-1 rounded-full mt-6 opacity-25"
                    style={{ backgroundColor: t.primary }}
                  />
                </div>
              );
            })}
          </div>
        ) : (
          /* MOBILE & TABLET: CONNECTED VERTICAL TIMELINE */
          <div className="flex flex-col gap-3.5 relative select-none">
            {steps.map((step, idx) => {
              const IconComponent = (step.icon && STEP_ICON_MAP[step.icon]) || Zap;

              return (
                <div
                  key={step.id || idx}
                  className="rounded-[16px] p-4 sm:p-5 border shadow-sm flex items-start gap-3.5 transition-all"
                  style={{
                    backgroundColor: t.cardBg,
                    borderColor: t.border || 'rgba(0,0,0,0.08)',
                  }}
                >
                  {/* Left Step Badge */}
                  <div className="flex flex-col items-center shrink-0">
                    <span
                      className="w-9 h-9 rounded-[10px] font-black text-xs flex items-center justify-center shadow-xs"
                      style={{
                        backgroundColor: `${t.primary}15`,
                        color: t.primary,
                      }}
                    >
                      {step.stepNumber || `0${idx + 1}`}
                    </span>
                  </div>

                  {/* Right Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3
                        className="font-bold text-sm sm:text-base tracking-tight truncate"
                        style={{ color: t.text }}
                      >
                        {step.title}
                      </h3>
                    </div>

                    <p
                      className="text-[11px] sm:text-xs leading-relaxed opacity-80"
                      style={{ color: t.muted }}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Optional Call to Action Button */}
        {ctaText && (
          <div className="mt-8 text-center select-none">
            <a
              href={ctaUrl}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-[10px] font-semibold text-xs sm:text-sm shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{
                backgroundColor: t.primary,
                color: t.primaryContrast || '#ffffff',
              }}
            >
              <span>{ctaText}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};
