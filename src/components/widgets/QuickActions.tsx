import React, { useState, useRef, useEffect } from 'react';
import { ContactConfig, ThemeConfig, QuickActionsConfig } from '../../types/config';
import { Phone, MessageCircle, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { getComputedTheme } from '../../lib/themeUtils';
import { useBuilderStore } from '../../store/useBuilderStore';

interface QuickActionsProps {
  contact: ContactConfig;
  theme: ThemeConfig;
  quickActionsConfig?: QuickActionsConfig;
}

interface ActionItem {
  id: string;
  type: 'phone' | 'whatsapp' | 'email' | 'maps';
  title: string;
  subtitle: string;
  badge?: string;
  href: string;
  target?: string;
  rel?: string;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  hasLivePulse?: boolean;
}

export const QuickActions: React.FC<QuickActionsProps> = ({
  contact,
  theme,
  quickActionsConfig,
}) => {
  const { displayPhone, primaryPhone, whatsappPhone, email, googleMapsUrl } = contact;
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

  // Responsive breakpoints:
  // If container is measured, use actual measured width; fallback to deviceMode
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

  const cfg: QuickActionsConfig = quickActionsConfig || {
    showHeading: false,
    badge: 'Direct Connect',
    title: 'Reach Out In Real Time',
    subtitle: 'Connect with our team instantly via your preferred channel.',
    layout: 'cards',
    showStatusDot: true,
    phone: {
      enabled: true,
      label: 'Call Direct',
      subtitle: 'Available 24/7',
      badge: 'Live',
    },
    whatsapp: {
      enabled: true,
      label: 'WhatsApp Chat',
      subtitle: 'Instant Reply',
      badge: 'Online',
    },
    email: {
      enabled: true,
      label: 'Send Email',
      subtitle: 'Official Desk',
      badge: 'Support',
    },
    maps: {
      enabled: true,
      label: 'Find Location',
      subtitle: 'Open in Maps',
      badge: 'Office',
    },
  };

  const layout = cfg.layout || 'cards';
  const showStatusDot = cfg.showStatusDot !== false;

  // Build list of active action items
  const actionItems: ActionItem[] = [];

  // 1. Phone
  if (cfg.phone?.enabled !== false && primaryPhone) {
    actionItems.push({
      id: 'phone',
      type: 'phone',
      title: cfg.phone?.label || 'Call Direct',
      subtitle: cfg.phone?.subtitle || displayPhone || 'Available 24/7',
      badge: cfg.phone?.badge || 'Live',
      href: `tel:${primaryPhone.replace(/\s+/g, '')}`,
      icon: <Phone className="w-4 h-4 stroke-[2.2]" />,
      iconBg: `${t.primary}12`,
      iconColor: t.primary,
      hasLivePulse: showStatusDot,
    });
  }

  // 2. WhatsApp
  if (cfg.whatsapp?.enabled !== false && whatsappPhone) {
    const cleanWhatsApp = whatsappPhone.replace(/[^0-9]/g, '');
    actionItems.push({
      id: 'whatsapp',
      type: 'whatsapp',
      title: cfg.whatsapp?.label || 'WhatsApp Chat',
      subtitle: cfg.whatsapp?.subtitle || 'Instant Reply',
      badge: cfg.whatsapp?.badge || 'Online',
      href: `https://wa.me/${cleanWhatsApp}?text=Hi%2C+I+would+like+to+make+an+inquiry.`,
      target: '_blank',
      rel: 'noopener noreferrer',
      icon: <MessageCircle className="w-4 h-4 stroke-[2.2]" />,
      iconBg: 'rgba(34, 197, 94, 0.12)',
      iconColor: '#16a34a',
      hasLivePulse: showStatusDot,
    });
  }

  // 3. Email
  if (cfg.email?.enabled !== false && email) {
    actionItems.push({
      id: 'email',
      type: 'email',
      title: cfg.email?.label || 'Send Email',
      subtitle: cfg.email?.subtitle || email || 'Official Desk',
      badge: cfg.email?.badge || 'Support',
      href: `mailto:${email}`,
      icon: <Mail className="w-4 h-4 stroke-[2.2]" />,
      iconBg: 'rgba(59, 130, 246, 0.12)',
      iconColor: '#2563eb',
      hasLivePulse: false,
    });
  }

  // 4. Maps / Directions
  if (cfg.maps?.enabled !== false && googleMapsUrl) {
    actionItems.push({
      id: 'maps',
      type: 'maps',
      title: cfg.maps?.label || 'Find Location',
      subtitle: cfg.maps?.subtitle || 'Open in Maps',
      badge: cfg.maps?.badge || 'Office',
      href: googleMapsUrl,
      target: '_blank',
      rel: 'noopener noreferrer',
      icon: <MapPin className="w-4 h-4 stroke-[2.2]" />,
      iconBg: 'rgba(245, 158, 11, 0.12)',
      iconColor: '#d97706',
      hasLivePulse: false,
    });
  }

  if (actionItems.length === 0) return null;

  // Responsive max container width
  const containerMaxWidth =
    actionItems.length === 1
      ? 'max-w-md'
      : actionItems.length === 2
      ? 'max-w-2xl'
      : actionItems.length === 3
      ? 'max-w-4xl'
      : 'max-w-5xl';

  // Responsive grid columns class for 'cards' mode
  const getCardsGridClass = () => {
    if (actionItems.length === 1) return 'grid grid-cols-1';
    if (actionItems.length === 2) return 'grid grid-cols-2';
    if (actionItems.length === 3) {
      return isPhone ? 'grid grid-cols-3' : 'grid grid-cols-3';
    }
    // 4 or more items: 2 columns on phone, 2 or 4 on tablet, 4 on desktop
    return isPhone
      ? 'grid grid-cols-2'
      : isTablet
      ? 'grid grid-cols-2 sm:grid-cols-4'
      : 'grid grid-cols-2 md:grid-cols-4';
  };

  return (
    <section
      ref={sectionRef}
      className={`w-full ${isPhone ? 'px-3 py-3' : isTablet ? 'px-5 py-4' : 'px-6 py-5 sm:py-6'}`}
      id="contact-actions"
    >
      <div className={`${containerMaxWidth} mx-auto`}>
        {/* Optional Section Heading */}
        {cfg.showHeading && (
          <div className="text-center mx-auto max-w-xl mb-4 sm:mb-6">
            {cfg.badge && (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase mb-1.5 border shadow-2xs">
                <span
                  className="w-1.5 h-1.5 rounded-full inline-block"
                  style={{ backgroundColor: t.primary }}
                />
                <span style={{ color: t.primary }}>{cfg.badge}</span>
              </div>
            )}
            {cfg.title && (
              <h2
                className={`${
                  isPhone ? 'text-base sm:text-lg' : 'text-lg sm:text-xl md:text-2xl'
                } font-extrabold tracking-tight leading-tight`}
                style={{ color: t.text }}
              >
                {cfg.title}
              </h2>
            )}
            {cfg.subtitle && (
              <p
                className="text-xs sm:text-sm mt-1 leading-relaxed"
                style={{ color: t.muted }}
              >
                {cfg.subtitle}
              </p>
            )}
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* LAYOUT OPTION 1: MODERN CARDS (Default)                        */}
        {/* ------------------------------------------------------------- */}
        {layout === 'cards' && (
          <div className={`${getCardsGridClass()} gap-2.5 sm:gap-3.5 md:gap-4`}>
            {actionItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target={item.target}
                rel={item.rel}
                className={`group relative flex flex-col justify-between ${
                  isDesktop ? 'p-4 sm:p-4.5' : isTablet ? 'p-3.5' : 'p-3'
                } border transition-all duration-200 hover:-translate-y-1 shadow-2xs hover:shadow-md cursor-pointer select-none`}
                style={{
                  backgroundColor: t.cardBg,
                  borderColor: t.border,
                  borderRadius: t.cardRadius,
                }}
              >
                {/* Top Row: Icon + Badge/Indicator */}
                <div className={`flex items-start justify-between gap-1.5 ${isDesktop ? 'mb-3.5' : 'mb-2.5 sm:mb-3'}`}>
                  <div
                    className={`${
                      isDesktop ? 'w-10 h-10' : 'w-8 h-8 sm:w-9 sm:h-9'
                    } rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105 shrink-0`}
                    style={{
                      backgroundColor: item.iconBg,
                      color: item.iconColor,
                    }}
                  >
                    {item.icon}
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {item.hasLivePulse && (
                      <span className="relative flex h-2 w-2" title="Online">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                      </span>
                    )}

                    {item.badge && !isPhone && (
                      <span
                        className="text-[9px] sm:text-[10px] font-semibold tracking-wider uppercase px-1.5 sm:px-2 py-0.5 rounded-md border"
                        style={{
                          backgroundColor: `${item.iconColor}08`,
                          borderColor: `${item.iconColor}20`,
                          color: item.iconColor,
                        }}
                      >
                        {item.badge}
                      </span>
                    )}

                    <ArrowUpRight
                      className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                      style={{ color: t.text }}
                    />
                  </div>
                </div>

                {/* Bottom Content: Title & Subtitle */}
                <div className="min-w-0">
                  <span
                    className={`block font-bold leading-tight truncate ${
                      isPhone ? 'text-xs' : 'text-xs sm:text-sm md:text-[15px]'
                    }`}
                    style={{ color: t.text }}
                  >
                    {item.title}
                  </span>
                  <span
                    className={`block font-medium truncate mt-0.5 leading-snug ${
                      isPhone ? 'text-[10px]' : 'text-[11px] sm:text-xs'
                    }`}
                    style={{ color: t.muted }}
                    title={item.subtitle}
                  >
                    {item.subtitle}
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* LAYOUT OPTION 2: PILL BUTTONS                                 */}
        {/* ------------------------------------------------------------- */}
        {layout === 'pills' && (
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 md:gap-3.5">
            {actionItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target={item.target}
                rel={item.rel}
                className={`group inline-flex items-center gap-2.5 sm:gap-3 ${
                  isDesktop ? 'px-5 py-3' : 'px-3.5 py-2 sm:px-4 sm:py-2.5'
                } rounded-full border shadow-2xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer select-none`}
                style={{
                  backgroundColor: t.cardBg,
                  borderColor: t.border,
                }}
              >
                <div
                  className={`${
                    isDesktop ? 'w-8 h-8' : 'w-7 h-7 sm:w-8 sm:h-8'
                  } rounded-full flex items-center justify-center shrink-0 transition-transform group-hover:scale-105`}
                  style={{
                    backgroundColor: item.iconBg,
                    color: item.iconColor,
                  }}
                >
                  {item.icon}
                </div>

                <div className="text-left min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`font-bold leading-tight ${isDesktop ? 'text-sm' : 'text-xs sm:text-sm'}`}
                      style={{ color: t.text }}
                    >
                      {item.title}
                    </span>
                    {item.hasLivePulse && (
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                      </span>
                    )}
                  </div>
                  <span
                    className={`font-medium block leading-none mt-0.5 ${isDesktop ? 'text-xs' : 'text-[10px] sm:text-[11px]'}`}
                    style={{ color: t.muted }}
                    title={item.subtitle}
                  >
                    {item.subtitle}
                  </span>
                </div>

                <ArrowUpRight
                  className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all ml-0.5 sm:ml-1 shrink-0"
                  style={{ color: t.text }}
                />
              </a>
            ))}
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* LAYOUT OPTION 3: COMPACT DOCK / STRIP                         */}
        {/* ------------------------------------------------------------- */}
        {layout === 'compact' && (
          <div
            className={`flex items-stretch border shadow-2xs overflow-hidden mx-auto ${
              actionItems.length <= 2 ? 'max-w-md' : actionItems.length === 3 ? 'max-w-xl' : 'max-w-3xl'
            }`}
            style={{
              backgroundColor: t.cardBg,
              borderColor: t.border,
              borderRadius: t.cardRadius,
            }}
          >
            {actionItems.map((item, idx) => (
              <a
                key={item.id}
                href={item.href}
                target={item.target}
                rel={item.rel}
                className={`group flex-1 flex items-center justify-center gap-2 sm:gap-2.5 ${
                  isDesktop ? 'p-3.5 sm:p-4' : 'p-2.5 sm:p-3'
                } text-center transition-colors hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer ${
                  idx < actionItems.length - 1 ? 'border-r' : ''
                }`}
                style={{ borderColor: t.border }}
              >
                <div
                  className={`${
                    isDesktop ? 'w-8 h-8 sm:w-9 sm:h-9' : 'w-7 h-7 sm:w-8 sm:h-8'
                  } rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-105`}
                  style={{
                    backgroundColor: item.iconBg,
                    color: item.iconColor,
                  }}
                >
                  {item.icon}
                </div>

                <div className={`text-left min-w-0 ${isPhone ? 'hidden sm:block' : 'block'}`}>
                  <div className="flex items-center gap-1">
                    <span
                      className={`font-bold leading-tight truncate ${isDesktop ? 'text-sm' : 'text-xs sm:text-sm'}`}
                      style={{ color: t.text }}
                    >
                      {item.title}
                    </span>
                    {item.hasLivePulse && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                    )}
                  </div>
                  <span
                    className={`font-medium block truncate ${isDesktop ? 'text-xs' : 'text-[10px] sm:text-[11px]'}`}
                    style={{ color: t.muted }}
                    title={item.subtitle}
                  >
                    {item.subtitle}
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
