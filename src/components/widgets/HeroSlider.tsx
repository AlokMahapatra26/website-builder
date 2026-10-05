import React, { useState, useEffect } from 'react';
import { HeroSliderConfig, ThemeConfig } from '../../types/config';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface HeroSliderProps {
  slider: HeroSliderConfig;
  theme: ThemeConfig;
  whatsappPhone: string;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ slider, theme, whatsappPhone }) => {
  const { slides, settings, title, subtitle } = slider;
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!settings.autoPlay || slides.length <= 1) return;
    const intervalTime = (settings.interval || 4) * 1000;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, intervalTime);
    return () => clearInterval(timer);
  }, [settings.autoPlay, settings.interval, slides.length]);

  if (!slides || slides.length === 0) return null;

  const currentSlide = slides[currentIndex] || slides[0];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const getActionHref = (slide: typeof currentSlide) => {
    if (slide.btnAction === 'whatsapp') {
      return `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(
        `Hi, I am interested in: ${slide.title}`
      )}`;
    }
    if (slide.btnAction === 'call') {
      return `tel:${whatsappPhone}`;
    }
    if (slide.btnAction === 'custom' && slide.customUrl) {
      return slide.customUrl;
    }
    return '#booking';
  };

  const isFullWidth = Boolean(settings.fullWidth);
  const showHeading = (settings.showHeading ?? true) && (Boolean(title?.trim()) || Boolean(subtitle?.trim()));

  const heightClass =
    settings.height === 'compact'
      ? 'h-44 sm:h-48'
      : settings.height === 'tall'
      ? 'h-64 sm:h-76'
      : 'h-52 sm:h-60';

  return (
    <div className={`w-full ${isFullWidth ? 'px-0 py-0 mb-4' : 'px-4 py-3'}`}>
      {showHeading && (
        <div className={`mb-2 ${isFullWidth ? 'px-4' : 'px-1'}`}>
          {title && <h3 className="text-sm font-bold text-slate-900 tracking-tight">{title}</h3>}
          {subtitle && <p className="text-[11px] text-slate-500 font-medium">{subtitle}</p>}
        </div>
      )}

      <div
        className={`relative w-full ${heightClass} overflow-hidden shadow-md group ${
          isFullWidth
            ? 'rounded-none border-y border-x-0 border-slate-200/80'
            : 'rounded-2xl border border-slate-200/90'
        }`}
        style={{ borderRadius: isFullWidth ? '0px' : theme.cardRadius }}
      >
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out transform scale-105"
          style={{ backgroundImage: `url(${currentSlide.imageUrl})` }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

        {/* Slide Content */}
        <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-end z-10">
          {currentSlide.badge && (
            <span
              className="inline-block self-start text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-1.5 shadow-sm"
              style={{
                backgroundColor: theme.primary,
                color: theme.primaryContrast || '#000',
              }}
            >
              {currentSlide.badge}
            </span>
          )}

          <h4 className="text-base sm:text-lg font-black text-white leading-tight mb-1 drop-shadow">
            {currentSlide.title}
          </h4>

          {currentSlide.subtitle && (
            <p className="text-xs text-slate-200/90 line-clamp-2 mb-3 max-w-sm">
              {currentSlide.subtitle}
            </p>
          )}

          <a
            href={getActionHref(currentSlide)}
            className="inline-flex items-center gap-1.5 self-start px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-lg transition-transform active:scale-95"
            style={{
              backgroundColor: theme.primary,
              color: theme.primaryContrast || '#000',
              borderRadius: theme.buttonRadius,
            }}
          >
            <span>{currentSlide.btnText || 'Explore'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Navigation Arrows */}
        {settings.arrows && slides.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 backdrop-blur-sm"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 backdrop-blur-sm"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Dots */}
        {settings.dots && slides.length > 1 && (
          <div className="absolute bottom-2 right-4 flex items-center gap-1.5 z-20">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/40'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
