import React from 'react';
import { AgencyBranding, ContactConfig, ThemeConfig } from '../../types/config';
import { Phone, Heart } from 'lucide-react';
import { getComputedTheme } from '../../lib/themeUtils';

interface FooterWidgetProps {
  agency: AgencyBranding;
  contact: ContactConfig;
  theme: ThemeConfig;
}

export const FooterWidget: React.FC<FooterWidgetProps> = ({ agency, contact, theme }) => {
  const t = getComputedTheme(theme);

  return (
    <footer
      className="w-full pt-4 pb-8 px-4 text-center border-t mt-6 relative z-10 transition-colors"
      style={{ borderColor: t.border }}
    >
      {contact.secondaryPhone && (
        <div className="mb-4">
          <a
            href={`tel:${contact.secondaryPhone}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs shadow-2xs transition-all hover:opacity-90"
            style={{
              backgroundColor: t.cardBg,
              borderColor: t.border,
              color: t.text,
              borderRadius: t.buttonRadius,
            }}
          >
            <Phone className="w-3.5 h-3.5" style={{ color: t.primary }} />
            <span>24/7 Helpline: {contact.secondaryDisplayPhone || contact.secondaryPhone}</span>
          </a>
        </div>
      )}

      {agency.showPoweredBy && (
        <div className="text-[11px] flex items-center justify-center gap-1 font-medium" style={{ color: t.muted }}>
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
    </footer>
  );
};
