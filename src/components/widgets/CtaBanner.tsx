import React, { useRef, useState, useEffect } from 'react';
import { CtaBannerConfig, ThemeConfig } from '../../types/config';
import { getComputedTheme } from '../../lib/themeUtils';
import { useBuilderStore } from '../../store/useBuilderStore';
import {
  Sparkles,
  Phone,
  MessageCircle,
  Clock,
  ArrowRight,
  Copy,
  Check,
  Tag,
  Zap,
} from 'lucide-react';

interface CtaBannerProps {
  config?: CtaBannerConfig;
  theme: ThemeConfig;
  whatsappPhone?: string;
  phone?: string;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({
  config,
  theme,
  whatsappPhone,
  phone,
}) => {
  const t = getComputedTheme(theme);
  const { deviceMode } = useBuilderStore();
  const containerRef = useRef<HTMLElement>(null);
  const [containerWidth, setContainerWidth] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  // Live countdown timer state (hours, minutes, seconds)
  const initialSeconds = (config?.timerMinutes || 120) * 60;
  const [timeLeft, setTimeLeft] = useState(initialSeconds);

  useEffect(() => {
    if (!config?.showTimer) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : initialSeconds));
    }, 1000);
    return () => clearInterval(interval);
  }, [config?.showTimer, initialSeconds]);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const isPhone =
    containerWidth !== null ? containerWidth < 520 : deviceMode === 'phone';
  const isTablet =
    containerWidth !== null
      ? containerWidth >= 520 && containerWidth < 820
      : deviceMode === 'tablet';

  const badge = config?.badge || 'Limited Weekend Offer';
  const title = config?.title || 'Ready for your next journey?';
  const subtitle =
    config?.subtitle ||
    'Book today and enjoy premium sanitized chauffeur travel with an instant 15% discount on outstation & airport routes.';
  const promoCode = config?.promoCode || 'WEEKEND15';
  const discountText = config?.discountText || 'Flat 15% OFF';
  const showTimer = config?.showTimer !== false;
  const fontSize = config?.fontSize || 'medium';

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const handleCopyCode = () => {
    if (!promoCode) return;
    navigator.clipboard?.writeText(promoCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const primaryAction = config?.primaryButtonAction || 'whatsapp';
  const secondaryAction = config?.secondaryButtonAction || 'call';

  const targetWaNumber = (whatsappPhone || phone || '+919876543210').replace(/\D/g, '');
  const waUrl = `https://wa.me/${targetWaNumber}?text=${encodeURIComponent(
    `Hello! I want to book a ride with promo code ${promoCode} (${discountText}).`
  )}`;
  const callUrl = `tel:${phone || whatsappPhone || '+919876543210'}`;

  const primaryUrl =
    config?.primaryButtonUrl ||
    (primaryAction === 'whatsapp' ? waUrl : primaryAction === 'call' ? callUrl : '#booking');
  const secondaryUrl =
    config?.secondaryButtonUrl ||
    (secondaryAction === 'call' ? callUrl : secondaryAction === 'whatsapp' ? waUrl : '#contact');

  const titleSizeClass =
    fontSize === 'small'
      ? isPhone
        ? 'text-xl font-bold'
        : 'text-2xl font-bold'
      : fontSize === 'large'
      ? isPhone
        ? 'text-2xl font-black'
        : 'text-4xl sm:text-5xl font-black'
      : isPhone
      ? 'text-2xl font-extrabold'
      : 'text-3xl sm:text-4xl font-extrabold';

  const subtitleSizeClass =
    fontSize === 'small'
      ? 'text-xs'
      : fontSize === 'large'
      ? 'text-sm sm:text-base'
      : 'text-xs sm:text-sm';

  return (
    <section
      ref={containerRef}
      id="cta-banner"
      className={`w-full relative transition-all overflow-hidden ${
        isPhone ? 'px-3 py-6' : isTablet ? 'px-5 py-8' : 'px-8 py-12'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <div
          className={`relative rounded-[20px] sm:rounded-[28px] overflow-hidden p-6 sm:p-10 md:p-12 shadow-2xl border flex flex-col items-center text-center select-none`}
          style={{
            background: `linear-gradient(135deg, ${t.primary} 0%, #000000 100%)`,
            borderColor: `${t.primary}40`,
            color: '#ffffff',
          }}
        >
          {/* Subtle Ambient Radial Glow */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-64 rounded-full blur-3xl opacity-35 pointer-events-none"
            style={{ backgroundColor: t.accent || '#3b82f6' }}
          />

          {/* Top Badges: Discount Pill + Live Timer */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4 relative z-10">
            {badge && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/15 backdrop-blur-md border border-white/20 text-white">
                <Sparkles className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{badge}</span>
              </span>
            )}

            {discountText && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-rose-500/90 text-white shadow-xs">
                <Tag className="w-3 h-3" />
                <span>{discountText}</span>
              </span>
            )}
          </div>

          {/* Main Title */}
          <h2
            className={`${titleSizeClass} tracking-tight leading-tight mb-3 text-white max-w-2xl relative z-10 drop-shadow-md`}
          >
            {title}
          </h2>

          {/* Subtitle */}
          {subtitle && (
            <p
              className={`${subtitleSizeClass} font-normal leading-relaxed text-white/80 max-w-xl mx-auto mb-6 relative z-10`}
            >
              {subtitle}
            </p>
          )}

          {/* Middle Row: Countdown Timer + Promo Code Chip */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-8 relative z-10">
            {/* Live Urgency Countdown */}
            {showTimer && (
              <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-xs text-white/90">
                <Clock className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                <span className="text-[11px] font-medium text-white/70 mr-1">Offer Ends in:</span>
                <span className="font-mono font-bold tracking-wider text-amber-300">
                  {String(hours).padStart(2, '0')}:{String(minutes).padStart(2, '0')}:
                  {String(seconds).padStart(2, '0')}
                </span>
              </div>
            )}

            {/* Promo Code Chip */}
            {promoCode && (
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-dashed border-white/40 text-xs font-mono font-semibold transition-all cursor-pointer active:scale-95"
                title="Click to copy promo code"
              >
                <span className="text-white/60 font-sans text-[11px]">Code:</span>
                <span className="text-white tracking-wider font-bold">{promoCode}</span>
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3 h-3 text-white/70" />
                )}
              </button>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto relative z-10">
            <a
              href={primaryUrl}
              target={primaryAction === 'whatsapp' ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 rounded-[12px] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer bg-white text-black hover:bg-slate-100"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600 fill-emerald-600/20" />
              <span>{config?.primaryButtonText || 'Claim Discount via WhatsApp'}</span>
              <ArrowRight className="w-3.5 h-3.5 text-black" />
            </a>

            <a
              href={secondaryUrl}
              className="w-full sm:w-auto px-5 py-3 rounded-[12px] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 border border-white/25 bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all text-white cursor-pointer active:scale-95"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{config?.secondaryButtonText || 'Call 24/7 Helpline'}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
