import React, { useState, useRef, useEffect } from 'react';
import { AppConfig } from '../../types/config';
import {
  Car,
  Users,
  Briefcase,
  Calendar,
  MapPin,
  Send,
  MessageCircle,
  CheckCircle2,
  Clock,
  Shield,
  ArrowRight,
} from 'lucide-react';
import { getComputedTheme } from '../../lib/themeUtils';
import { useBuilderStore } from '../../store/useBuilderStore';

interface TaxiBookingProps {
  config: AppConfig;
}

export const TaxiBooking: React.FC<TaxiBookingProps> = ({ config }) => {
  const { rides, hourlyPackages, vehicles, contact, brand, taxiBooking } = config;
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

  const isDesktop =
    containerWidth !== null
      ? containerWidth >= 840
      : deviceMode === 'desktop';

  const [selectedRide, setSelectedRide] = useState(rides[0]?.id || 'local');
  const [selectedPackage, setSelectedPackage] = useState(hourlyPackages[0]?.id || '');
  const [selectedVehicle, setSelectedVehicle] = useState(vehicles[0]?.id || '');
  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');
  const [pickupDate, setPickupDate] = useState('');

  const currentRideObj = rides.find((r) => r.id === selectedRide);
  const currentVehicleObj = vehicles.find((v) => v.id === selectedVehicle) || vehicles[0];
  const currentPkgObj = hourlyPackages.find((p) => p.id === selectedPackage);

  const handleBookOnWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const rideName = currentRideObj?.label || selectedRide;
    const vehicleName = currentVehicleObj?.name || 'Standard';
    const pkgDetails =
      currentRideObj?.hasHourlyPackages && currentPkgObj
        ? ` (${currentPkgObj.hours}, ${currentPkgObj.km})`
        : '';

    const lines = [
      `🚖 *New Ride Booking Request*`,
      `*Trip Type:* ${rideName}${pkgDetails}`,
      `*Vehicle:* ${vehicleName}`,
      pickup ? `*Pickup Location:* ${pickup}` : '',
      drop ? `*Drop Location:* ${drop}` : '',
      pickupDate ? `*Date & Time:* ${pickupDate}` : '',
    ].filter(Boolean);

    const message = encodeURIComponent(lines.join('\n'));
    const phone = contact.whatsappPhone?.replace(/[^0-9]/g, '') || '';
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  const tb = taxiBooking || {
    badge: 'Instant Quote',
    title: 'Book Your Cab',
    subtitle: 'Choose trip type, select vehicle & get instant WhatsApp booking confirmation.',
    fontSize: 'medium',
    submitButtonText: 'Request Quote via WhatsApp',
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

  const vehNameSizeClass =
    fontSize === 'small'
      ? 'text-xs font-bold'
      : fontSize === 'large'
      ? 'text-sm sm:text-base font-bold'
      : 'text-xs sm:text-sm font-bold';

  const vehSpecSizeClass =
    fontSize === 'small'
      ? 'text-[9px]'
      : fontSize === 'large'
      ? 'text-[11px]'
      : 'text-[10px]';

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
      id="booking"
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
                <Car className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[2.2]" />
              </div>
              <div>
                <h3 className={`${titleSizeClass} tracking-tight leading-tight`} style={{ color: t.text }}>
                  {tb.title || 'Book Your Cab'}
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
            {/* 1. Ride Types Segmented Tabs */}
            <div>
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider block mb-1.5" style={{ color: t.muted }}>
                1. Trip Category
              </span>
              <div
                className="flex flex-wrap gap-1 p-1 rounded-xl border transition-colors shadow-2xs"
                style={{
                  backgroundColor: t.isDark ? 'rgba(255,255,255,0.04)' : '#f8fafc',
                  borderColor: t.border,
                  borderRadius: t.buttonRadius || '0.75rem',
                }}
              >
                {rides.map((ride) => {
                  const isSelected = selectedRide === ride.id;
                  return (
                    <button
                      key={ride.id}
                      type="button"
                      onClick={() => setSelectedRide(ride.id)}
                      className="flex-1 min-w-[85px] py-2 px-2.5 text-xs font-bold transition-all text-center truncate cursor-pointer select-none"
                      style={{
                        backgroundColor: isSelected ? t.primary : 'transparent',
                        color: isSelected ? t.primaryContrast : t.muted,
                        borderRadius: `calc(${t.buttonRadius || '0.75rem'} - 4px)`,
                        boxShadow: isSelected ? '0 2px 6px rgba(0,0,0,0.12)' : undefined,
                      }}
                    >
                      {ride.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hourly Packages (if selected trip type has them) */}
            {currentRideObj?.hasHourlyPackages && (
              <div className="animate-fadeIn">
                <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider block mb-1.5" style={{ color: t.muted }}>
                  Package Duration
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                  {hourlyPackages.map((pkg) => {
                    const isSelected = selectedPackage === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedPackage(pkg.id)}
                        className="p-2 border text-center transition-all cursor-pointer rounded-xl hover:-translate-y-0.5 shadow-2xs"
                        style={{
                          backgroundColor: isSelected
                            ? t.primary
                            : t.isDark
                            ? 'rgba(255,255,255,0.03)'
                            : '#ffffff',
                          borderColor: isSelected ? t.primary : t.border,
                          color: isSelected ? t.primaryContrast : t.text,
                          borderRadius: t.buttonRadius || '0.75rem',
                          boxShadow: isSelected ? `0 2px 10px ${t.primary}33` : undefined,
                        }}
                      >
                        <span className="text-xs font-bold block">{pkg.hours}</span>
                        <span
                          className="text-[10px] block opacity-85 mt-0.5"
                          style={{ color: isSelected ? t.primaryContrast : t.muted }}
                        >
                          {pkg.km}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Split Grid for Desktop: Vehicles on Left/Top, Route Inputs & Booking on Right/Bottom */}
            <div className={`grid gap-4 ${isPhone ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'}`}>
              {/* Vehicles Column */}
              <div className={isPhone ? 'w-full' : 'lg:col-span-7'}>
                <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider block mb-1.5" style={{ color: t.muted }}>
                  2. Choose Fleet Vehicle
                </span>
                <div className={`grid gap-2.5 ${isPhone ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-2'}`}>
                  {vehicles.map((veh) => {
                    const isSelected = (selectedVehicle || vehicles[0]?.id) === veh.id;
                    return (
                      <div
                        key={veh.id}
                        onClick={() => setSelectedVehicle(veh.id)}
                        className="group relative p-3 sm:p-3.5 border cursor-pointer transition-all duration-200 hover:-translate-y-0.5 shadow-2xs select-none rounded-xl"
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
                        <div className="flex items-start justify-between gap-1.5 mb-1.5">
                          <span className={`${vehNameSizeClass} truncate leading-tight`} style={{ color: t.text }}>
                            {veh.name}
                          </span>
                          {isSelected && (
                            <CheckCircle2
                              className="w-3.5 h-3.5 shrink-0"
                              style={{ color: t.primary }}
                            />
                          )}
                        </div>

                        {veh.pricePerKm && (
                          <div className="mb-2">
                            <span
                              className="inline-block text-[10px] sm:text-[11px] font-bold px-1.5 py-0.5 rounded-md border font-mono"
                              style={{
                                backgroundColor: `${t.primary}10`,
                                borderColor: `${t.primary}25`,
                                color: t.primary,
                              }}
                            >
                              {veh.pricePerKm}
                            </span>
                          </div>
                        )}

                        <div className={`flex items-center gap-3 ${vehSpecSizeClass}`} style={{ color: t.muted }}>
                          <span className="flex items-center gap-1 font-medium">
                            <Users className="w-3 h-3 opacity-70" />
                            {veh.capacity}
                          </span>
                          <span className="flex items-center gap-1 font-medium">
                            <Briefcase className="w-3 h-3 opacity-70" />
                            {veh.luggage}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Form & Confirmation Column */}
              <div className={isPhone ? 'w-full' : 'lg:col-span-5'}>
                <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider block mb-1.5" style={{ color: t.muted }}>
                  3. Travel Details & Schedule
                </span>

                <form
                  onSubmit={handleBookOnWhatsApp}
                  className="p-3.5 sm:p-4 rounded-xl border space-y-2.5 transition-all shadow-2xs"
                  style={{
                    backgroundColor: t.isDark ? 'rgba(255,255,255,0.02)' : '#fafafa',
                    borderColor: t.border,
                    borderRadius: t.buttonRadius || '0.75rem',
                  }}
                >
                  <div className="relative">
                    <MapPin className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: t.primary }} />
                    <input
                      type="text"
                      placeholder="Pickup Location (e.g. Airport, Hotel, Home)"
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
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

                  <div className="relative">
                    <MapPin className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: t.muted }} />
                    <input
                      type="text"
                      placeholder="Drop Destination / Address"
                      value={drop}
                      onChange={(e) => setDrop(e.target.value)}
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

                  <div className="relative">
                    <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: t.muted }} />
                    <input
                      type="text"
                      placeholder="Date & Pickup Time (e.g. Tomorrow 8:00 AM)"
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className={`w-full border pl-9 pr-3 rounded-lg focus:outline-none transition-colors ${inputSizeClass}`}
                      style={{
                        backgroundColor: t.cardBg,
                        borderColor: t.border,
                        color: t.text,
                        borderRadius: t.buttonRadius || '0.5rem',
                      }}
                    />
                  </div>

                  {/* Trip Summary Chip */}
                  <div
                    className="p-2 rounded-lg border text-[11px] font-medium flex items-center justify-between gap-1"
                    style={{
                      backgroundColor: `${t.primary}08`,
                      borderColor: `${t.primary}20`,
                      color: t.text,
                    }}
                  >
                    <span className="truncate">
                      <strong>{currentVehicleObj?.name || 'Selected Ride'}</strong> • {currentRideObj?.label || 'Local'}
                    </span>
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold shrink-0">
                      Instant Booking
                    </span>
                  </div>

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
                    <span>{tb.submitButtonText || 'Request Quote via WhatsApp'}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>

                  <div className="flex items-center justify-center gap-3 pt-1 text-[10px]" style={{ color: t.muted }}>
                    <span className="flex items-center gap-1">
                      <Shield className="w-3 h-3 text-emerald-500" />
                      Verified Drivers
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-blue-500" />
                      24/7 Dispatch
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
