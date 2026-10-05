import React from 'react';
import { DeviceMode } from '../../types/config';
import { Wifi, Battery, Signal, Globe } from 'lucide-react';

interface DeviceFrameProps {
  mode: DeviceMode;
  zoom: number;
  children: React.ReactNode;
}

export const DeviceFrame: React.FC<DeviceFrameProps> = ({ mode, zoom, children }) => {
  const scale = zoom / 100;

  if (mode === 'desktop') {
    return (
      <div
        className="w-full max-w-5xl transition-all duration-300 ease-out mx-auto my-auto"
        style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}
      >
        <div className="bg-[#f8fafc] rounded-2xl border border-slate-200/90 shadow-[0_20px_50px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col h-[750px]">
          {/* Laptop Browser Header */}
          <div className="h-10 bg-slate-100/90 px-4 flex items-center gap-3 border-b border-slate-200 select-none shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-400/90" />
              <div className="w-3 h-3 rounded-full bg-amber-400/90" />
              <div className="w-3 h-3 rounded-full bg-emerald-400/90" />
            </div>

            {/* URL Bar */}
            <div className="flex-1 max-w-md mx-auto bg-white rounded-lg px-3 py-1 flex items-center gap-2 text-xs text-slate-600 border border-slate-200 shadow-2xs">
              <Globe className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-sans font-medium truncate">https://yourbrand.fleetportal.app</span>
            </div>

            <div className="w-14" />
          </div>

          {/* Desktop Content */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden bg-[#f8fafc] relative scrollbar-thin">
            {children}
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'tablet') {
    return (
      <div
        className="transition-all duration-300 ease-out mx-auto my-auto"
        style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}
      >
        <div className="w-[620px] h-[780px] bg-slate-900 rounded-[36px] p-3 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.15)] border-[4px] border-slate-800 flex flex-col relative overflow-hidden">
          {/* Tablet Camera */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-slate-950 border border-slate-700 z-50" />

          {/* Tablet Screen */}
          <div className="flex-1 bg-[#f8fafc] rounded-[24px] overflow-y-auto overflow-x-hidden relative flex flex-col scrollbar-thin">
            {children}
          </div>
        </div>
      </div>
    );
  }

  // Mobile (iPhone 16 Pro Frame in sleek Graphite Titanium)
  return (
    <div
      className="transition-all duration-300 ease-out mx-auto my-auto"
      style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}
    >
      <div className="w-[390px] h-[780px] bg-[#1e232d] rounded-[52px] p-3 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.25)] border-[4px] border-[#3b4252] flex flex-col relative select-none ring-1 ring-black/10">
        {/* Dynamic Island */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2 w-[112px] h-[28px] bg-black rounded-full z-50 flex items-center justify-between px-3 shadow-md">
          <div className="w-2.5 h-2.5 rounded-full bg-[#111827] ring-1 ring-slate-800" />
          <div className="w-2 h-2 rounded-full bg-emerald-500/80 flex items-center justify-center">
            <div className="w-1 h-1 rounded-full bg-emerald-300" />
          </div>
        </div>

        {/* Status Bar (Dark text on light background) */}
        <div className="h-10 px-7 pt-2 flex items-center justify-between text-[11px] font-semibold text-slate-800 z-40 select-none">
          <span>9:41</span>
          <div className="flex items-center gap-1.5 opacity-90 text-slate-800">
            <Signal className="w-3 h-3" />
            <Wifi className="w-3 h-3" />
            <Battery className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Screen Viewport */}
        <div className="flex-1 bg-[#f8fafc] rounded-[40px] overflow-y-auto overflow-x-hidden relative flex flex-col scrollbar-none pb-4">
          {children}
        </div>

        {/* Home Indicator Bar */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-900/30 rounded-full z-50 pointer-events-none" />
      </div>
    </div>
  );
};
