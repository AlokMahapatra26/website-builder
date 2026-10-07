import React, { useState, useEffect } from 'react';
import { ThemeConfig, GoogleReviewsConfig } from '../../types/config';
import { Star, ExternalLink } from 'lucide-react';
import { getComputedTheme } from '../../lib/themeUtils';

interface GoogleReviewsProps {
  theme: ThemeConfig;
  reviewUrl?: string;
  reviewsConfig?: GoogleReviewsConfig;
  brandName?: string;
}

// Authentic Google "G" Vector Icon
const GoogleGIcon = ({ className = 'w-3.5 h-3.5' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-label="Google">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
    />
  </svg>
);

const DEFAULT_ITEMS = [
  {
    id: 'rev-1',
    author: 'Arun K. Sharma',
    role: 'Local Guide',
    rating: 5,
    timeAgo: '3 days ago',
    comment: 'Booked an airport drop at 4:30 AM. Driver was waiting 10 minutes early, vehicle was spotless, and driving was super safe. Highly impressed!',
    avatarText: 'AS',
    avatarBg: '#0f766e',
  },
  {
    id: 'rev-2',
    author: 'Meera Nambiar',
    role: 'Verified Traveler',
    rating: 5,
    timeAgo: '1 week ago',
    comment: 'Took an outstation roundtrip with family. Transparent billing with zero surprise toll or parking surcharges. The chauffeur was courteous and polite.',
    avatarText: 'MN',
    avatarBg: '#7c3aed',
  },
  {
    id: 'rev-3',
    author: 'Vikramaditya Rathore',
    role: 'Business Traveler',
    rating: 5,
    timeAgo: '2 weeks ago',
    comment: 'Immaculately maintained Innova Crysta. Instant confirmation over WhatsApp and smooth online invoicing. Definitely my go-to fleet service now.',
    avatarText: 'VR',
    avatarBg: '#c2410c',
  },
];

export const GoogleReviews: React.FC<GoogleReviewsProps> = ({
  theme,
  reviewUrl,
  reviewsConfig,
}) => {
  const t = getComputedTheme(theme);
  const rating = reviewsConfig?.overallRating ?? 4.9;
  const reviewCount = reviewsConfig?.totalReviews ?? 480;
  const reviews = reviewsConfig?.items?.length ? reviewsConfig.items : DEFAULT_ITEMS;

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-rotate reviews every 7 seconds
  useEffect(() => {
    if (reviews.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [reviews.length]);

  const activeReview = reviews[currentIndex] || reviews[0];
  const targetUrl = reviewUrl || 'https://maps.google.com';

  return (
    <section className="w-full px-4 py-2.5">
      <div
        className="w-full border p-4 sm:p-4.5 transition-all duration-200"
        style={{
          backgroundColor: t.cardBg,
          borderColor: t.border,
          borderRadius: t.cardRadius,
        }}
      >
        {/* 1. Sleek Minimal Header */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <div className="w-5 h-5 rounded-[4px] bg-white border border-[#e5e5e5] dark:border-white/10 flex items-center justify-center shadow-2xs shrink-0">
              <GoogleGIcon className="w-3 h-3" />
            </div>

            <span className="text-xs font-semibold" style={{ color: t.text }}>
              {rating.toFixed(1)}
            </span>

            <div className="flex items-center text-[#FBBC05] gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-2.5 h-2.5 fill-[#FBBC05] text-[#FBBC05]" />
              ))}
            </div>

            <span className="text-[11px]" style={{ color: t.muted }}>
              ({reviewCount}+ reviews)
            </span>
          </div>

          <a
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-medium transition-opacity hover:opacity-75 cursor-pointer shrink-0"
            style={{ color: t.muted }}
          >
            <span>Review us</span>
            <ExternalLink className="w-2.5 h-2.5 opacity-60" />
          </a>
        </div>

        {/* 2. Review Body - Clean, light, breathing typography */}
        <p
          className="text-xs sm:text-[13px] leading-relaxed mb-3.5 select-text font-normal"
          style={{ color: t.isDark ? '#e2e8f0' : '#2a2a2a' }}
        >
          &ldquo;{activeReview.comment}&rdquo;
        </p>

        {/* 3. Reviewer Signature & Micro Indicator Dots */}
        <div
          className="flex items-center justify-between pt-2.5 border-t"
          style={{ borderColor: t.border }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[9px] font-semibold shrink-0"
              style={{ backgroundColor: activeReview.avatarBg || '#0f766e' }}
            >
              {activeReview.avatarText || activeReview.author.slice(0, 2).toUpperCase()}
            </div>

            <span className="text-[11px] font-medium truncate" style={{ color: t.text }}>
              {activeReview.author}
            </span>

            <span className="text-[11px] shrink-0" style={{ color: t.muted }}>
              • {activeReview.timeAgo}
            </span>
          </div>

          {/* Micro dots for pagination */}
          {reviews.length > 1 && (
            <div className="flex items-center gap-1 shrink-0 ml-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Review ${idx + 1}`}
                  className="rounded-full transition-all cursor-pointer"
                  style={{
                    width: currentIndex === idx ? '12px' : '4px',
                    height: '4px',
                    backgroundColor:
                      currentIndex === idx
                        ? t.isDark
                          ? '#ffffff'
                          : '#080808'
                        : t.isDark
                        ? 'rgba(255,255,255,0.2)'
                        : '#d8d8d8',
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
