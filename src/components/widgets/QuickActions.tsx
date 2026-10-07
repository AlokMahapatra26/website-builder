import React from 'react';
import { ContactConfig, ThemeConfig } from '../../types/config';
import { Phone, MessageSquare, MapPin } from 'lucide-react';
import { getComputedTheme } from '../../lib/themeUtils';

interface QuickActionsProps {
  contact: ContactConfig;
  theme: ThemeConfig;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ contact, theme }) => {
  const { displayPhone, primaryPhone, whatsappPhone, googleMapsUrl } = contact;
  const t = getComputedTheme(theme);

  return (
    <div className="w-full px-4 py-2">
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {/* Call Action */}
        <a
          href={`tel:${primaryPhone}`}
          className="flex flex-col items-center justify-center p-3 border hover:shadow-sm active:scale-95 transition-all text-center group shadow-2xs"
          style={{
            backgroundColor: t.cardBg,
            borderColor: t.border,
            borderRadius: t.cardRadius,
          }}
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center mb-1.5 transition-transform group-hover:scale-105"
            style={{
              backgroundColor: `${t.primary}18`,
              color: t.primary,
            }}
          >
            <Phone className="w-4 h-4" />
          </div>
          <span className="text-[11px] font-semibold" style={{ color: t.text }}>
            Call
          </span>
          <span className="text-[9px] truncate max-w-[80px]" style={{ color: t.muted }}>
            {displayPhone || 'Direct'}
          </span>
        </a>

        {/* WhatsApp Action */}
        <a
          href={`https://wa.me/${whatsappPhone}?text=Hi%2C+I+want+to+inquire+about+a+booking`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center p-3 border hover:shadow-sm active:scale-95 transition-all text-center group shadow-2xs"
          style={{
            backgroundColor: t.cardBg,
            borderColor: t.border,
            borderRadius: t.cardRadius,
          }}
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center mb-1.5 transition-transform group-hover:scale-105"
            style={{
              backgroundColor: 'rgba(34, 197, 94, 0.15)',
              color: '#22c55e',
            }}
          >
            <MessageSquare className="w-4 h-4" />
          </div>
          <span className="text-[11px] font-semibold" style={{ color: t.text }}>
            WhatsApp
          </span>
          <span className="text-[9px] font-medium text-emerald-500">
            Instant
          </span>
        </a>

        {/* Directions Action */}
        <a
          href={googleMapsUrl || '#'}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center p-3 border hover:shadow-sm active:scale-95 transition-all text-center group shadow-2xs"
          style={{
            backgroundColor: t.cardBg,
            borderColor: t.border,
            borderRadius: t.cardRadius,
          }}
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center mb-1.5 transition-transform group-hover:scale-105"
            style={{
              backgroundColor: 'rgba(59, 130, 246, 0.15)',
              color: '#3b82f6',
            }}
          >
            <MapPin className="w-4 h-4" />
          </div>
          <span className="text-[11px] font-semibold" style={{ color: t.text }}>
            Directions
          </span>
          <span className="text-[9px]" style={{ color: t.muted }}>
            Maps
          </span>
        </a>
      </div>
    </div>
  );
};
