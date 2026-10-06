import React from 'react';
import { Globe, Phone, Mail, MapPin, Star, ExternalLink, MessageCircle } from 'lucide-react';

export interface SocialIconOption {
  id: string;
  label: string;
  defaultLabel: string;
  placeholderUrl: string;
}

export const AVAILABLE_SOCIAL_ICONS: SocialIconOption[] = [
  { id: 'website', label: 'Website', defaultLabel: 'Official Website', placeholderUrl: 'https://example.com' },
  { id: 'instagram', label: 'Instagram', defaultLabel: 'Instagram', placeholderUrl: 'https://instagram.com/yourhandle' },
  { id: 'whatsapp', label: 'WhatsApp', defaultLabel: 'WhatsApp Chat', placeholderUrl: 'https://wa.me/919876543210' },
  { id: 'phone', label: 'Phone / Call', defaultLabel: 'Call Us Now', placeholderUrl: 'tel:+919876543210' },
  { id: 'email', label: 'Email', defaultLabel: 'Customer Support', placeholderUrl: 'mailto:contact@example.com' },
  { id: 'facebook', label: 'Facebook', defaultLabel: 'Facebook Page', placeholderUrl: 'https://facebook.com/yourpage' },
  { id: 'youtube', label: 'YouTube', defaultLabel: 'YouTube Channel', placeholderUrl: 'https://youtube.com/@channel' },
  { id: 'twitter', label: 'X (Twitter)', defaultLabel: 'Follow on X', placeholderUrl: 'https://x.com/yourhandle' },
  { id: 'linkedin', label: 'LinkedIn', defaultLabel: 'LinkedIn Profile', placeholderUrl: 'https://linkedin.com/company/yourcompany' },
  { id: 'map', label: 'Google Maps', defaultLabel: 'Find Our Office', placeholderUrl: 'https://maps.google.com/?q=...' },
  { id: 'telegram', label: 'Telegram', defaultLabel: 'Telegram Support', placeholderUrl: 'https://t.me/yourusername' },
  { id: 'review', label: 'Google Review', defaultLabel: 'Review Us on Google', placeholderUrl: 'https://g.page/r/...' },
  { id: 'link', label: 'Custom Link', defaultLabel: 'Helpful Link', placeholderUrl: 'https://...' },
];

interface SocialIconProps {
  type: string;
  className?: string;
}

export const SocialIcon: React.FC<SocialIconProps> = ({ type, className = 'w-4 h-4' }) => {
  const normType = (type || '').toLowerCase().trim();

  switch (normType) {
    case 'instagram':
      return (
        <svg className={`${className} text-pink-600`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg className={`${className} text-emerald-600`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg className={`${className} text-blue-600`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg className={`${className} text-red-600`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case 'twitter':
    case 'x':
      return (
        <svg className={`${className} text-slate-900`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg className={`${className} text-sky-700`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.45 1.45 0 1 0-.01-2.9 1.45 1.45 0 0 0 .01 2.9m1.4 9.74V10.13H5.06v8.37h2.8z" />
        </svg>
      );
    case 'telegram':
      return (
        <svg className={`${className} text-sky-500`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
        </svg>
      );
    case 'phone':
    case 'call':
      return <Phone className={`${className} text-emerald-600`} />;
    case 'email':
    case 'mail':
      return <Mail className={`${className} text-indigo-600`} />;
    case 'map':
    case 'location':
      return <MapPin className={`${className} text-rose-600`} />;
    case 'review':
      return <Star className={`${className} text-amber-500 fill-amber-500`} />;
    case 'website':
    case 'globe':
      return <Globe className={`${className} text-blue-600`} />;
    default:
      return <ExternalLink className={`${className} text-slate-600`} />;
  }
};
