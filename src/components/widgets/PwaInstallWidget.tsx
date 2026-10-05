import React from 'react';
import { ThemeConfig } from '../../types/config';
import { Smartphone, Download, Zap } from 'lucide-react';

interface PwaInstallWidgetProps {
  brandName: string;
  theme: ThemeConfig;
}

export const PwaInstallWidget: React.FC<PwaInstallWidgetProps> = ({ brandName, theme }) => {
  const handleInstallClick = () => {
    alert(`To install ${brandName} app: Tap Share / Options in your browser, then tap "Add to Home Screen"!`);
  };

  return (
    <div className="w-full px-4 py-2">
      <div
        className="w-full p-3.5 bg-slate-50 border border-slate-200/90 flex items-center justify-between shadow-2xs"
        style={{ borderRadius: theme.cardRadius }}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-white border border-slate-200 text-slate-800 shadow-2xs">
            <Smartphone className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-slate-900">Add to Home Screen</span>
              <span className="flex items-center gap-0.5 text-[9px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-200/60">
                <Zap className="w-2.5 h-2.5" />
                Fast
              </span>
            </div>
            <span className="text-[10px] text-slate-500 block">Instant access without app store download</span>
          </div>
        </div>

        <button
          onClick={handleInstallClick}
          className="px-3 py-1.5 rounded-lg text-[11px] font-semibold flex items-center gap-1 active:scale-95 transition-all shadow-xs bg-slate-900 text-white hover:bg-slate-800"
          style={{ borderRadius: theme.buttonRadius }}
        >
          <Download className="w-3 h-3 text-slate-300" />
          <span>Install</span>
        </button>
      </div>
    </div>
  );
};
