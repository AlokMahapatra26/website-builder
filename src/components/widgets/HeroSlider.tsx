import React, { useState, useEffect, useRef } from 'react';
import { HeroSliderConfig, ThemeConfig } from '../../types/config';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Phone,
  MessageCircle,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { getComputedTheme } from '../../lib/themeUtils';
import { useBuilderStore } from '../../store/useBuilderStore';

interface HeroSliderProps {
  slider: HeroSliderConfig;
  theme: ThemeConfig;
  whatsappPhone: string;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({
  slider,
  theme,
  whatsappPhone,
}) => {
  const { slides, settings, title, subtitle } = slider;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const t = getComputedTheme(theme);
  const deviceMode = useBuilderStore((s) => s.deviceMode);
  const sectionRef = useRef<HTMLElement>(null);
  const [containerWidth, setContainerWidth] = useState<number | null>(null);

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

  // Autoplay timer with pause on hover
  useEffect(() => {
    if (!settings.autoPlay || slides.length <= 1 || isPaused) return;
    const intervalTime = (settings.interval || 4) * 1000;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, intervalTime);
    return () => clearInterval(timer);
  }, [settings.autoPlay, settings.interval, slides.length, isPaused]);

  if (!slides || slides.length === 0) return null;

  const currentSlide = slides[currentIndex] || slides[0];

