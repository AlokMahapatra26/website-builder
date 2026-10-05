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

  return (
    <nav
      ref={navRef}
      className={`w-full z-40 transition-all ${
        navSettings.sticky ? 'sticky top-0 backdrop-blur-md bg-white/90 border-b border-slate-200/80 shadow-2xs' : 'relative bg-white border-b border-slate-200/70'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <a href="#" className="flex items-center gap-2.5 group">
          {navSettings.showLogo && brand.logoUrl && (
            <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
              <img src={brand.logoUrl} alt={brand.name} className="w-full h-full object-cover" />
            </div>
          )}
          <span className="font-bold text-sm text-slate-900 tracking-tight group-hover:text-black transition-colors truncate max-w-[150px] sm:max-w-xs">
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
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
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
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-xs active:scale-95 transition-all"
              style={{
                backgroundColor: theme.primary,
                color: theme.primaryContrast || '#ffffff',
                borderRadius: theme.buttonRadius,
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
              className="p-2 rounded-xl text-slate-700 hover:text-slate-900 hover:bg-slate-100 active:bg-slate-200 transition-colors cursor-pointer"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X className="w-5 h-5 text-slate-900" /> : <Menu className="w-5 h-5 text-slate-900" />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Slide-Down Drawer Menu */}
      {isMobile && isOpen && (
        <div className="border-t border-slate-100 bg-white/95 backdrop-blur-md px-4 pt-3 pb-5 space-y-3 shadow-xl animate-in slide-in-from-top-2 duration-200">
          {/* Navigation Links */}
          <div className="space-y-1">
            {navSettings.links.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                onClick={handleLinkClick}
                className="flex items-center justify-between p-2.5 rounded-xl text-xs font-semibold text-slate-800 hover:bg-slate-100 active:bg-slate-150 transition-colors"
              >
                <span>{link.label}</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            ))}
          </div>

          {/* Primary CTA in Mobile Drawer */}
          <a
            href={getCtaHref()}
            onClick={handleLinkClick}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold shadow-xs active:scale-95 transition-all"
            style={{
              backgroundColor: theme.primary,
              color: theme.primaryContrast || '#ffffff',
              borderRadius: theme.buttonRadius,
            }}
          >
            <span>{navSettings.ctaText || 'Book Ride'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Action Buttons Strip */}
          <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2">
            <a
              href={`tel:${contact.primaryPhone}`}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-100 text-slate-800 text-xs font-semibold hover:bg-slate-200 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-slate-600" />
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
