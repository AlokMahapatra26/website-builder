import React, { useState } from 'react';
import { AppConfig } from '../../types/config';
import { Car, Users, Briefcase, Calendar, MapPin, Send } from 'lucide-react';
import { getComputedTheme } from '../../lib/themeUtils';

interface TaxiBookingProps {
  config: AppConfig;
}

export const TaxiBooking: React.FC<TaxiBookingProps> = ({ config }) => {
  const { rides, hourlyPackages, vehicles, contact, brand } = config;
  const { theme } = brand;
  const t = getComputedTheme(theme);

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
    const pkgDetails = currentRideObj?.hasHourlyPackages && currentPkgObj ? ` (${currentPkgObj.hours}, ${currentPkgObj.km})` : '';

    const lines = [
      `🚖 *New Ride Booking Request*`,
      `*Trip Type:* ${rideName}${pkgDetails}`,
      `*Vehicle:* ${vehicleName}`,
      pickup ? `*Pickup:* ${pickup}` : '',
      drop ? `*Drop:* ${drop}` : '',
      pickupDate ? `*Date & Time:* ${pickupDate}` : '',
    ].filter(Boolean);

    const message = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/${contact.whatsappPhone}?text=${message}`, '_blank');
  };

  return (
    <div id="booking" className="w-full px-4 py-3">
      <div
        className="w-full border p-4 shadow-sm transition-all duration-200"
        style={{
          backgroundColor: t.cardBg,
          borderColor: t.border,
          color: t.text,
          borderRadius: t.cardRadius,
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-3 border-b pb-2.5" style={{ borderColor: t.border }}>
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors"
              style={{
                backgroundColor: `${t.primary}18`,
                color: t.primary,
              }}
            >
              <Car className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-sm tracking-tight" style={{ color: t.text }}>
              Book Your Cab
            </h3>
          </div>
          <span
            className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full border transition-colors"
            style={{
              backgroundColor: t.isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
              color: t.muted,
              borderColor: t.border,
            }}
          >
            Instant Quote
          </span>
        </div>

        {/* Ride Types Tabs */}
        <div
          className="grid grid-cols-3 gap-1 mb-3 p-1 rounded-xl border transition-colors"
          style={{
            backgroundColor: t.isDark ? 'rgba(255,255,255,0.04)' : '#f1f5f9',
            borderColor: t.border,
            borderRadius: t.buttonRadius,
          }}
        >
          {rides.map((ride) => {
            const isSelected = selectedRide === ride.id;
            return (
              <button
                key={ride.id}
                type="button"
                onClick={() => setSelectedRide(ride.id)}
                className="py-1.5 px-2 text-[11px] font-semibold transition-all text-center truncate"
                style={{
                  backgroundColor: isSelected ? t.primary : 'transparent',
                  color: isSelected ? t.primaryContrast : t.muted,
                  borderRadius: `calc(${t.buttonRadius} - 3px)`,
                  boxShadow: isSelected ? '0 1px 3px rgba(0,0,0,0.1)' : undefined,
                }}
              >
                {ride.label}
              </button>
            );
          })}
        </div>

        {/* Hourly Packages if applicable */}
        {currentRideObj?.hasHourlyPackages && (
          <div className="mb-3">
            <span className="text-[11px] font-medium block mb-1.5" style={{ color: t.muted }}>
              Select Package Duration:
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {hourlyPackages.map((pkg) => {
                const isSelected = selectedPackage === pkg.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedPackage(pkg.id)}
                    className="p-1.5 border text-center transition-all"
                    style={{
                      backgroundColor: isSelected
                        ? t.primary
                        : (t.isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc'),
                      borderColor: isSelected ? t.primary : t.border,
                      color: isSelected ? t.primaryContrast : t.text,
                      borderRadius: t.buttonRadius,
                      boxShadow: isSelected ? `0 2px 8px ${t.primary}33` : undefined,
                    }}
                  >
                    <span className="text-[11px] font-bold block">{pkg.hours}</span>
                    <span
                      className="text-[9px] block opacity-80"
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

        {/* Vehicle Selection */}
        <div className="mb-3">
          <span className="text-[11px] font-medium block mb-1.5" style={{ color: t.muted }}>
            Choose Fleet Vehicle:
          </span>
          <div className="grid grid-cols-2 gap-2">
            {vehicles.slice(0, 4).map((veh) => {
              const isSelected = (selectedVehicle || vehicles[0]?.id) === veh.id;
              return (
                <div
                  key={veh.id}
                  onClick={() => setSelectedVehicle(veh.id)}
                  className="p-2.5 border cursor-pointer transition-all shadow-2xs"
                  style={{
                    backgroundColor: isSelected
                      ? (t.isDark ? 'rgba(255,255,255,0.08)' : `${t.primary}0d`)
                      : (t.isDark ? 'rgba(255,255,255,0.02)' : '#ffffff'),
                    borderColor: isSelected ? t.primary : t.border,
                    borderRadius: t.buttonRadius,
                    boxShadow: isSelected ? `0 0 0 1.5px ${t.primary}` : undefined,
                  }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold truncate" style={{ color: t.text }}>
                      {veh.name}
                    </span>
                    {veh.pricePerKm && (
                      <span className="text-[10px] font-semibold" style={{ color: t.accent }}>
                        {veh.pricePerKm}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-[10px]" style={{ color: t.muted }}>
                    <span className="flex items-center gap-0.5">
                      <Users className="w-3 h-3 opacity-60" />
                      {veh.capacity}
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Briefcase className="w-3 h-3 opacity-60" />
                      {veh.luggage}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Inputs */}
        <form onSubmit={handleBookOnWhatsApp} className="space-y-2">
          <div className="relative">
            <MapPin className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: t.muted }} />
            <input
              type="text"
              placeholder="Pickup Location"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              className="w-full border pl-8 pr-3 py-2 text-xs focus:outline-none transition-colors"
              style={{
                backgroundColor: t.inputBg,
                borderColor: t.border,
                color: t.text,
                borderRadius: t.buttonRadius,
              }}
            />
          </div>

          <div className="relative">
            <MapPin className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: t.muted }} />
            <input
              type="text"
              placeholder="Drop Location"
              value={drop}
              onChange={(e) => setDrop(e.target.value)}
              className="w-full border pl-8 pr-3 py-2 text-xs focus:outline-none transition-colors"
              style={{
                backgroundColor: t.inputBg,
                borderColor: t.border,
                color: t.text,
                borderRadius: t.buttonRadius,
              }}
            />
          </div>

          <div className="relative">
            <Calendar className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: t.muted }} />
            <input
              type="text"
              placeholder="Date & Pickup Time"
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              className="w-full border pl-8 pr-3 py-2 text-xs focus:outline-none transition-colors"
              style={{
                backgroundColor: t.inputBg,
                borderColor: t.border,
                color: t.text,
                borderRadius: t.buttonRadius,
              }}
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all active:scale-98 mt-3 hover:opacity-90"
            style={{
              backgroundColor: t.primary,
              color: t.primaryContrast,
              borderRadius: t.buttonRadius,
              boxShadow: `0 2px 10px ${t.primary}33`,
            }}
          >
            <Send className="w-3.5 h-3.5 opacity-90" />
            <span>Request Quote via WhatsApp</span>
          </button>
        </form>
      </div>
    </div>
  );
};
