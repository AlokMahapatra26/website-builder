import React, { useState } from 'react';
import { AppConfig } from '../../types/config';
import { Compass, Users, Calendar, MapPin, Send } from 'lucide-react';

interface TravelBookingProps {
  config: AppConfig;
}

export const TravelBooking: React.FC<TravelBookingProps> = ({ config }) => {
  const { contact, brand } = config;
  const { theme } = brand;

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
        className="w-full bg-white border border-slate-200/90 p-4 shadow-sm text-slate-800"
        style={{ borderRadius: theme.cardRadius }}
      >
        <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-blue-50 text-blue-600">
              <Compass className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-sm tracking-tight text-slate-900">Custom Tour Enquiry</h3>
          </div>
          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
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
                className={`p-2 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900/15 shadow-xs'
                    : 'border-slate-200/90 bg-white hover:border-slate-300'
                }`}
              >
                <span className="text-[11px] font-bold text-slate-900 block truncate">{pkg.name}</span>
                <span className="text-[9px] text-slate-500 block">{pkg.duration}</span>
                <span className="text-[10px] font-semibold text-emerald-700 mt-1 block">
                  {pkg.price}
                </span>
              </button>
            );
          })}
        </div>

        <form onSubmit={handleInquire} className="space-y-2">
          <div className="relative">
            <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Or enter custom destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full bg-slate-50/80 border border-slate-200 rounded-xl pl-8 pr-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="relative">
              <Users className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="number"
                min="1"
                max="50"
                value={passengers}
                onChange={(e) => setPassengers(Number(e.target.value))}
                placeholder="Travelers"
                className="w-full bg-slate-50/80 border border-slate-200 rounded-xl pl-8 pr-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:bg-white"
              />
            </div>
            <div className="relative">
              <Calendar className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Travel Date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                className="w-full bg-slate-50/80 border border-slate-200 rounded-xl pl-8 pr-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:bg-white"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all active:scale-98 mt-3 bg-slate-900 text-white hover:bg-slate-800"
            style={{ borderRadius: theme.buttonRadius }}
          >
            <Send className="w-3.5 h-3.5 text-slate-300" />
            <span>Plan My Custom Tour</span>
          </button>
        </form>
      </div>
    </div>
  );
};
