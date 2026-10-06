import React from 'react';
import { useBuilderStore } from '../../store/useBuilderStore';
import {
  Smartphone,
  Tablet,
  Laptop,
  RotateCcw,
  Download,
  Cloud,
  ZoomIn,
  ZoomOut,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { DeviceMode } from '../../types/config';

interface TopNavbarProps {
  onExport: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({ onExport }) => {
  const { deviceMode, setDeviceMode, zoom, setZoom, resetToDefault, clearAllWidgets } = useBuilderStore();

  const devices: { mode: DeviceMode; label: string; icon: React.ReactNode }[] = [
    { mode: 'phone', label: 'Phone', icon: <Smartphone className="w-3.5 h-3.5" /> },
    { mode: 'tablet', label: 'Tablet', icon: <Tablet className="w-3.5 h-3.5" /> },
    { mode: 'desktop', label: 'Desktop', icon: <Laptop className="w-3.5 h-3.5" /> },
  ];

  const activeIndex = Math.max(0, devices.findIndex((d) => d.mode === deviceMode));

  return (
    <header className="h-14 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 flex items-center justify-between z-30 select-none shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
      {/* Brand / Logo */}
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-slate-900 flex items-center justify-center shadow-sm text-white">
          <Sparkles className="w-4 h-4 text-amber-400" />
        </div>
        <div>
          <h1 className="text-sm font-bold tracking-tight text-slate-900 flex items-center gap-1.5">
            Fleet Studio <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">Pro</span>
          </h1>
          <p className="text-[10px] text-slate-500 font-medium">Cloudflare Portal Builder</p>
        </div>
      </div>

      {/* Middle: Device Viewport Switcher - Compact, Solid & Squarish */}
      <div className="relative flex items-center bg-slate-100/95 p-[2px] rounded-[5px] border border-slate-200/90 shadow-2xs select-none w-52 sm:w-56">
        {/* Fluid sliding active indicator - compact */}
        <div
          className="absolute top-[2px] bottom-[2px] rounded-[3px] bg-white shadow-2xs border border-slate-200/95 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none"
          style={{
            width: 'calc((100% - 4px) / 3)',
            left: '2px',
            transform: `translateX(${activeIndex * 100}%)`,
          }}
        />

        {devices.map((d) => {
          const isActive = deviceMode === d.mode;
          return (
            <button
              key={d.mode}
              type="button"
              onClick={() => setDeviceMode(d.mode)}
              className={`relative z-10 flex-1 flex items-center justify-center gap-1.5 py-1 rounded-[3px] text-[11px] font-semibold transition-colors duration-200 outline-none focus:outline-none focus-visible:outline-none focus:ring-0 ${
                isActive
                  ? 'text-slate-900 font-bold'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {d.icon}
              <span className="hidden sm:inline">{d.label}</span>
            </button>
          );
        })}
      </div>

      {/* Right Actions: Zoom, Reset, Export, Deploy */}
      <div className="flex items-center gap-2">
        {/* Zoom */}
        <div className="hidden lg:flex items-center gap-1 bg-white border border-slate-200 rounded-lg px-2 py-1 text-slate-600 text-xs shadow-xs">
          <button
            onClick={() => setZoom(Math.max(50, zoom - 10))}
            className="hover:text-slate-900 p-0.5"
            title="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="w-9 text-center font-mono font-medium text-[11px]">{zoom}%</span>
          <button
            onClick={() => setZoom(Math.min(150, zoom + 10))}
            className="hover:text-slate-900 p-0.5"
            title="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Clear Canvas */}
        <button
          onClick={() => {
            if (confirm('Clear all sections? This will give you a blank canvas to design from scratch.')) {
              clearAllWidgets();
            }
          }}
          className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
          title="Clear Canvas (Start from Scratch)"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>

        {/* Reset Default */}
        <button
          onClick={() => {
            if (confirm('Reset canvas to default configuration?')) {
              resetToDefault();
            }
          }}
          className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          title="Reset to Default Preset"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>

        {/* Export HTML */}
        <button
          onClick={onExport}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 border border-slate-200 transition-all shadow-xs active:scale-95"
        >
          <Download className="w-3.5 h-3.5 text-slate-500" />
          <span className="hidden sm:inline">Export</span>
        </button>

        {/* Cloudflare Deploy badge / button */}
        <button
          onClick={() => alert('Cloudflare Pages Deploy: Run "npm run build" -> "wrangler pages deploy dist/" to push live!')}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-all shadow-sm active:scale-95"
        >
          <Cloud className="w-3.5 h-3.5 text-slate-300" />
          <span>Deploy</span>
        </button>
      </div>
    </header>
  );
};
