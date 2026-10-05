import React from 'react';
import { ContactConfig, ThemeConfig } from '../../types/config';
import { Phone, MessageSquare, MapPin } from 'lucide-react';

interface QuickActionsProps {
  contact: ContactConfig;
  theme: ThemeConfig;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ contact, theme }) => {
  const { displayPhone, primaryPhone, whatsappPhone, googleMapsUrl } = contact;

  return (
    <div className="w-full px-4 py-2">
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {/* Call Action */}
        <a
          href={`tel:${primaryPhone}`}
          className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 hover:shadow-xs active:scale-95 transition-all text-center group shadow-2xs"
          style={{ borderRadius: theme.cardRadius }}
        >
          <div className="w-10 h-10 rounded-full flex items-center justify-center mb-1.5 transition-transform group-hover:scale-105 bg-slate-100 text-slate-800">
            <Phone className="w-4 h-4" />
          </div>
          <span className="text-[11px] font-semibold text-slate-800">Call</span>
          <span className="text-[9px] text-slate-500 truncate max-w-[80px]">
            {displayPhone || 'Direct'}
          </span>
        </a>

        {/* WhatsApp Action */}
        <a
          href={`https://wa.me/${whatsappPhone}?text=Hi%2C+I+want+to+inquire+about+a+booking`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white border border-slate-200/90 hover:border-emerald-300 hover:shadow-xs active:scale-95 transition-all text-center group shadow-2xs"
          style={{ borderRadius: theme.cardRadius }}
        >
          <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-1.5 transition-transform group-hover:scale-105">
            <MessageSquare className="w-4 h-4" />
          </div>
          <span className="text-[11px] font-semibold text-slate-800">WhatsApp</span>
          <span className="text-[9px] text-emerald-600 font-medium">Instant</span>
        </a>

        {/* Directions Action */}
        <a
          href={googleMapsUrl || '#'}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 hover:shadow-xs active:scale-95 transition-all text-center group shadow-2xs"
          style={{ borderRadius: theme.cardRadius }}
        >
          <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-1.5 transition-transform group-hover:scale-105">
            <MapPin className="w-4 h-4" />
          </div>
          <span className="text-[11px] font-semibold text-slate-800">Directions</span>
          <span className="text-[9px] text-slate-500">Maps</span>
        </a>
      </div>
    </div>
  );
};
