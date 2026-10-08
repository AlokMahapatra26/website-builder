import React, { useRef, useState, useEffect } from 'react';
import { AgencyBranding, BrandConfig, ContactConfig, FooterConfig, ThemeConfig } from '../../types/config';
import { Phone, Heart, Mail, MapPin, MessageSquare, ShieldCheck } from 'lucide-react';
import { getComputedTheme } from '../../lib/themeUtils';
import { useBuilderStore } from '../../store/useBuilderStore';

interface FooterWidgetProps {
  agency: AgencyBranding;
  contact: ContactConfig;
  theme: ThemeConfig;
  footerConfig?: FooterConfig;
  brand?: BrandConfig;
}

export const FooterWidget: React.FC<FooterWidgetProps> = ({
  agency,
  contact,
  theme,
  footerConfig,
  brand,
}) => {
  const { deviceMode, config } = useBuilderStore();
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

  const fc = footerConfig || config.footer;
  const brandObj = brand || config.brand;
  const fontSize = fc?.fontSize || 'medium';

  const textScaleClass =
    fontSize === 'small'
      ? 'text-[10px]'
      : fontSize === 'large'
      ? 'text-xs sm:text-sm'
      : 'text-[11px] sm:text-xs';

  const currentYear = new Date().getFullYear();

  return (
    <footer
      ref={sectionRef}
      className={`w-full border-t relative z-10 transition-colors select-none ${
        isPhone ? 'pt-6 pb-8 px-4' : 'pt-8 pb-10 px-6 sm:px-8'
      }`}
      style={{
        borderColor: t.border,
        backgroundColor: t.isDark ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.01)',
      }}
    >
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Info Grid */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4 text-center sm:text-left">
          {/* Brand Info */}
          <div className="max-w-sm">
            <h3 className="font-extrabold text-sm sm:text-base tracking-tight" style={{ color: t.text }}>
              {brandObj?.name || 'Your Company'}
            </h3>
            {brandObj?.tagline && (
              <p className={`${textScaleClass} mt-0.5 leading-relaxed`} style={{ color: t.muted }}>
                {brandObj.tagline}
              </p>
            )}
            {contact?.address && (
              <div className="flex items-center justify-center sm:justify-start gap-1.5 mt-2 text-[10px] opacity-70" style={{ color: t.muted }}>
                <MapPin className="w-3 h-3 shrink-0" />
                <span className="truncate max-w-xs">{contact.address}</span>
              </div>
            )}
          </div>

          {/* Quick Helplines / CTAs */}
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2">
            {(contact?.secondaryPhone || contact?.primaryPhone) && (
              <a
                href={`tel:${contact.secondaryPhone || contact.primaryPhone}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold shadow-2xs transition-all hover:opacity-90 active:scale-95"
                style={{
                  backgroundColor: t.cardBg,
                  borderColor: t.border,
                  color: t.text,
                  borderRadius: t.buttonRadius,
                }}
              >
                <Phone className="w-3 h-3" style={{ color: t.primary }} />
                <span>
                  Helpline: {contact.secondaryDisplayPhone || contact.secondaryPhone || contact.primaryPhone}
                </span>
              </a>
            )}

            {contact?.whatsappPhone && (
              <a
                href={`https://wa.me/${contact.whatsappPhone.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white shadow-2xs transition-all hover:brightness-110 active:scale-95"
                style={{
                  backgroundColor: '#25D366',
                  borderRadius: t.buttonRadius,
                }}
              >
                <MessageSquare className="w-3 h-3" />
                <span>WhatsApp</span>
              </a>
            )}
          </div>
        </div>

        {/* Bottom Bar: Copyright & Attribution */}
        <div
          className="pt-4 border-t flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left"
          style={{ borderColor: t.border }}
        >
          <div className={`${textScaleClass} font-medium`} style={{ color: t.muted }}>
            &copy; {currentYear} {brandObj?.name || 'Company'}. {fc?.copyrightText || 'All rights reserved.'}
          </div>

          {agency?.showPoweredBy && (
            <div className={`${textScaleClass} flex items-center justify-center gap-1 font-medium`} style={{ color: t.muted }}>
              <span>Engineered with</span>
              <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
              <span>by</span>
              <a
                href={agency.agencyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold hover:underline transition-colors"
                style={{ color: t.text }}
              >
                {agency.agencyName}
              </a>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
};
