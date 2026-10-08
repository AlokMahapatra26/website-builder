import React, { useState, useRef, useEffect } from 'react';
import { PwaInstallConfig, ThemeConfig } from '../../types/config';
import { Smartphone, Download, Zap, X, Share, PlusSquare, MoreVertical, Sparkles } from 'lucide-react';
import { getComputedTheme } from '../../lib/themeUtils';
import { useBuilderStore } from '../../store/useBuilderStore';

interface PwaInstallWidgetProps {
  brandName: string;
  config?: PwaInstallConfig;
  theme: ThemeConfig;
}

export const PwaInstallWidget: React.FC<PwaInstallWidgetProps> = ({ brandName, config, theme }) => {
  const { deviceMode } = useBuilderStore();
  const t = getComputedTheme(theme);
  const sectionRef = useRef<HTMLElement>(null);
  const [containerWidth, setContainerWidth] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);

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

  const fontSize = config?.fontSize || 'medium';

  const titleSizeClass =
    fontSize === 'small'
      ? 'text-xs font-bold'
      : fontSize === 'large'
      ? 'text-sm sm:text-base font-extrabold'
      : 'text-xs sm:text-sm font-bold';

  const subtitleSizeClass =
    fontSize === 'small'
      ? 'text-[10px]'
      : fontSize === 'large'
      ? 'text-xs'
      : 'text-[10px] sm:text-[11px]';

  const btnSizeClass =
    fontSize === 'small'
      ? 'px-2.5 py-1 text-[10px]'
      : fontSize === 'large'
      ? 'px-4 py-2 text-xs sm:text-sm'
      : 'px-3 py-1.5 text-xs';

  return (
    <section
      ref={sectionRef}
      id="app-install"
      className={`w-full relative transition-all ${
        isPhone ? 'px-3 py-2' : isTablet ? 'px-5 py-3' : 'px-6 py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <div
          className="w-full p-3 sm:p-4 border shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 relative overflow-hidden transition-all duration-200 select-none"
          style={{
            backgroundColor: t.cardBg,
            borderColor: t.border,
            borderRadius: t.cardRadius || '0.75rem',
          }}
        >
          {/* Subtle Ambient Glow */}
          <div
            className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full blur-2xl opacity-10 pointer-events-none"
            style={{ backgroundColor: t.primary }}
          />

          {/* Left Content */}
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border shadow-2xs relative"
              style={{
                backgroundColor: `${t.primary}12`,
                borderColor: `${t.primary}25`,
                color: t.primary,
              }}
            >
              <Smartphone className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white dark:border-neutral-900 animate-pulse" />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className={`${titleSizeClass} truncate leading-tight`} style={{ color: t.text }}>
                  {config?.title || `Add ${brandName || 'App'} to Home Screen`}
                </span>
                <span
                  className="inline-flex items-center gap-0.5 text-[9px] font-semibold px-1.5 py-0.5 rounded-full border shadow-2xs whitespace-nowrap"
                  style={{
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    borderColor: 'rgba(16, 185, 129, 0.25)',
                    color: '#10b981',
                  }}
                >
                  <Zap className="w-2.5 h-2.5" />
                  {config?.badge || 'Instant'}
                </span>
              </div>
              <span className={`${subtitleSizeClass} block truncate mt-0.5`} style={{ color: t.muted }}>
                {config?.subtitle || 'Instant 1-tap booking without app store download'}
              </span>
            </div>
          </div>

          {/* Right Action */}
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className={`${btnSizeClass} rounded-lg font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition-all shadow-xs cursor-pointer shrink-0 w-full sm:w-auto hover:brightness-110`}
            style={{
              backgroundColor: t.primary,
              color: t.primaryContrast || '#ffffff',
              borderRadius: t.buttonRadius,
            }}
          >
            <Download className="w-3.5 h-3.5" />
            <span>{config?.buttonText || 'Install App'}</span>
          </button>
        </div>
      </div>

      {/* Interactive Step-by-Step Installation Modal Guide */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-fadeIn select-none"
          onClick={() => setShowModal(false)}
        >
          <div
            className="relative max-w-md w-full border rounded-2xl p-5 sm:p-6 shadow-2xl"
            style={{
              backgroundColor: t.cardBg,
              borderColor: t.border,
              color: t.text,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: t.border }}>
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4" style={{ color: t.primary }} />
                <h3 className="text-sm font-bold">Install {brandName} Web App</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1 rounded-md opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Platform Guides */}
            <div className="mt-4 space-y-3.5">
              {/* iOS Guide */}
              <div
                className="p-3 rounded-xl border text-left"
                style={{
                  backgroundColor: t.isDark ? 'rgba(255,255,255,0.03)' : '#f8f8f8',
                  borderColor: t.border,
                }}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold mb-1.5" style={{ color: t.primary }}>
                  <span>📱 Apple iPhone (Safari)</span>
                </div>
                <ol className="text-xs space-y-1 list-decimal list-inside" style={{ color: t.muted }}>
                  <li>Tap the <strong className="text-neutral-900 dark:text-white">Share button</strong> (box with arrow) at bottom</li>
                  <li>Scroll down and tap <strong className="text-neutral-900 dark:text-white">&quot;Add to Home Screen&quot;</strong></li>
                  <li>Tap <strong className="text-neutral-900 dark:text-white">&quot;Add&quot;</strong> at top right</li>
                </ol>
              </div>

              {/* Android Guide */}
              <div
                className="p-3 rounded-xl border text-left"
                style={{
                  backgroundColor: t.isDark ? 'rgba(255,255,255,0.03)' : '#f8f8f8',
                  borderColor: t.border,
                }}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold mb-1.5" style={{ color: t.primary }}>
                  <span>🤖 Android (Chrome)</span>
                </div>
                <ol className="text-xs space-y-1 list-decimal list-inside" style={{ color: t.muted }}>
                  <li>Tap the <strong className="text-neutral-900 dark:text-white">three dots menu (⋮)</strong> at top right</li>
                  <li>Tap <strong className="text-neutral-900 dark:text-white">&quot;Install app&quot;</strong> or &quot;Add to Home screen&quot;</li>
                  <li>Confirm by tapping <strong className="text-neutral-900 dark:text-white">&quot;Install&quot;</strong></li>
                </ol>
              </div>
            </div>

            {/* Done CTA */}
            <div className="mt-5">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="w-full py-2 rounded-lg font-semibold text-xs transition-all cursor-pointer hover:opacity-90 active:scale-98"
                style={{
                  backgroundColor: t.primary,
                  color: t.primaryContrast || '#ffffff',
                  borderRadius: t.buttonRadius,
                }}
              >
                Got It, Thanks!
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
