import React, { useState } from 'react';
import { AppConfig } from '../../types/config';
import { Compass, Users, Calendar, MapPin, Send } from 'lucide-react';
import { getComputedTheme } from '../../lib/themeUtils';

interface TravelBookingProps {
  config: AppConfig;
}

export const TravelBooking: React.FC<TravelBookingProps> = ({ config }) => {
  const { contact, brand } = config;
  const { theme } = brand;
  const t = getComputedTheme(theme);

  const [destination, setDestination] = useState('Goa Beach Holiday');
  const [passengers, setPassengers] = useState(2);
  const [departureDate, setDepartureDate] = useState('');

  const samplePackages = [
    { id: 'p1', name: 'Goa Coastal Tour', duration: '3N/4D', price: '₹9,999' },
    { id: 'p2', name: 'Himachal Explorer', duration: '5N/6D', price: '₹14,999' },
    { id: 'p3', name: 'Kerala Backwaters', duration: '4N/5D', price: '₹12,499' },
  ];

  const handleInquire = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `🌴 *Holiday Tour Package Enquiry*`,
      `*Package / Destination:* ${destination}`,
      `*Passengers:* ${passengers} Person(s)`,
      departureDate ? `*Preferred Date:* ${departureDate}` : '',
    ].filter(Boolean);

    const message = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/${contact.whatsappPhone}?text=${message}`, '_blank');
  };

  return (
    <div className="w-full px-4 py-3">
      <div
        className="w-full border p-4 shadow-sm transition-all duration-200"
        style={{
          backgroundColor: t.cardBg,
          borderColor: t.border,
          color: t.text,
          borderRadius: t.cardRadius,
        }}
      >
        <div className="flex items-center justify-between mb-3 border-b pb-2.5" style={{ borderColor: t.border }}>
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors"
              style={{
                backgroundColor: `${t.primary}18`,
                color: t.primary,
              }}
            >
              <Compass className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-sm tracking-tight" style={{ color: t.text }}>
              Custom Tour Enquiry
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
            All-Inclusive
          </span>
        </div>

        {/* Packages pills */}
        <div className="grid grid-cols-3 gap-1.5 mb-3">
          {samplePackages.map((pkg) => {
            const isSelected = destination === pkg.name;
            return (
              <button
                key={pkg.id}
                type="button"
                onClick={() => setDestination(pkg.name)}
                className="p-2 border text-left transition-all shadow-2xs"
                style={{
                  backgroundColor: isSelected
                    ? (t.isDark ? 'rgba(255,255,255,0.08)' : `${t.primary}0d`)
                    : (t.isDark ? 'rgba(255,255,255,0.02)' : '#ffffff'),
                  borderColor: isSelected ? t.primary : t.border,
                  borderRadius: t.buttonRadius,
                  boxShadow: isSelected ? `0 0 0 1.5px ${t.primary}` : undefined,
                }}
              >
                <span className="text-[11px] font-bold block truncate" style={{ color: t.text }}>
                  {pkg.name}
                </span>
                <span className="text-[9px] block" style={{ color: t.muted }}>
                  {pkg.duration}
                </span>
                <span className="text-[10px] font-semibold mt-1 block" style={{ color: t.accent }}>
                  {pkg.price}
                </span>
              </button>
            );
          })}
        </div>

        <form onSubmit={handleInquire} className="space-y-2">
          <div className="relative">
            <MapPin className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: t.muted }} />
            <input
              type="text"
              placeholder="Or enter custom destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full border pl-8 pr-3 py-2 text-xs focus:outline-none transition-colors"
              style={{
                backgroundColor: t.inputBg,
                borderColor: t.border,
                color: t.text,
                borderRadius: t.buttonRadius,
              }}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="relative">
              <Users className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: t.muted }} />
              <input
                type="number"
                min="1"
                max="50"
                value={passengers}
                onChange={(e) => setPassengers(Number(e.target.value))}
                placeholder="Travelers"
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
                placeholder="Travel Date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                className="w-full border pl-8 pr-3 py-2 text-xs focus:outline-none transition-colors"
                style={{
                  backgroundColor: t.inputBg,
                  borderColor: t.border,
                  color: t.text,
                  borderRadius: t.buttonRadius,
                }}
              />
            </div>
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
            <span>Plan My Custom Tour</span>
          </button>
        </form>
      </div>
    </div>
  );
};
