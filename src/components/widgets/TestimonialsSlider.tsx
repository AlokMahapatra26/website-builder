import React, { useState, useId } from 'react';
import { ThemeConfig, TestimonialsConfig, TestimonialItem } from '../../types/config';
import { Star, ShieldCheck, Quote, ArrowLeft, ArrowRight, Play, Pause } from 'lucide-react';
import { getComputedTheme } from '../../lib/themeUtils';

interface TestimonialsSliderProps {
  theme: ThemeConfig;
  config?: TestimonialsConfig;
}

const DEFAULT_ITEMS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Dr. Siddharth Sen',
    role: 'Cardiologist • Frequent Traveler',
    rating: 5,
    comment:
      'Needed a reliable 4 AM airport drop for an urgent surgical conference. The cab arrived 15 minutes before time, immaculately sanitized, and the chauffeur was courteous and calm. Absolutely flawless experience.',
    avatarInitials: 'SS',
    avatarBg: '#0f766e',
    verified: true,
  },
  {
    id: 'test-2',
    name: 'Ananya Deshmukh',
    role: 'Product Lead, FinTech',
    rating: 5,
    comment:
      'Booked an outstation trip from Delhi to Agra for visiting clients. Super transparent billing with zero surprise fuel or toll surcharges. The Innova was fresh and comfortable throughout.',
    avatarInitials: 'AD',
    avatarBg: '#7c3aed',
    verified: true,
  },
  {
    id: 'test-3',
    name: 'Kabir & Rhea Oberoi',
    role: 'Weekend Tour Travelers',
    rating: 5,
    comment:
      'Our family trip was memorable thanks to our driver Suresh ji. He knew every scenic viewpoint, recommended authentic local eateries, and drove with extreme care. Will never book another service!',
    avatarInitials: 'KO',
    avatarBg: '#c2410c',
    verified: true,
  },
  {
    id: 'test-4',
    name: 'Vikramaditya Rathore',
    role: 'Executive Director, Global Logistics',
    rating: 5,
    comment:
      'Booked premium corporate fleet for our visiting leadership delegates. Spotless Innova Crystas, disciplined chauffeurs in uniform, and punctual itinerary adherence. Exceptional quality.',
    avatarInitials: 'VR',
    avatarBg: '#2563eb',
    verified: true,
  },
];

