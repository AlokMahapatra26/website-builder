import React, { useState } from 'react';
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
  const t = getComputedTheme(theme);
  const title = config?.title ?? 'Frequently Asked Questions';
  const subtitle = config?.subtitle ?? 'Everything you need to know about our fleet, pricing, and terms';
  const showContactCta = config?.showContactCta !== false;
  const items = config?.items?.length ? config.items : DEFAULT_FAQS;

  // Track expanded accordion items (allow multiple or single)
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

  return (
    <section className="w-full px-4 py-6 select-none">
      {/* 1. Section Header */}
      <div className="text-center mb-5 px-2">
        <div
          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.08em] mb-2 border shadow-2xs"
          style={{
            backgroundColor: t.isDark ? 'rgba(255,255,255,0.06)' : '#f8fafc',
            borderColor: t.border,
            color: t.muted,
          }}
        >
          <HelpCircle className="w-3 h-3 text-blue-500" />
          <span>Help &amp; Answers</span>
        </div>

        {title && (
          <h3
            className="text-base sm:text-lg font-bold tracking-[-0.02em] leading-tight"
            style={{ color: t.text }}
          >
            {title}
          </h3>
        )}
        {subtitle && (
          <p className="text-xs sm:text-[13px] mt-1 max-w-md mx-auto leading-relaxed" style={{ color: t.muted }}>
            {subtitle}
          </p>
        )}

        {/* 2. Category Filter Pills (if more than 1 category exists) */}
        {categories.length > 2 && (
          <div className="flex items-center justify-center gap-1.5 flex-wrap mt-3.5">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat as string)}
                  className="px-2.5 py-1 text-[11px] font-medium rounded-full transition-all cursor-pointer border shadow-2xs"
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

      {/* 3. Accordion List */}
      <div className="space-y-2 max-w-2xl mx-auto">
        {filteredItems.map((item, idx) => {
          const isOpen = openIds.includes(item.id);
          const indexNum = String(idx + 1).padStart(2, '0');

          return (
            <div
              key={item.id}
              className="border transition-all duration-200 overflow-hidden shadow-2xs"
              style={{
                backgroundColor: t.cardBg,
                borderColor: isOpen ? (t.isDark ? '#4b5563' : '#cbd5e1') : t.border,
                borderRadius: t.cardRadius,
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
                      className="text-xs sm:text-[13px] font-semibold block leading-snug"
                      style={{ color: t.text }}
                    >
                      {item.question}
                    </span>
                    {item.category && selectedCategory === 'All' && (
                      <span
                        className="inline-block text-[9px] uppercase tracking-wider font-medium mt-1 px-1.5 py-0.2 rounded"
                        style={{
                          backgroundColor: t.isDark ? 'rgba(255,255,255,0.06)' : '#f1f5f9',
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
                    className="text-xs sm:text-[12.5px] leading-relaxed pt-2.5 font-normal"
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

      {/* 4. Still Have Questions CTA Banner */}
      {showContactCta && (
        <div
          className="mt-5 p-3.5 sm:p-4 rounded-[12px] border max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left shadow-2xs"
          style={{
            backgroundColor: t.isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
            borderColor: t.border,
            borderRadius: t.cardRadius,
          }}
        >
          <div>
            <h4 className="text-xs font-semibold" style={{ color: t.text }}>
              {config?.ctaText || 'Still have questions?'}
            </h4>
            <p className="text-[11px] mt-0.5" style={{ color: t.muted }}>
              Our 24/7 travel desk is ready to help you plan your itinerary.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {contact?.whatsappPhone && (
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] text-xs font-medium bg-[#25D366] text-white hover:bg-[#20ba59] transition-all active:scale-95 shadow-2xs cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            )}

            {contact?.primaryPhone && (
              <a
                href={callLink}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] text-xs font-medium border transition-all active:scale-95 cursor-pointer shadow-2xs hover:bg-black/5 dark:hover:bg-white/5"
                style={{
                  backgroundColor: t.cardBg,
                  borderColor: t.border,
                  color: t.text,
                }}
              >
                <PhoneCall className="w-3.5 h-3.5 text-blue-600" />
                <span>Call Us</span>
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
