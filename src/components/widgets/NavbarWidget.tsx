import React, { useState, useEffect, useRef } from 'react';
import { BrandConfig, ContactConfig, NavbarConfig, ThemeConfig } from '../../types/config';
import { useBuilderStore } from '../../store/useBuilderStore';
import {
  Menu,
  X,
  Phone,
  MessageSquare,
  ArrowRight,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import { getComputedTheme } from '../../lib/themeUtils';

interface NavbarWidgetProps {
  brand: BrandConfig;
  contact: ContactConfig;
  navbar?: NavbarConfig;
  theme: ThemeConfig;
}

export const NavbarWidget: React.FC<NavbarWidgetProps> = ({
  brand,
  contact,
  navbar,
  theme,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const [containerWidth, setContainerWidth] = useState<number | null>(null);

  // Read deviceMode from global store
  const deviceMode = useBuilderStore((s) => s.deviceMode);

  // Observe container width
  useEffect(() => {
    if (!navRef.current) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    ro.observe(navRef.current);
    return () => ro.disconnect();
  }, []);

  // Observe window resize as fallback
  const [isWindowMobile, setIsWindowMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const handleResize = () => {
      setIsWindowMobile(window.innerWidth < 640);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Determine if we should display the mobile hamburger layout
  const isMobile =
    deviceMode === 'phone' ||
    (containerWidth !== null ? containerWidth < 600 : false) ||
    isWindowMobile;

  const navSettings: NavbarConfig = navbar || {
    sticky: true,
    showLogo: true,
    ctaText: 'Book Ride',
    ctaAction: 'booking',
    links: [
      { label: 'Rides', href: '#booking' },
      { label: 'Tours', href: '#tours' },
      { label: 'Reviews', href: '#reviews' },
      { label: 'Gallery', href: '#gallery' },
      { label: 'Contact', href: '#contact' },
    ],
  };

  const getCtaHref = () => {
    if (navSettings.ctaAction === 'whatsapp') {
      return `https://wa.me/${contact.whatsappPhone}?text=Hi%2C+I+want+to+book+a+ride`;
    }
    if (navSettings.ctaAction === 'call') {
      return `tel:${contact.primaryPhone}`;
    }
    return '#booking';
  };

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const t = getComputedTheme(theme);

  return (
    <nav
      ref={navRef}
      className={`w-full z-40 transition-all ${
        navSettings.sticky ? 'sticky top-0 backdrop-blur-md border-b shadow-2xs' : 'relative border-b'
      }`}
      style={{
        backgroundColor: t.isDark ? `${t.cardBg}f2` : 'rgba(255,255,255,0.92)',
        borderColor: t.border,
        color: t.text,
      }}
    >
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <a href="#" className="flex items-center gap-2.5 group">
          {navSettings.showLogo && brand.logoUrl && (
            <div
              className="w-8 h-8 rounded-full overflow-hidden border shrink-0"
              style={{ backgroundColor: t.cardBg, borderColor: t.border }}
            >
              <img src={brand.logoUrl} alt={brand.name} className="w-full h-full object-cover" />
            </div>
          )}
          <span
            className="font-bold text-sm tracking-tight transition-colors truncate max-w-[150px] sm:max-w-xs"
            style={{ color: t.text }}
          >
            {brand.shortName || brand.name}
          </span>
        </a>

        {/* Desktop / Tablet Navigation Links */}
        {!isMobile && (
          <div className="flex items-center gap-1.5">
            {navSettings.links.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors hover:opacity-80"
                style={{ color: t.muted }}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}

        {/* Desktop Action & Mobile Hamburger */}
        <div className="flex items-center gap-2">
          {!isMobile && (
            <a
              href={getCtaHref()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-xs active:scale-95 transition-all hover:opacity-90"
              style={{
                backgroundColor: t.primary,
                color: t.primaryContrast,
                borderRadius: t.buttonRadius,
                boxShadow: `0 2px 8px ${t.primary}33`,
              }}
            >
              <span>{navSettings.ctaText || 'Book Now'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          )}

          {/* Mobile Hamburger Menu Toggle Button */}
          {isMobile && (
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl transition-colors cursor-pointer"
              style={{ color: t.text }}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Slide-Down Drawer Menu */}
      {isMobile && isOpen && (
        <div
          className="border-t backdrop-blur-md px-4 pt-3 pb-5 space-y-3 shadow-xl animate-in slide-in-from-top-2 duration-200"
          style={{
            backgroundColor: t.cardBg,
            borderColor: t.border,
          }}
        >
          {/* Navigation Links */}
          <div className="space-y-1">
            {navSettings.links.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                onClick={handleLinkClick}
                className="flex items-center justify-between p-2.5 rounded-xl text-xs font-semibold transition-colors"
                style={{ color: t.text }}
              >
                <span>{link.label}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" style={{ color: t.muted }} />
              </a>
            ))}
          </div>

          {/* Primary CTA in Mobile Drawer */}
          <a
            href={getCtaHref()}
            onClick={handleLinkClick}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold shadow-xs active:scale-95 transition-all"
            style={{
              backgroundColor: t.primary,
              color: t.primaryContrast,
              borderRadius: t.buttonRadius,
            }}
          >
            <span>{navSettings.ctaText || 'Book Ride'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Action Buttons Strip */}
          <div className="pt-2 border-t grid grid-cols-2 gap-2" style={{ borderColor: t.border }}>
            <a
              href={`tel:${contact.primaryPhone}`}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-semibold border transition-colors"
              style={{
                backgroundColor: t.isDark ? 'rgba(255,255,255,0.06)' : '#f1f5f9',
                borderColor: t.border,
                color: t.text,
              }}
            >
              <Phone className="w-3.5 h-3.5 opacity-70" />
              <span>Direct Call</span>
            </a>

            <a
              href={`https://wa.me/${contact.whatsappPhone}?text=Hi%2C+I+want+to+book+a+ride`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold hover:bg-emerald-100 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* City / Location Note */}
          {brand.locationText && (
            <div className="pt-1 flex items-center justify-center gap-1 text-[11px] text-slate-500">
              <MapPin className="w-3 h-3 text-slate-400" />
              <span>{brand.locationText}</span>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};
