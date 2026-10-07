import React from 'react';
import { SocialLink, ThemeConfig } from '../../types/config';
import { ExternalLink } from 'lucide-react';
import { SocialIcon } from './SocialIcon';
import { getComputedTheme } from '../../lib/themeUtils';

interface SocialLinksWidgetProps {
  socialLinks: SocialLink[];
  theme: ThemeConfig;
}

export const SocialLinksWidget: React.FC<SocialLinksWidgetProps> = ({ socialLinks, theme }) => {
  if (!socialLinks || socialLinks.length === 0) return null;
  const t = getComputedTheme(theme);

  return (
    <div className="w-full px-4 py-2">
      <div className="space-y-2">
        {socialLinks.map((link, idx) => (
          <a
            key={idx}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3 border hover:shadow-xs active:scale-98 transition-all group shadow-2xs"
            style={{
              backgroundColor: t.cardBg,
              borderColor: t.border,
              borderRadius: t.cardRadius,
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors"
                style={{
                  backgroundColor: t.isDark ? 'rgba(255,255,255,0.06)' : '#f1f5f9',
                  borderColor: t.border,
                  color: t.primary,
                }}
              >
                <SocialIcon type={link.type} className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="text-xs font-bold block transition-colors" style={{ color: t.text }}>
                  {link.label}
                </span>
                {link.subtitle && (
                  <span className="text-[10px] block truncate max-w-[200px]" style={{ color: t.muted }}>
                    {link.subtitle}
                  </span>
                )}
              </div>
            </div>
            <ExternalLink className="w-3.5 h-3.5 transition-colors opacity-60 group-hover:opacity-100" style={{ color: t.muted }} />
          </a>
        ))}
      </div>
    </div>
  );
};
