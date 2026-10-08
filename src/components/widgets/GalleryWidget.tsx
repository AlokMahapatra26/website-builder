import React, { useState, useRef, useEffect } from 'react';
import { GalleryItem, GalleryConfig, ThemeConfig } from '../../types/config';
import { getComputedTheme } from '../../lib/themeUtils';
import { useBuilderStore } from '../../store/useBuilderStore';
import {
  Image as ImageIcon,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Camera,
} from 'lucide-react';

interface GalleryWidgetProps {
  gallery?: GalleryConfig;
  theme: ThemeConfig;
}

export const GalleryWidget: React.FC<GalleryWidgetProps> = ({ gallery, theme }) => {
  const { deviceMode } = useBuilderStore();
  const t = getComputedTheme(theme);
  const sectionRef = useRef<HTMLElement>(null);
  const [containerWidth, setContainerWidth] = useState<number | null>(null);

  const [activeCategory, setActiveCategory] = useState<'all' | 'fleet' | 'destinations' | 'tours'>('all');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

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

  if (!gallery || !gallery.items || gallery.items.length === 0) return null;

  const fontSize = gallery.fontSize || 'medium';
  const columns = gallery.columns || 3;

  // Typography scaling
  const titleSizeClass =
    fontSize === 'small'
      ? (isPhone ? 'text-base font-bold' : 'text-lg md:text-xl font-bold')
      : fontSize === 'large'
      ? (isPhone ? 'text-xl font-extrabold' : 'text-2xl md:text-3xl font-extrabold')
      : (isPhone ? 'text-lg font-extrabold' : 'text-xl md:text-2xl font-extrabold');

  const subtitleSizeClass =
    fontSize === 'small'
      ? 'text-[11px]'
      : fontSize === 'large'
      ? 'text-xs md:text-sm'
      : 'text-[11px] md:text-xs';

  const catBtnSizeClass =
    fontSize === 'small'
      ? 'text-[10px] px-2.5 py-1'
      : fontSize === 'large'
      ? 'text-xs px-3.5 py-1.5'
      : 'text-[11px] px-3 py-1';

  const captionSizeClass =
    fontSize === 'small'
      ? 'text-[10px]'
      : fontSize === 'large'
      ? 'text-xs md:text-sm font-semibold'
      : 'text-[11px] md:text-xs font-semibold';

  const categories: { id: 'all' | 'fleet' | 'destinations' | 'tours'; label: string }[] = [
    { id: 'all', label: 'All Photos' },
    { id: 'fleet', label: 'Our Fleet' },
    { id: 'destinations', label: 'Destinations' },
    { id: 'tours', label: 'Tours' },
  ];

  const filteredItems = gallery.items.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  // Exact chassis-dependent grid columns
  const gridColsClass = isPhone
    ? 'grid-cols-2'
    : isTablet
    ? 'grid-cols-3'
    : columns === 2
    ? 'grid-cols-2'
    : columns === 4
    ? 'grid-cols-4'
    : 'grid-cols-3';

  // Lightbox handlers
  const openLightbox = (idx: number) => {
    setActiveLightboxIndex(idx);
  };

  const closeLightbox = () => {
    setActiveLightboxIndex(null);
  };

  const nextLightbox = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex + 1) % filteredItems.length);
    }
  };

  const prevLightbox = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex(
        (activeLightboxIndex - 1 + filteredItems.length) % filteredItems.length
      );
    }
  };

  const currentLightboxItem =
    activeLightboxIndex !== null ? filteredItems[activeLightboxIndex] : null;

  return (
    <section
      ref={sectionRef}
      id="gallery"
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

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-3.5 sm:mb-5">
          {/* Top Badges Row */}
          <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
            {gallery.badge && (
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wide border shadow-2xs whitespace-nowrap"
                style={{
                  backgroundColor: `${t.primary}12`,
                  borderColor: `${t.primary}30`,
                  color: t.primary,
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0 inline-block" />
                <span>{gallery.badge}</span>
              </span>
            )}

            <span
              className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-md border whitespace-nowrap"
              style={{
                borderColor: t.border,
                backgroundColor: t.isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                color: t.muted,
              }}
            >
              <Camera className="w-3 h-3 opacity-60 shrink-0" />
              <span>{gallery.items.length} Photos</span>
            </span>
          </div>

          {/* Title */}
          <h2
            className={`${titleSizeClass} tracking-tight leading-tight`}
            style={{ color: t.text }}
          >
            {gallery.title || 'Fleet & Destinations'}
          </h2>

          {/* Subtitle */}
          {gallery.subtitle && (
            <p
              className={`${subtitleSizeClass} mt-1 leading-relaxed max-w-2xl`}
              style={{ color: t.muted }}
            >
              {gallery.subtitle}
            </p>
          )}

          {/* Category Filter Pills - Own Dedicated Row */}
          <div className="flex items-center gap-1.5 overflow-x-auto pt-2.5 pb-1 scrollbar-none">
            {categories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              const catCount =
                cat.id === 'all'
                  ? gallery.items.length
                  : gallery.items.filter((i) => i.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`${catBtnSizeClass} font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 active:scale-95 border shrink-0`}
                  style={{
                    backgroundColor: isSelected
                      ? (t.isDark ? '#ffffff' : '#080808')
                      : (t.isDark ? 'rgba(255,255,255,0.04)' : '#f8f8f8'),
                    color: isSelected
                      ? (t.isDark ? '#080808' : '#ffffff')
                      : t.muted,
                    borderColor: isSelected
                      ? (t.isDark ? '#ffffff' : '#080808')
                      : t.border,
                  }}
                >
                  <span>{cat.label}</span>
                  <span
                    className="text-[9px] font-mono px-1 py-0.2 rounded"
                    style={{
                      backgroundColor: isSelected
                        ? (t.isDark ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.25)')
                        : (t.isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'),
                    }}
                  >
                    {catCount}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Photos Grid */}
        {filteredItems.length === 0 ? (
          <div
            className="py-12 text-center rounded-xl border border-dashed flex flex-col items-center justify-center gap-2"
            style={{ borderColor: t.border }}
          >
            <ImageIcon className="w-8 h-8 opacity-30" style={{ color: t.muted }} />
            <p className="text-xs font-medium" style={{ color: t.muted }}>
              No photos available in this category.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className="text-xs font-semibold underline cursor-pointer"
              style={{ color: t.primary }}
            >
              View All Photos
            </button>
          </div>
        ) : (
          <div className={`grid ${gridColsClass} gap-2 sm:gap-3`}>
            {filteredItems.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => openLightbox(idx)}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden border shadow-2xs cursor-pointer select-none transition-all duration-300 hover:shadow-md hover:border-neutral-400 dark:hover:border-neutral-600"
                style={{
                  backgroundColor: t.isDark ? '#1a1a1a' : '#f0f0f0',
                  borderColor: t.border,
                  borderRadius: t.cardRadius || '0.75rem',
                }}
              >
                {/* Photo image with smooth zoom */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                  loading="lazy"
                />

                {/* Subtle dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10 opacity-75 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Category tag badge (Top-left) */}
                <div className="absolute top-2 left-2 flex items-center gap-1.5 pointer-events-none">
                  <span className="px-1.5 py-0.5 rounded text-[8px] sm:text-[9px] font-bold uppercase tracking-wider backdrop-blur-md bg-black/55 text-white/90 border border-white/10 shadow-2xs">
                    {item.category}
                  </span>
                </div>

                {/* Zoom icon badge (Top-right) */}
                <div className="absolute top-2 right-2 w-6 h-6 rounded-md backdrop-blur-md bg-black/40 text-white/90 border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Maximize2 className="w-3 h-3" />
                </div>

                {/* Bottom Caption */}
                <div className="absolute bottom-0 inset-x-0 p-2 sm:p-2.5 flex items-end justify-between gap-1 pointer-events-none">
                  <div className="min-w-0 flex-1">
                    <h4
                      className={`${captionSizeClass} text-white drop-shadow-sm truncate leading-snug`}
                    >
                      {item.title}
                    </h4>
                    {item.description && (
                      <p className="text-[10px] text-white/70 truncate drop-shadow-xs mt-0.5">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeLightboxIndex !== null && currentLightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fadeIn select-none"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Toolbar */}
            <div className="w-full flex items-center justify-between pb-3 text-white">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/20 shrink-0">
                  {currentLightboxItem.category}
                </span>
                <span className="text-xs sm:text-sm font-semibold truncate">
                  {currentLightboxItem.title}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-mono text-white/60">
                  {activeLightboxIndex + 1} / {filteredItems.length}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-all cursor-pointer"
                  title="Close preview (Esc)"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Main Lightbox Image View */}
            <div className="relative w-full max-h-[75vh] flex items-center justify-center overflow-hidden rounded-2xl bg-black/50 border border-white/10 shadow-2xl">
              <img
                src={currentLightboxItem.imageUrl}
                alt={currentLightboxItem.title}
                className="max-h-[75vh] w-auto max-w-full object-contain rounded-xl"
              />

              {/* Prev Button */}
              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={prevLightbox}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-all backdrop-blur-sm border border-white/15 cursor-pointer shadow-lg active:scale-90"
                  title="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              {/* Next Button */}
              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={nextLightbox}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-all backdrop-blur-sm border border-white/15 cursor-pointer shadow-lg active:scale-90"
                  title="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Bottom Caption Bar */}
            <div className="w-full pt-3 flex items-center justify-between text-white/70 text-xs">
              <p className="truncate">
                {currentLightboxItem.description || currentLightboxItem.title}
              </p>
              <div className="flex items-center gap-1.5 shrink-0 ml-2">
                <span className="text-[11px] opacity-60">Click outside to close</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
