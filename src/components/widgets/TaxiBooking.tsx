import React, { useState } from 'react';
import { AppConfig } from '../../types/config';
import { Car, Users, Briefcase, Calendar, MapPin, Send } from 'lucide-react';

interface TaxiBookingProps {
  config: AppConfig;
}

export const TaxiBooking: React.FC<TaxiBookingProps> = ({ config }) => {
  const { rides, hourlyPackages, vehicles, contact, brand } = config;
  const { theme } = brand;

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
        className="w-full bg-white border border-slate-200/90 p-4 shadow-sm text-slate-800"
        style={{ borderRadius: theme.cardRadius }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-slate-100 text-slate-900">
              <Car className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-sm tracking-tight text-slate-900">Book Your Cab</h3>
          </div>
          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
            Instant Quote
          </span>
        </div>

        {/* Ride Types Tabs */}
        <div className="grid grid-cols-3 gap-1 mb-3 bg-slate-100/80 p-1 rounded-xl border border-slate-200/60">
          {rides.map((ride) => {
            const isSelected = selectedRide === ride.id;
            return (
              <button
                key={ride.id}
                type="button"
                onClick={() => setSelectedRide(ride.id)}
                className={`py-1.5 px-2 text-[11px] font-semibold rounded-lg transition-all text-center truncate ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {ride.label}
              </button>
            );
          })}
        </div>

        {/* Hourly Packages if applicable */}
        {currentRideObj?.hasHourlyPackages && (
          <div className="mb-3">
            <span className="text-[11px] text-slate-500 font-medium block mb-1.5">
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
                    className={`p-1.5 rounded-xl border text-center transition-all ${
                      isSelected
                        ? 'border-slate-900 bg-slate-900 text-white shadow-xs'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="text-[11px] font-bold block">{pkg.hours}</span>
                    <span className={`text-[9px] block ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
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
          <span className="text-[11px] text-slate-500 font-medium block mb-1.5">
            Choose Fleet Vehicle:
          </span>
          <div className="grid grid-cols-2 gap-2">
            {vehicles.slice(0, 4).map((veh) => {
              const isSelected = (selectedVehicle || vehicles[0]?.id) === veh.id;
              return (
                <div
                  key={veh.id}
                  onClick={() => setSelectedVehicle(veh.id)}
                  className={`p-2.5 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900/15 shadow-xs'
                      : 'border-slate-200/90 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-slate-900 truncate">{veh.name}</span>
                    {veh.pricePerKm && (
                      <span className="text-[10px] font-semibold text-emerald-700">
                        {veh.pricePerKm}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-slate-500">
                    <span className="flex items-center gap-0.5">
                      <Users className="w-3 h-3 text-slate-400" />
                      {veh.capacity}
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Briefcase className="w-3 h-3 text-slate-400" />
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
            <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Pickup Location"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              className="w-full bg-slate-50/80 border border-slate-200 rounded-xl pl-8 pr-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:bg-white"
            />
          </div>

          <div className="relative">
            <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Drop Location"
              value={drop}
              onChange={(e) => setDrop(e.target.value)}
              className="w-full bg-slate-50/80 border border-slate-200 rounded-xl pl-8 pr-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:bg-white"
            />
          </div>

          <div className="relative">
            <Calendar className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Date & Pickup Time"
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              className="w-full bg-slate-50/80 border border-slate-200 rounded-xl pl-8 pr-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:bg-white"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all active:scale-98 mt-3 bg-slate-900 text-white hover:bg-slate-800"
            style={{ borderRadius: theme.buttonRadius }}
          >
            <Send className="w-3.5 h-3.5 text-slate-300" />
            <span>Request Quote via WhatsApp</span>
          </button>
        </form>
      </div>
    </div>
  );
};
