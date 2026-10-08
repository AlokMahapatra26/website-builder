import React, { useState, useRef, useEffect } from 'react';
import { ThemeConfig, FaqConfig, ContactConfig } from '../../types/config';
import {
  HelpCircle,
  ChevronDown,
  MessageCircle,
  PhoneCall,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { getComputedTheme } from '../../lib/themeUtils';
import { useBuilderStore } from '../../store/useBuilderStore';

interface FaqWidgetProps {
  theme: ThemeConfig;
  config?: FaqConfig;
  contact?: ContactConfig;
}

const DEFAULT_FAQS = [
  {
    id: 'faq-1',
    category: 'Pricing & Tolls',
    question: 'Are toll taxes, state permits, and driver charges included?',
    answer:
      'All outstation and local packages have transparent per-km billing. Fuel and driver allowances are always included in the quote. State border taxes, highway tolls, and venue parking are charged strictly at actuals with physical receipts provided.',
  },
  {
    id: 'faq-2',
    category: 'Airport Pickups',
    question: 'What happens if my flight or train is delayed?',
    answer:
      'We track your incoming flight or train number in real time. Your dedicated chauffeur will automatically adjust pickup timing at no additional waiting surcharge for up to 60 minutes after landing.',
  },
  {
    id: 'faq-3',
    category: 'Cancellation',
    question: 'Can I cancel or reschedule my ride, and is there any fee?',
    answer:
      'You can reschedule or cancel your trip free of charge up to 2 hours prior to the scheduled pickup time. Instant assistance is available over WhatsApp or direct helpline phone.',
  },
  {
    id: 'faq-4',
    category: 'Fleet & Safety',
    question: 'What vehicles do you provide, and are drivers verified?',
    answer:
      'Our fleet features immaculate commercial vehicles (Swift Dzire, Maruti Ertiga, Toyota Innova Crysta, and Force Urbania) equipped with dual AC, GPS tracking, and background-verified, courteous chauffeurs.',
  },
  {
    id: 'faq-5',
    category: 'Payments',
    question: 'What payment modes are accepted, and do you give GST invoices?',
    answer:
      'We accept UPI (GPay, PhonePe, Paytm), Credit/Debit cards, Net Banking, and cash. Corporate and retail GST tax invoices are automatically generated and emailed or sent via WhatsApp.',
  },
];

export const FaqWidget: React.FC<FaqWidgetProps> = ({ theme, config, contact }) => {
  const { deviceMode } = useBuilderStore();
  const t = getComputedTheme(theme);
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

  const title = config?.title ?? 'Frequently Asked Questions';
  const subtitle = config?.subtitle ?? 'Everything you need to know about our fleet, pricing, and terms';
  const badge = config?.badge ?? 'Got Questions?';
  const fontSize = config?.fontSize ?? 'medium';
  const showContactCta = config?.showContactCta !== false;
  const items = config?.items?.length ? config.items : DEFAULT_FAQS;

  // Track expanded accordion items
  const [openIds, setOpenIds] = useState<string[]>([items[0]?.id || 'faq-1']);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Collect distinct categories
  const categories = ['All', ...Array.from(new Set(items.map((i) => i.category).filter(Boolean)))];

  const filteredItems =
    selectedCategory === 'All' ? items : items.filter((i) => i.category === selectedCategory);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const whatsappLink = contact?.whatsappPhone
    ? `https://wa.me/${contact.whatsappPhone.replace(/[^0-9]/g, '')}?text=Hi,%20I%20have%20a%20question%20about%20booking%20a%20ride.`
    : '#';

  const callLink = contact?.primaryPhone ? `tel:${contact.primaryPhone}` : '#';

  // Typography scale classes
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

  const questionSizeClass =
    fontSize === 'small'
      ? 'text-xs'
      : fontSize === 'large'
      ? 'text-sm sm:text-base'
      : 'text-xs sm:text-[13px]';

  const answerSizeClass =
    fontSize === 'small'
      ? 'text-[11px]'
      : fontSize === 'large'
      ? 'text-xs sm:text-sm'
      : 'text-xs sm:text-[12.5px]';

  return (
    <section
      ref={sectionRef}
      id="faq"
      className={`w-full relative transition-all ${
        isPhone ? 'px-3 py-4' : isTablet ? 'px-5 py-6' : 'px-6 py-8'
      }`}
    >
      {/* Ambient Lighting Backdrop Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10 select-none">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 md:w-[600px] h-44 rounded-full blur-3xl opacity-15 dark:opacity-20 transition-all duration-700"
          style={{ backgroundColor: t.primary }}
        />
      </div>

      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-5 px-2">
          {badge && (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wide mb-2 border shadow-2xs whitespace-nowrap"
              style={{
                backgroundColor: `${t.primary}12`,
                borderColor: `${t.primary}30`,
                color: t.primary,
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0 inline-block" />
              <span>{badge}</span>
            </div>
          )}

          {title && (
            <h2 className={`${titleSizeClass} tracking-tight leading-tight`} style={{ color: t.text }}>
              {title}
            </h2>
          )}

          {subtitle && (
            <p className={`${subtitleSizeClass} mt-1 max-w-md mx-auto leading-relaxed`} style={{ color: t.muted }}>
              {subtitle}
            </p>
          )}

          {/* Category Filter Pills */}
          {categories.length > 2 && (
            <div className="flex items-center justify-center gap-1.5 flex-wrap mt-3.5">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat as string)}
                    className="px-2.5 py-1 text-[11px] font-semibold rounded-full transition-all cursor-pointer border shadow-2xs active:scale-95"
                    style={{
                      backgroundColor: active ? (t.isDark ? '#ffffff' : '#080808') : t.cardBg,
                      color: active ? (t.isDark ? '#080808' : '#ffffff') : t.muted,
                      borderColor: active ? (t.isDark ? '#ffffff' : '#080808') : t.border,
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Accordion List */}
        <div className="space-y-2">
          {filteredItems.map((item, idx) => {
            const isOpen = openIds.includes(item.id);
            const indexNum = String(idx + 1).padStart(2, '0');

            return (
              <div
                key={item.id}
                className="border transition-all duration-200 overflow-hidden shadow-2xs select-none"
                style={{
                  backgroundColor: t.cardBg,
                  borderColor: isOpen ? (t.isDark ? '#4b5563' : '#cbd5e1') : t.border,
                  borderRadius: t.cardRadius || '0.75rem',
                }}
              >
                {/* Question Header Button */}
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-3.5 sm:p-4 flex items-center justify-between gap-3 cursor-pointer transition-colors hover:bg-black/[0.015] dark:hover:bg-white/[0.02]"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span
                      className="text-[11px] font-mono font-semibold shrink-0 pt-0.5 opacity-60"
                      style={{ color: t.muted }}
                    >
                      {indexNum}
                    </span>

                    <div className="min-w-0">
                      <span
                        className={`${questionSizeClass} font-semibold block leading-snug`}
                        style={{ color: t.text }}
                      >
                        {item.question}
                      </span>
                      {item.category && selectedCategory === 'All' && (
                        <span
                          className="inline-block text-[9px] uppercase tracking-wider font-semibold mt-1 px-1.5 py-0.2 rounded border shadow-2xs"
                          style={{
                            backgroundColor: t.isDark ? 'rgba(255,255,255,0.06)' : '#f1f5f9',
                            borderColor: t.border,
                            color: t.muted,
                          }}
                        >
                          {item.category}
                        </span>
                      )}
                    </div>
                  </div>

                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    style={{
                      backgroundColor: t.isDark ? 'rgba(255,255,255,0.06)' : '#f8fafc',
                      color: t.muted,
                    }}
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                  </div>
                </button>

                {/* Collapsible Answer Panel */}
                {isOpen && (
                  <div
                    className="px-3.5 pb-3.5 sm:px-4 sm:pb-4 pt-0 border-t select-text animate-in fade-in duration-200"
                    style={{ borderColor: t.border }}
                  >
                    <p
                      className={`${answerSizeClass} leading-relaxed pt-2.5 font-normal`}
                      style={{ color: t.isDark ? '#cbd5e1' : '#475569' }}
                    >
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions CTA Banner */}
        {showContactCta && (
          <div
            className="mt-5 p-3.5 sm:p-4 rounded-[12px] border flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left shadow-2xs"
            style={{
              backgroundColor: t.isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
              borderColor: t.border,
              borderRadius: t.cardRadius || '0.75rem',
            }}
          >
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 shadow-2xs"
                style={{
                  backgroundColor: `${t.primary}15`,
                  color: t.primary,
                }}
              >
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold block" style={{ color: t.text }}>
                  {config?.ctaText || 'Still have questions? Chat with our team'}
                </span>
                <span className="text-[10px] block" style={{ color: t.muted }}>
                  Instant answers via WhatsApp concierge or 24/7 hotline
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-center">
              {contact?.whatsappPhone && (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 text-white shadow-2xs hover:brightness-110 active:scale-95 transition-all w-full sm:w-auto"
                  style={{
                    backgroundColor: '#25D366',
                    borderRadius: t.buttonRadius,
                  }}
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              )}

              {contact?.primaryPhone && (
                <a
                  href={callLink}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 border shadow-2xs hover:bg-neutral-100 dark:hover:bg-neutral-800 active:scale-95 transition-all w-full sm:w-auto"
                  style={{
                    backgroundColor: t.cardBg,
                    borderColor: t.border,
                    color: t.text,
                    borderRadius: t.buttonRadius,
                  }}
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Call Us</span>
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