export const TestimonialsSlider: React.FC<TestimonialsSliderProps> = ({ theme, config }) => {
  const t = getComputedTheme(theme);
  const animId = useId().replace(/:/g, '');

  const title = config?.title ?? 'Customer Stories';
  const subtitle = config?.subtitle ?? 'What our clients say about their journey';
  const direction = config?.direction ?? 'left'; // 'left' = right-to-left, 'right' = left-to-right
  const autoPlay = config?.autoPlay ?? true;
  const interval = config?.interval && config.interval > 0 ? config.interval : 5;

  const [isPaused, setIsPaused] = useState(false);

  const rawItems = config?.items?.length ? config.items : DEFAULT_ITEMS;

  // Guarantee enough items for seamless infinite loop across all viewport sizes
  const baseItems = rawItems.length < 4 ? [...rawItems, ...rawItems] : rawItems;
  const displayItems = [...baseItems, ...baseItems];

  // Calculate marquee speed based on number of items and interval
  const speedSeconds = Math.max(18, baseItems.length * (interval * 1.5));

  const animName = direction === 'right' ? `slideRight_${animId}` : `slideLeft_${animId}`;

  return (
    <section className="w-full py-5 select-none overflow-hidden relative">
      {/* Scoped CSS Keyframes for Infinite Smooth Multi-Card Glide */}
      <style>{`
        @keyframes slideLeft_${animId} {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes slideRight_${animId} {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
      `}</style>

      {/* 1. Header with Title & Live Controls */}
      <div className="flex items-end justify-between mb-4 px-4 sm:px-6">
        <div>
          {title && (
            <h3
              className="text-xs sm:text-sm font-semibold tracking-[-0.01em] uppercase"
              style={{ color: t.text }}
            >
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-[11px] mt-0.5" style={{ color: t.muted }}>
              {subtitle}
            </p>
          )}
        </div>

        {/* Live Status Pill & Direction indicator */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            title={isPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
            className="inline-flex items-center gap-1 px-2 py-1 text-[10px] font-medium rounded-full border transition-all cursor-pointer shadow-2xs hover:scale-105"
            style={{
              backgroundColor: t.cardBg,
              borderColor: t.border,
              color: t.muted,
            }}
          >
            {isPaused || !autoPlay ? (
              <>
                <Play className="w-2.5 h-2.5 text-emerald-500 fill-emerald-500" />
                <span>Paused</span>
              </>
            ) : (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Auto-sliding</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 2. Multi-Card Infinite Sliding Viewport */}
      <div
        className="w-full relative overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Left Ambient Vignette Mask */}
        <div
          className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 z-10 pointer-events-none"
          style={{
            background: `linear-gradient(to right, ${t.isDark ? '#0b0f17' : '#ffffff'}, transparent)`,
          }}
        />

        {/* Right Ambient Vignette Mask */}
        <div
          className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 z-10 pointer-events-none"
          style={{
            background: `linear-gradient(to left, ${t.isDark ? '#0b0f17' : '#ffffff'}, transparent)`,
          }}
        />

        {/* Continuous Multi-Card Sliding Track */}
        <div
          className="flex gap-3.5 py-1 px-4 w-max will-change-transform"
          style={{
            animation: `${animName} ${speedSeconds}s linear infinite`,
            animationPlayState: !autoPlay || isPaused ? 'paused' : 'running',
          }}
        >
          {displayItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="w-[270px] sm:w-[310px] shrink-0 border p-4 sm:p-4.5 rounded-[12px] flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-md shadow-2xs relative overflow-hidden group select-text"
              style={{
                backgroundColor: t.cardBg,
                borderColor: t.border,
                borderRadius: t.cardRadius,
              }}
            >
              {/* Subtle ambient quote watermark */}
              <Quote
                className="absolute right-2 -bottom-2 w-14 h-14 opacity-[0.035] pointer-events-none rotate-12"
                style={{ color: t.text }}
              />

              {/* Top Row: Stars + Verified Badge */}
              <div>
                <div className="flex items-center justify-between gap-1.5 mb-2.5">
                  <div className="flex items-center gap-1">
                    <div className="flex items-center text-[#FBBC05] gap-0.5">
                      {[...Array(item.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-[#FBBC05] text-[#FBBC05]" />
                      ))}
                    </div>
                    <span className="text-[11px] font-semibold ml-0.5" style={{ color: t.text }}>
                      {Number(item.rating || 5).toFixed(1)}
                    </span>
                  </div>

                  {item.verified !== false && (
                    <div
                      className="inline-flex items-center gap-1 text-[9px] font-medium px-1.5 py-0.5 rounded-full"
                      style={{
                        backgroundColor: t.isDark ? 'rgba(59,130,246,0.15)' : '#eff6ff',
                        color: t.isDark ? '#60a5fa' : '#2563eb',
                      }}
                    >
                      <ShieldCheck className="w-2.5 h-2.5" />
                      <span>Verified</span>
                    </div>
                  )}
                </div>

                {/* Comment Quote Body */}
                <p
                  className="text-xs sm:text-[12.5px] leading-relaxed mb-3 font-normal italic line-clamp-4"
                  style={{ color: t.isDark ? '#e2e8f0' : '#262626' }}
                >
                  &ldquo;{item.comment}&rdquo;
                </p>
              </div>

              {/* Reviewer Monogram & Bio */}
              <div
                className="flex items-center gap-2 pt-2.5 border-t mt-auto"
                style={{ borderColor: t.border }}
              >
                {item.avatarUrl ? (
                  <img
                    src={item.avatarUrl}
                    alt={item.name}
                    className="w-7 h-7 rounded-full object-cover shrink-0 border"
                    style={{ borderColor: t.border }}
                  />
                ) : (
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-semibold shrink-0 shadow-2xs"
                    style={{ backgroundColor: item.avatarBg || '#0f766e' }}
                  >
                    {item.avatarInitials || item.name.slice(0, 2).toUpperCase()}
                  </div>
                )}

                <div className="min-w-0">
                  <h4
                    className="text-xs font-semibold truncate leading-tight"
                    style={{ color: t.text }}
                  >
                    {item.name}
                  </h4>
                  <p className="text-[10px] truncate mt-0.5" style={{ color: t.muted }}>
                    {item.role || 'Verified Customer'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
