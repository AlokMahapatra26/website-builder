import React from 'react';
import { DeviceMode } from '../../types/config';
import { Globe } from 'lucide-react';
import { useBuilderStore } from '../../store/useBuilderStore';

interface DeviceFrameProps {
  mode: DeviceMode;
  zoom: number;
  children: React.ReactNode;
}

export const DeviceFrame: React.FC<DeviceFrameProps> = ({ mode, zoom, children }) => {
  const scale = zoom / 100;
  const { brand, socialLinks } = useBuilderStore((s) => s.config);

  const websiteLink = socialLinks?.find((l) => l.type === 'website')?.url;
  const rawBrand = (brand?.shortName || brand?.name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const domain = websiteLink && websiteLink !== 'https://'
    ? websiteLink.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : rawBrand
    ? `${rawBrand}.com`
    : 'localhost:5173';

  // Dynamic width based on active viewport mode
  const getWidth = () => {
    switch (mode) {
      case 'desktop':
        return '1024px';
      case 'tablet':
        return '720px';
      case 'phone':
      default:
        return '390px';
    }
  };

  return (
    <div
      className="transition-transform duration-300 ease-out mx-auto my-auto flex justify-center items-start"
      style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}
    >
      <div
        className="bg-[#f8fafc] rounded-2xl border border-slate-200/90 shadow-[0_20px_50px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col h-[760px] max-w-[94vw] transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] select-none will-change-[width]"
        style={{ width: getWidth() }}
      >
        {/* Browser Window Header with Traffic Lights & Centered URL Bar */}
        <div className="h-10 bg-slate-100/90 px-3.5 sm:px-4 flex items-center justify-between border-b border-slate-200 select-none shrink-0 transition-colors">
          {/* Traffic Light Dots */}
          <div className="flex items-center gap-1.5 shrink-0 w-12 sm:w-14">
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ff5f56] border border-[#e0443e]/40 transition-transform hover:scale-110" />
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ffbd2e] border border-[#dea123]/40 transition-transform hover:scale-110" />
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#27c93f] border border-[#1aab29]/40 transition-transform hover:scale-110" />
          </div>

          {/* Centered Pill Address Bar */}
          <div className="flex-1 max-w-[240px] sm:max-w-md mx-2 sm:mx-auto bg-white rounded-lg px-2.5 sm:px-3 py-1 flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-slate-600 border border-slate-200 shadow-2xs min-w-0 transition-all">
            <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="font-sans font-medium truncate select-all">
              {domain.startsWith('localhost') ? domain : `https://${domain}`}
            </span>
          </div>

          {/* Right Spacer to keep address bar centered */}
          <div className="w-12 sm:w-14 shrink-0" />
        </div>

        {/* Browser Content Area */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden bg-[#f8fafc] relative scrollbar-thin">
          {children}
        </div>
      </div>
    </div>
  );
};
