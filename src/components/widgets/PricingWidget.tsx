import React, { useState, useRef, useEffect } from 'react';
import { AppConfig, PricingConfig, PricingTier } from '../../types/config';
import { getComputedTheme } from '../../lib/themeUtils';
import { useBuilderStore } from '../../store/useBuilderStore';
import { Check, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

interface PricingWidgetProps {
  config: AppConfig;
  pricingConfig?: PricingConfig;
}

export const PricingWidget: React.FC<PricingWidgetProps> = ({ config, pricingConfig }) => {
  const { brand } = config;
  const { theme } = brand;
  const t = getComputedTheme(theme);

  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const sectionRef = useRef<HTMLElement>(null);
  const [containerWidth, setContainerWidth] = useState<number | null>(null);

  // Read deviceMode from global store
  const deviceMode = useBuilderStore((s) => s.deviceMode);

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

  const pc: PricingConfig = pricingConfig || config.pricing || {
    badge: 'Transparent Pricing',
    title: 'Simple, Predictable Plans',
    subtitle: 'Choose the plan that fits your growth. Upgrade, downgrade, or cancel anytime.',
    enableBillingToggle: true,
    yearlyDiscountBadge: 'Save 20%',
    tiers: [
      {
        id: 'tier-1',
        name: 'Starter',
        tagline: 'Ideal for individuals and small projects getting off the ground.',
        priceMonthly: '19',
        priceYearly: '15',
        currency: '$',
        billingPeriod: '/mo',
        highlighted: false,
        ctaText: 'Start Free Trial',
        ctaUrl: '#',
        features: [
          'Up to 3 active projects',
          'Standard analytics & reporting',
          'Community & email support',
          '99.5% uptime guarantee',
          'Basic SSL & custom domain',
        ],
      },
      {
        id: 'tier-2',
        name: 'Pro',
        tagline: 'Our most popular plan for fast-moving businesses and teams.',
        priceMonthly: '49',
        priceYearly: '39',
        currency: '$',
        billingPeriod: '/mo',
        highlighted: true,
        badge: 'Most Popular',
        ctaText: 'Get Started Now',
        ctaUrl: '#',
        features: [
          'Unlimited active projects',
          'Advanced analytics & audit logs',
          'Priority 24/7 dedicated support',
          '99.9% uptime SLA',
          'Custom domains & SSL included',
          'Team collaboration (up to 10 seats)',
          'Custom branding & white-labeling',
        ],
      },
      {
        id: 'tier-3',
        name: 'Enterprise',
        tagline: 'Tailored security, custom infrastructure, and dedicated support.',
        priceMonthly: '99',
        priceYearly: '79',
        currency: '$',
        billingPeriod: '/mo',
        highlighted: false,
        badge: 'Custom Scale',
        ctaText: 'Contact Sales',
        ctaUrl: '#',
        features: [
          'Everything in Pro plan',
          'Unlimited team members',
          'Dedicated account manager',
          'Custom SLA & enterprise contracts',
          'Single Sign-On (SSO / SAML)',
          'Custom integrations & API access',
        ],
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
      (containerWidth !== null ? containerWidth < 840 : false));

  // Determine grid columns: 1 on phone, 2 on tablet, 3 on desktop
  const computedColumns = isPhone ? 1 : isTablet ? 2 : Math.min(pc.tiers.length, 3);

  return (
    <section
      ref={sectionRef}
      className={`w-full ${isPhone ? 'px-3.5 py-6' : isTablet ? 'px-5 py-8' : 'px-6 py-10 sm:py-16'}`}
      id="pricing"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-2xl mb-8 sm:mb-12">
          {pc.badge && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase mb-2.5 sm:mb-3 border shadow-2xs">
              <span
                className="w-1.5 h-1.5 rounded-full inline-block"
                style={{ backgroundColor: t.primary }}
              />
              <span style={{ color: t.primary }}>{pc.badge}</span>
            </div>
          )}

          <h2
            className={`${
              isPhone ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl md:text-3xl'
            } font-extrabold tracking-tight leading-tight`}
            style={{ color: t.text }}
          >
            {pc.title}
          </h2>

          {pc.subtitle && (
            <p
              className="text-xs sm:text-sm mt-1.5 sm:mt-2.5 leading-relaxed"
              style={{ color: t.muted }}
            >
              {pc.subtitle}
            </p>
          )}

          {/* Billing Cycle Toggle */}
          {pc.enableBillingToggle !== false && (
            <div className="mt-6 inline-flex items-center p-1 rounded-xl border shadow-2xs"
              style={{
                backgroundColor: t.isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                borderColor: t.border,
              }}
            >
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer"
                style={{
                  backgroundColor: billingCycle === 'monthly' ? (t.isDark ? 'rgba(255,255,255,0.12)' : '#ffffff') : 'transparent',
                  color: billingCycle === 'monthly' ? t.text : t.muted,
                  boxShadow: billingCycle === 'monthly' ? '0 1px 2px rgba(0,0,0,0.06)' : undefined,
                }}
              >
                Monthly
              </button>

              <button
                type="button"
                onClick={() => setBillingCycle('yearly')}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: billingCycle === 'yearly' ? (t.isDark ? 'rgba(255,255,255,0.12)' : '#ffffff') : 'transparent',
                  color: billingCycle === 'yearly' ? t.text : t.muted,
                  boxShadow: billingCycle === 'yearly' ? '0 1px 2px rgba(0,0,0,0.06)' : undefined,
                }}
              >
                <span>Annual</span>
                {pc.yearlyDiscountBadge && (
                  <span
                    className="px-1.5 py-0.2 rounded-md text-[9px] font-bold tracking-wide uppercase"
                    style={{
                      backgroundColor: `${t.primary}15`,
                      color: t.primary,
                    }}
                  >
                    {pc.yearlyDiscountBadge}
                  </span>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Pricing Tiers Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${computedColumns}, minmax(0, 1fr))`,
            gap: isPhone ? '1rem' : '1.5rem',
            alignItems: 'stretch',
          }}
        >
          {pc.tiers.map((tier: PricingTier) => {
            const isHighlighted = tier.highlighted === true;
            const price = billingCycle === 'yearly' && tier.priceYearly ? tier.priceYearly : tier.priceMonthly;
            const currency = tier.currency || '$';
            const period = tier.billingPeriod || '/mo';

            return (
              <div
                key={tier.id}
                className={`relative transition-all duration-300 border flex flex-col justify-between ${
                  isHighlighted ? 'shadow-xl -translate-y-1' : 'shadow-xs hover:shadow-md'
                }`}
                style={{
                  backgroundColor: t.cardBg,
                  borderColor: isHighlighted ? t.primary : t.border,
                  borderRadius: t.cardRadius,
                  padding: isPhone ? '1.25rem' : '1.75rem',
                  boxShadow: isHighlighted ? `0 12px 30px -10px ${t.primary}25` : undefined,
                }}
              >
                {/* Floating Highlight Badge */}
                {isHighlighted && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase shadow-xs flex items-center gap-1"
                    style={{
                      backgroundColor: t.primary,
                      color: t.primaryContrast || '#ffffff',
                    }}
                  >
                    <Sparkles className="w-3 h-3 stroke-[2.5]" />
                    <span>{tier.badge || 'Most Popular'}</span>
                  </div>
                )}

                {/* Top Section: Tier Header & Pricing */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3
                      className="text-base sm:text-lg font-bold tracking-tight"
                      style={{ color: t.text }}
                    >
                      {tier.name}
                    </h3>

                    {!isHighlighted && tier.badge && (
                      <span
                        className="px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wide border"
                        style={{
                          backgroundColor: `${t.primary}08`,
                          borderColor: `${t.primary}20`,
                          color: t.primary,
                        }}
                      >
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  {tier.tagline && (
                    <p
                      className="text-xs leading-relaxed min-h-[32px]"
                      style={{ color: t.muted }}
                    >
                      {tier.tagline}
                    </p>
                  )}

                  {/* Price display */}
                  <div className="mt-4 mb-6 pb-5 border-b" style={{ borderColor: t.border }}>
                    <div className="flex items-baseline gap-1">
                      <span
                        className="text-xl sm:text-2xl font-bold"
                        style={{ color: t.muted }}
                      >
                        {currency}
                      </span>
                      <span
                        className="text-3xl sm:text-4xl font-extrabold tracking-tight"
                        style={{ color: t.text }}
                      >
                        {price}
                      </span>
                      <span
                        className="text-xs sm:text-sm font-medium"
                        style={{ color: t.muted }}
                      >
                        {period}
                      </span>
                    </div>

                    {billingCycle === 'yearly' && tier.priceYearly && (
                      <span className="text-[10px] mt-1 block font-medium" style={{ color: t.muted }}>
                        Billed annually ({currency}{Number(tier.priceYearly) * 12 || `${price} × 12`}/year)
                      </span>
                    )}
                  </div>

                  {/* Features list */}
                  <div className="space-y-2.5 mb-6">
                    <span
                      className="text-[10px] font-bold uppercase tracking-wider block"
                      style={{ color: t.muted }}
                    >
                      What&apos;s included
                    </span>
                    <ul className="space-y-2 text-xs">
                      {tier.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2.5 leading-snug">
                          <Check
                            className="w-4 h-4 shrink-0 stroke-[2.5] mt-0.5"
                            style={{ color: isHighlighted ? t.primary : '#10b981' }}
                          />
                          <span style={{ color: t.text }}>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Section: CTA Button */}
                <div className="mt-2 pt-2">
                  <a
                    href={tier.ctaUrl || '#'}
                    className="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer shadow-xs active:scale-98"
                    style={{
                      backgroundColor: isHighlighted ? t.primary : (t.isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'),
                      color: isHighlighted ? (t.primaryContrast || '#ffffff') : t.text,
                      border: isHighlighted ? undefined : `1px solid ${t.border}`,
                      borderRadius: t.buttonRadius,
                    }}
                  >
                    <span>{tier.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Trust Line */}
        <div className="mt-8 flex items-center justify-center gap-1.5 text-center text-[11px]" style={{ color: t.muted }}>
          <ShieldCheck className="w-3.5 h-3.5" style={{ color: t.primary }} />
          <span>Cancel or change plans anytime • No long-term lock-in</span>
        </div>
      </div>
    </section>
  );
};