  const handlePrev = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (diff > 45) {
      handleNext();
    } else if (diff < -45) {
      handlePrev();
    }
    setTouchStartX(null);
  };

  const getActionHref = (slide: typeof currentSlide) => {
    if (slide.btnAction === 'whatsapp') {
      const cleanPhone = whatsappPhone?.replace(/[^0-9]/g, '') || '';
      return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
        `Hi, I am interested in: ${slide.title}`
      )}`;
    }
    if (slide.btnAction === 'call') {
      const cleanPhone = whatsappPhone?.replace(/\s+/g, '') || '';
      return `tel:${cleanPhone}`;
    }
    if (slide.btnAction === 'custom' && slide.customUrl) {
      return slide.customUrl;
    }
    return '#booking';
  };

  const getActionIcon = (action: string) => {
    if (action === 'whatsapp') return <MessageCircle className="w-3.5 h-3.5 shrink-0" />;
    if (action === 'call') return <Phone className="w-3.5 h-3.5 shrink-0" />;
    if (action === 'custom') return <ExternalLink className="w-3.5 h-3.5 shrink-0" />;
    return <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover/btn:translate-x-1" />;
  };

  const isFullWidth = Boolean(settings.fullWidth);
  const showHeading =
    (settings.showHeading ?? true) &&
    (Boolean(title?.trim()) || Boolean(subtitle?.trim()));

  const heightClass =
    settings.height === 'compact'
      ? 'h-48 sm:h-56 md:h-64 lg:h-72'
      : settings.height === 'tall'
      ? 'h-80 sm:h-96 md:h-[460px] lg:h-[520px]'
      : 'h-64 sm:h-76 md:h-96 lg:h-[420px]';

  const getRadius = () => {
    if (isFullWidth) return '0px';
    if (settings.borderRadius === 'sharp') return '0.375rem';
    if (settings.borderRadius === 'full') return '2rem';
    return t.cardRadius || '1.25rem';
  };

  const overlayStyle = settings.overlayStyle || 'gradient';

  const fontSize = settings.fontSize || 'medium';

  const titleSizeClass =
    fontSize === 'small'
      ? 'text-base sm:text-lg md:text-xl lg:text-2xl font-bold'
      : fontSize === 'large'
      ? 'text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold'
      : 'text-lg sm:text-xl md:text-2xl lg:text-3xl font-extrabold'; // medium

  const subtitleSizeClass =
    fontSize === 'small'
      ? 'text-[11px] sm:text-xs md:text-sm text-white/85 line-clamp-2'
      : fontSize === 'large'
      ? 'text-xs sm:text-sm md:text-base text-white/90 line-clamp-2 sm:line-clamp-3'
      : 'text-xs sm:text-sm md:text-sm text-white/90 line-clamp-2 sm:line-clamp-3'; // medium

  const badgeSizeClass =
    fontSize === 'small'
      ? 'text-[9px] px-2 py-0.5 mb-1.5'
      : 'text-[10px] sm:text-[11px] px-2.5 sm:px-3 py-1 mb-2.5';

  const btnSizeClass =
    fontSize === 'small'
      ? 'px-3.5 py-1.5 text-xs'
      : 'px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm';

  return (
    <section
      ref={sectionRef}
      className={`w-full ${
        isFullWidth
          ? 'px-0 py-0 mb-4 sm:mb-6'
          : isPhone
          ? 'px-3 py-3'
          : isTablet
          ? 'px-5 py-4'
          : 'px-6 py-6 sm:py-8'
      }`}
      id="hero-slider"
    >
      <style>{`
        @keyframes sliderBar {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        .animate-slider-progress {
          animation: sliderBar ${(settings.interval || 4)}s linear;
        }
      `}</style>

      <div className={isFullWidth ? 'w-full' : 'max-w-5xl mx-auto'}>
        {/* Section Header */}
        {showHeading && (
          <div className="text-center mx-auto max-w-xl mb-4 sm:mb-6 px-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase mb-1.5 border shadow-2xs">
              <span
                className="w-1.5 h-1.5 rounded-full inline-block animate-pulse"
                style={{ backgroundColor: t.primary }}
              />
              <span style={{ color: t.primary }}>Featured Showcase</span>
            </div>
            {title && (
              <h2
                className={`${
                  isPhone ? 'text-base sm:text-lg' : 'text-lg sm:text-xl md:text-2xl'
                } font-extrabold tracking-tight leading-tight`}
                style={{ color: t.text }}
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p
                className="text-xs sm:text-sm mt-1 leading-relaxed"
                style={{ color: t.muted }}
              >
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* Carousel Viewport Container */}
        <div
          className={`relative w-full ${heightClass} overflow-hidden shadow-lg group select-none ${
            isFullWidth
              ? 'rounded-none border-y border-x-0'
              : 'border'
          }`}
          style={{
            borderRadius: getRadius(),
            borderColor: t.border,
            backgroundColor: '#0a0a0c',
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Background Slides with Crossfade and Ken Burns Zoom */}
          {slides.map((slide, idx) => {
            const isActive = idx === currentIndex;
            return (
              <div
                key={idx}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'
                }`}
              >
                <div
                  className={`absolute inset-0 bg-cover bg-center transition-transform duration-[7000ms] ease-out ${
                    isActive ? 'scale-105' : 'scale-100'
                  }`}
                  style={{ backgroundImage: `url(${slide.imageUrl})` }}
                />

                {/* Multi-layer Overlays for Legibility & Cinema Look */}
                {overlayStyle === 'gradient' && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/10" />
                    <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-black/85 via-black/35 to-transparent" />
                  </>
                )}
                {overlayStyle === 'dim' && (
                  <div className="absolute inset-0 bg-black/60" />
                )}
                {overlayStyle === 'none' && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                )}
              </div>
            );
          })}

          {/* Floating Slide Counter Pill */}
          {settings.showCounter !== false && slides.length > 1 && (
            <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20">
              <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-[10px] sm:text-xs font-mono font-bold text-white/95 border border-white/20 shadow-md">
                {String(currentIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </span>
            </div>
          )}

          {/* Slide Text Content & Call-to-Action */}
          <div
            key={currentIndex}
            className="absolute inset-0 p-4 sm:p-6 md:p-9 flex flex-col justify-end z-20 pointer-events-none"
          >
            <div className="max-w-xl pointer-events-auto animate-fadeIn pr-14 sm:pr-0">
              {currentSlide.badge && (
                <div
                  className={`inline-flex items-center gap-1.5 rounded-full font-bold uppercase tracking-wider shadow-md border backdrop-blur-md ${badgeSizeClass}`}
                  style={{
                    backgroundColor: `${t.primary}f0`,
                    color: t.primaryContrast || '#ffffff',
                    borderColor: `${t.primary}60`,
                  }}
                >
                  <Sparkles className="w-3 h-3" />
                  <span>{currentSlide.badge}</span>
                </div>
              )}

              <h3 className={`${titleSizeClass} text-white leading-tight tracking-tight mb-1.5 sm:mb-2 drop-shadow-md`}>
                {currentSlide.title}
              </h3>

              {currentSlide.subtitle && (
                <p className={`${subtitleSizeClass} mb-3 sm:mb-4 md:mb-5 leading-relaxed drop-shadow-sm max-w-lg`}>
                  {currentSlide.subtitle}
                </p>
              )}

              <a
                href={getActionHref(currentSlide)}
                className={`group/btn inline-flex items-center gap-2 rounded-full font-bold shadow-xl transition-all duration-200 hover:brightness-110 hover:shadow-2xl hover:-translate-y-0.5 active:scale-95 cursor-pointer ${btnSizeClass}`}
                style={{
                  backgroundColor: t.primary,
                  color: t.primaryContrast || '#ffffff',
                  borderRadius: t.buttonRadius || '9999px',
                }}
              >
                <span>{currentSlide.btnText || 'Explore Now'}</span>
                {getActionIcon(currentSlide.btnAction)}
              </a>
            </div>
          </div>

          {/* Navigation Arrows */}
          {settings.arrows && slides.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                type="button"
                className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/40 hover:bg-black/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 z-20 backdrop-blur-md border border-white/20 shadow-xl hover:scale-105 active:scale-95 cursor-pointer"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                onClick={handleNext}
                type="button"
                className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/40 hover:bg-black/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 z-20 backdrop-blur-md border border-white/20 shadow-xl hover:scale-105 active:scale-95 cursor-pointer"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </>
          )}

          {/* Bottom Pagination Dots */}
          {settings.dots && slides.length > 1 && (
            <div className="absolute bottom-3 sm:bottom-4 right-4 sm:right-6 flex items-center gap-1.5 z-20 bg-black/35 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-white/15 shadow-md">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentIndex
                      ? 'w-5 sm:w-6 bg-white shadow-sm'
                      : 'w-1.5 bg-white/40 hover:bg-white/70'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          )}

          {/* Autoplay Progress Line Indicator */}
          {settings.autoPlay && slides.length > 1 && !isPaused && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/20 z-20 overflow-hidden">
              <div
                key={currentIndex}
                className="h-full bg-white/80 animate-slider-progress"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
