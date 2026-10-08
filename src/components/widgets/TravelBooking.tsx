import React, { useState, useRef, useEffect } from 'react';
import { AppConfig } from '../../types/config';
import {
  Compass,
  Users,
  Calendar,
  MapPin,
  Clock,
  Sparkles,
  MessageCircle,
  CheckCircle2,
  Shield,
  ArrowRight,
} from 'lucide-react';
import { getComputedTheme } from '../../lib/themeUtils';
import { useBuilderStore } from '../../store/useBuilderStore';

interface TravelBookingProps {
  config: AppConfig;
}

export const TravelBooking: React.FC<TravelBookingProps> = ({ config }) => {
  const { contact, brand, travelBooking } = config;
  const { theme } = brand;
  const t = getComputedTheme(theme);
  const deviceMode = useBuilderStore((s) => s.deviceMode);

  const sectionRef = useRef<HTMLDivElement>(null);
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

  const tb = travelBooking || {
    badge: 'Curated Holidays',
    title: 'Tour Packages Enquiry',
    subtitle: 'Choose your dream destination or customize an all-inclusive vacation package.',
    fontSize: 'medium',
    submitButtonText: 'Plan My Custom Tour on WhatsApp',
    packages: [
      { id: 'p1', name: 'Goa Coastal Getaway', duration: '3N / 4D', price: '₹9,999', badge: 'Popular' },
      { id: 'p2', name: 'Himachal Mountain Explorer', duration: '5N / 6D', price: '₹14,999', badge: 'Hill Station' },
      { id: 'p3', name: 'Kerala Backwaters Cruise', duration: '4N / 5D', price: '₹12,499', badge: 'Scenic' },
      { id: 'p4', name: 'Rajasthan Heritage Circuit', duration: '4N / 5D', price: '₹16,499', badge: 'Culture' },
    ],
  };

  const packagesList = tb.packages && tb.packages.length > 0
    ? tb.packages
    : [
        { id: 'p1', name: 'Goa Coastal Getaway', duration: '3N / 4D', price: '₹9,999', badge: 'Popular' },
        { id: 'p2', name: 'Himachal Mountain Explorer', duration: '5N / 6D', price: '₹14,999', badge: 'Hill Station' },
        { id: 'p3', name: 'Kerala Backwaters Cruise', duration: '4N / 5D', price: '₹12,499', badge: 'Scenic' },
        { id: 'p4', name: 'Rajasthan Heritage Circuit', duration: '4N / 5D', price: '₹16,499', badge: 'Culture' },
      ];

  const [destination, setDestination] = useState(packagesList[0]?.name || 'Goa Coastal Getaway');
  const [passengers, setPassengers] = useState(2);
  const [departureDate, setDepartureDate] = useState('');

  const selectedPackageObj = packagesList.find((p) => p.name === destination);

  const handleInquire = (e: React.FormEvent) => {
    e.preventDefault();
    const pkgDetails = selectedPackageObj
      ? ` (${selectedPackageObj.duration}, ${selectedPackageObj.price})`
      : '';

    const lines = [
      `🌴 *Holiday Tour Package Enquiry*`,
      `*Package / Destination:* ${destination}${pkgDetails}`,
      `*Passengers:* ${passengers} Person(s)`,
      departureDate ? `*Preferred Date:* ${departureDate}` : '',
    ].filter(Boolean);

    const message = encodeURIComponent(lines.join('\n'));
    const phone = contact.whatsappPhone?.replace(/[^0-9]/g, '') || '';
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  const fontSize = tb.fontSize || 'medium';

  // Typography scaling classes
  const titleSizeClass =
    fontSize === 'small'
      ? 'text-base sm:text-lg md:text-xl font-bold'
      : fontSize === 'large'
      ? 'text-xl sm:text-2xl md:text-3xl font-extrabold'
      : 'text-lg sm:text-xl md:text-2xl font-extrabold'; // medium

  const subtitleSizeClass =
    fontSize === 'small'
      ? 'text-[11px] sm:text-xs'
      : fontSize === 'large'
      ? 'text-xs sm:text-sm md:text-base'
      : 'text-xs sm:text-sm'; // medium

  const pkgNameSizeClass =
    fontSize === 'small'
      ? 'text-xs font-bold'
      : fontSize === 'large'
      ? 'text-sm sm:text-base font-bold'
      : 'text-xs sm:text-sm font-bold';

  const inputSizeClass =
    fontSize === 'small'
      ? 'py-1.5 text-xs'
      : fontSize === 'large'
      ? 'py-2.5 sm:py-3 text-sm'
      : 'py-2 sm:py-2.5 text-xs sm:text-sm';

  const btnSizeClass =
    fontSize === 'small'
      ? 'py-2 px-3 text-xs'
      : fontSize === 'large'
      ? 'py-3.5 px-6 text-sm sm:text-base'
      : 'py-2.5 sm:py-3 px-4 text-xs sm:text-sm';

  return (
    <section
      ref={sectionRef}
      id="tours"
      className={`w-full relative transition-all ${
        isPhone ? 'px-3 py-3' : isTablet ? 'px-5 py-5' : 'px-6 py-6 sm:py-8'
      }`}
    >
      {/* Ambient Lighting Backdrop Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10 select-none">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 md:w-[600px] h-44 rounded-full blur-3xl opacity-15 dark:opacity-20 transition-all duration-700"
          style={{ backgroundColor: t.primary }}
        />
      </div>

      <div className="max-w-5xl mx-auto">
        <div
          className="w-full border shadow-sm relative overflow-hidden transition-all duration-200"
          style={{
            backgroundColor: t.cardBg,
            borderColor: t.border,
            color: t.text,
            borderRadius: t.cardRadius || '1rem',
          }}
        >
          {/* Header */}
          <div
            className={`flex flex-wrap items-center justify-between gap-3 border-b ${
              isPhone ? 'p-3.5' : 'p-4 sm:p-5'
            }`}
            style={{ borderColor: t.border }}
          >
            <div className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center transition-transform hover:scale-105 shrink-0 shadow-2xs"
                style={{
                  backgroundColor: `${t.primary}15`,
                  color: t.primary,
                }}
              >
                <Compass className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[2.2]" />
              </div>
              <div>
                <h3 className={`${titleSizeClass} tracking-tight leading-tight`} style={{ color: t.text }}>
                  {tb.title || 'Tour Packages Enquiry'}
                </h3>
                {tb.subtitle && (
                  <p className={`${subtitleSizeClass} mt-0.5 leading-snug line-clamp-1`} style={{ color: t.muted }}>
                    {tb.subtitle}
                  </p>
                )}
              </div>
            </div>

            {tb.badge && (
              <div
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase border shadow-2xs shrink-0"
                style={{
                  backgroundColor: `${t.primary}10`,
                  borderColor: `${t.primary}25`,
                  color: t.primary,
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full inline-block animate-pulse"
                  style={{ backgroundColor: t.primary }}
                />
                <span>{tb.badge}</span>
              </div>
            )}
          </div>

          {/* Main Body */}
          <div className={isPhone ? 'p-3.5 space-y-3.5' : 'p-5 sm:p-6 space-y-5'}>
            {/* Split Grid for Desktop: Packages on Left, Booking Form on Right */}
            <div className={`grid gap-4 ${isPhone ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'}`}>
              {/* Packages Column */}
              <div className={isPhone ? 'w-full' : 'lg:col-span-7'}>
                <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider block mb-2" style={{ color: t.muted }}>
                  1. Choose Featured Tour Package
                </span>
                <div className={`grid gap-2.5 ${isPhone ? 'grid-cols-2' : 'grid-cols-2'}`}>
                  {packagesList.map((pkg) => {
                    const isSelected = destination === pkg.name;
                    return (
                      <div
                        key={pkg.id}
                        onClick={() => setDestination(pkg.name)}
                        className="group relative p-3 sm:p-3.5 border cursor-pointer transition-all duration-200 hover:-translate-y-0.5 shadow-2xs select-none rounded-xl flex flex-col justify-between"
                        style={{
                          backgroundColor: isSelected
                            ? t.isDark
                              ? 'rgba(255,255,255,0.08)'
                              : `${t.primary}0d`
                            : t.isDark
                            ? 'rgba(255,255,255,0.02)'
                            : '#ffffff',
                          borderColor: isSelected ? t.primary : t.border,
                          borderRadius: t.buttonRadius || '0.75rem',
                          boxShadow: isSelected ? `0 0 0 1.5px ${t.primary}` : undefined,
                        }}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-1.5 mb-1.5">
                            <span className={`${pkgNameSizeClass} leading-snug line-clamp-2`} style={{ color: t.text }}>
                              {pkg.name}
                            </span>
                            {isSelected && (
                              <CheckCircle2
                                className="w-3.5 h-3.5 shrink-0"
                                style={{ color: t.primary }}
                              />
                            )}
                          </div>

                          {pkg.badge && (
                            <div className="mb-2">
                              <span
                                className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md border"
                                style={{
                                  backgroundColor: `${t.primary}10`,
                                  borderColor: `${t.primary}25`,
                                  color: t.primary,
                                }}
                              >
                                <Sparkles className="w-2.5 h-2.5" />
                                {pkg.badge}
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t mt-1" style={{ borderColor: t.border }}>
                          <span className="flex items-center gap-1 text-[10px] font-medium" style={{ color: t.muted }}>
                            <Clock className="w-3 h-3 opacity-70" />
                            {pkg.duration}
                          </span>
                          <span className="text-xs font-bold font-mono" style={{ color: t.accent || t.primary }}>
                            {pkg.price}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Custom Form Column */}
              <div className={isPhone ? 'w-full' : 'lg:col-span-5'}>
                <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider block mb-2" style={{ color: t.muted }}>
                  2. Travelers & Preferred Schedule
                </span>

                <form
                  onSubmit={handleInquire}
                  className="p-3.5 sm:p-4 rounded-xl border space-y-2.5 transition-all shadow-2xs"
                  style={{
                    backgroundColor: t.isDark ? 'rgba(255,255,255,0.02)' : '#fafafa',
                    borderColor: t.border,
                    borderRadius: t.buttonRadius || '0.75rem',
                  }}
                >
                  {/* Destination Input (or custom) */}
                  <div className="relative">
                    <MapPin className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: t.primary }} />
                    <input
                      type="text"
                      placeholder="Destination / Package Name"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      required
                      className={`w-full border pl-9 pr-3 rounded-lg focus:outline-none transition-colors ${inputSizeClass}`}
                      style={{
                        backgroundColor: t.cardBg,
                        borderColor: t.border,
                        color: t.text,
                        borderRadius: t.buttonRadius || '0.5rem',
                      }}
                    />
                  </div>

                  {/* Passengers & Date Grid */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="relative">
                      <Users className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: t.muted }} />
                      <input
                        type="number"
                        min="1"
                        max="100"
                        placeholder="Travelers"
                        value={passengers}
                        onChange={(e) => setPassengers(Number(e.target.value))}
                        className={`w-full border pl-9 pr-3 rounded-lg focus:outline-none transition-colors ${inputSizeClass}`}
                        style={{
                          backgroundColor: t.cardBg,
                          borderColor: t.border,
                          color: t.text,
                          borderRadius: t.buttonRadius || '0.5rem',
                        }}
                      />
                    </div>

                    <div className="relative">
                      <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: t.muted }} />
                      <input
                        type="text"
                        placeholder="Preferred Date"
                        value={departureDate}
                        onChange={(e) => setDepartureDate(e.target.value)}
                        className={`w-full border pl-9 pr-3 rounded-lg focus:outline-none transition-colors ${inputSizeClass}`}
                        style={{
                          backgroundColor: t.cardBg,
                          borderColor: t.border,
                          color: t.text,
                          borderRadius: t.buttonRadius || '0.5rem',
                        }}
                      />
                    </div>
                  </div>

                  {/* Dynamic Summary Chip */}
                  <div
                    className="p-2 rounded-lg border text-[11px] font-medium flex items-center justify-between gap-1"
                    style={{
                      backgroundColor: `${t.primary}08`,
                      borderColor: `${t.primary}20`,
                      color: t.text,
                    }}
                  >
                    <span className="truncate">
                      <strong>{destination}</strong> • {passengers} Traveler(s)
                    </span>
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold shrink-0">
                      All-Inclusive
                    </span>
                  </div>

                  {/* WhatsApp Enquiry Button */}
                  <button
                    type="submit"
                    className={`w-full font-bold flex items-center justify-center gap-2 shadow-sm transition-all duration-200 active:scale-98 hover:brightness-110 cursor-pointer ${btnSizeClass}`}
                    style={{
                      backgroundColor: '#25D366',
                      color: '#ffffff',
                      borderRadius: t.buttonRadius || '0.5rem',
                      boxShadow: '0 4px 12px rgba(37, 211, 102, 0.25)',
                    }}
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>{tb.submitButtonText || 'Plan My Custom Tour on WhatsApp'}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>

                  <div className="flex items-center justify-center gap-3 pt-1 text-[10px]" style={{ color: t.muted }}>
                    <span className="flex items-center gap-1">
                      <Shield className="w-3 h-3 text-emerald-500" />
                      100% Customized
                    </span>
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-amber-500" />
                      Best Price Guarantee
                    </span>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
