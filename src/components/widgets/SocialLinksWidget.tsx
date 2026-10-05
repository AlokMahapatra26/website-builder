import React from 'react';
import { SocialLink, ThemeConfig } from '../../types/config';
import { Globe, ExternalLink, MessageCircle } from 'lucide-react';

interface SocialLinksWidgetProps {
  socialLinks: SocialLink[];
  theme: ThemeConfig;
}

export const SocialLinksWidget: React.FC<SocialLinksWidgetProps> = ({ socialLinks, theme }) => {
  if (!socialLinks || socialLinks.length === 0) return null;

  const getIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'instagram':
        return (
          <svg className="w-4 h-4 text-pink-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
          </svg>
        );
      case 'website':
        return <Globe className="w-4 h-4 text-blue-600" />;
      default:
        return <MessageCircle className="w-4 h-4 text-emerald-600" />;
    }
  };

  return (
    <div className="w-full px-4 py-2">
      <div className="space-y-2">
        {socialLinks.map((link, idx) => (
          <a
            key={idx}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200/90 hover:border-slate-300 hover:shadow-xs active:scale-98 transition-all group shadow-2xs"
            style={{ borderRadius: theme.cardRadius }}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200/80 flex items-center justify-center">
                {getIcon(link.type)}
              </div>
              <div className="text-left">
                <span className="text-xs font-bold text-slate-900 block group-hover:text-blue-600 transition-colors">
                  {link.label}
                </span>
                {link.subtitle && (
                  <span className="text-[10px] text-slate-500 block truncate max-w-[200px]">
                    {link.subtitle}
                  </span>
                )}
              </div>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-700 transition-colors" />
          </a>
        ))}
      </div>
    </div>
  );
};
