import React from 'react';
import { AgencyBranding, ContactConfig, ThemeConfig } from '../../types/config';
import { Phone, Heart } from 'lucide-react';

interface FooterWidgetProps {
  agency: AgencyBranding;
  contact: ContactConfig;
  theme: ThemeConfig;
}

export const FooterWidget: React.FC<FooterWidgetProps> = ({ agency, contact, theme }) => {
  return (
    <footer className="w-full pt-4 pb-8 px-4 text-center border-t border-slate-200/80 mt-6 relative z-10">
      {contact.secondaryPhone && (
        <div className="mb-4">
          <a
            href={`tel:${contact.secondaryPhone}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-xs text-slate-700 hover:text-slate-900 hover:bg-slate-50 shadow-2xs transition-all"
            style={{ borderRadius: theme.buttonRadius }}
          >
            <Phone className="w-3.5 h-3.5 text-slate-500" />
            <span>24/7 Helpline: {contact.secondaryDisplayPhone || contact.secondaryPhone}</span>
          </a>
        </div>
      )}

      {agency.showPoweredBy && (
        <div className="text-[11px] text-slate-500 flex items-center justify-center gap-1 font-medium">
          <span>Engineered with</span>
          <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
          <span>by</span>
          <a
            href={agency.agencyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-slate-800 hover:text-black hover:underline transition-colors"
          >
            {agency.agencyName}
          </a>
        </div>
      )}
    </footer>
  );
};
