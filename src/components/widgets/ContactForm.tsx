import React, { useState, useRef, useEffect } from 'react';
import { AppConfig, ContactFormConfig, FormFieldItem } from '../../types/config';
import { getComputedTheme } from '../../lib/themeUtils';
import { useBuilderStore } from '../../store/useBuilderStore';
import {
  Send,
  MessageSquare,
  Phone,
  Mail,
  User,
  CheckCircle2,
  Clock,
  ShieldCheck,
  MapPin,
  ExternalLink,
  Copy,
  Check,
  Sparkles,
  ArrowRight,
  PhoneCall,
  Calendar,
  Hash,
} from 'lucide-react';

interface ContactFormProps {
  config: AppConfig;
  formConfig?: ContactFormConfig;
}

const DEFAULT_FIELDS: FormFieldItem[] = [
  { id: 'f-name', label: 'Full Name', type: 'text', placeholder: 'e.g. John Doe', required: true, halfWidth: true },
  { id: 'f-phone', label: 'Phone / WhatsApp', type: 'tel', placeholder: '+1 (555) 000-0000', required: true, halfWidth: true },
  { id: 'f-msg', label: 'Message / Notes', type: 'textarea', placeholder: 'Share your travel requirements or questions...', required: false, halfWidth: false },
];

export const ContactForm: React.FC<ContactFormProps> = ({ config, formConfig }) => {
  const { brand, contact } = config;
  const { theme } = brand;
  const t = getComputedTheme(theme);
  const { deviceMode } = useBuilderStore();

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

  // Fallback defaults from formConfig or presets
  const fc: Required<ContactFormConfig> = {
    badge: formConfig?.badge || 'Quick Enquiry',
    title: formConfig?.title || 'Get in Touch',
    subtitle:
      formConfig?.subtitle ||
      'Send a quick enquiry and we will respond immediately on WhatsApp.',
    fontSize: formConfig?.fontSize || 'medium',
    responseTimeText: formConfig?.responseTimeText || 'Fast response via WhatsApp',
    submitButtonText: formConfig?.submitButtonText || 'Send Enquiry via WhatsApp',
    showContactInfoCard: formConfig?.showContactInfoCard === true,
    directWhatsApp: formConfig?.directWhatsApp !== false,
    privacyText:
      formConfig?.privacyText ||
      'Your information is 100% confidential. No spam, ever.',
    fields:
      formConfig?.fields && formConfig.fields.length > 0
        ? formConfig.fields
        : DEFAULT_FIELDS,
    topics: formConfig?.topics || [],
    quickPrompts: formConfig?.quickPrompts || [],
  };

  const fields = fc.fields;
  const fontSize = fc.fontSize || 'medium';

  // Typography scaling classes
  const titleSizeClass =
    fontSize === 'small'
      ? 'text-base sm:text-lg md:text-xl font-bold'
      : fontSize === 'large'
      ? 'text-xl sm:text-2xl md:text-3xl font-extrabold'
      : 'text-lg sm:text-xl md:text-2xl font-extrabold'; // medium

  const subtitleSizeClass =
    fontSize === 'small'
      ? 'text-[11px] sm:text-xs'
      : fontSize === 'large'
      ? 'text-xs sm:text-sm md:text-base'
      : 'text-xs sm:text-sm'; // medium

  const labelSizeClass =
    fontSize === 'small'
      ? 'text-[10px] sm:text-[11px]'
      : fontSize === 'large'
      ? 'text-xs sm:text-sm font-semibold'
      : 'text-xs'; // medium

  const inputSizeClass =
    fontSize === 'small'
      ? 'py-1.5 px-2.5 text-xs'
      : fontSize === 'large'
      ? 'py-2.5 sm:py-3 px-3.5 text-sm'
      : 'py-2 sm:py-2.5 px-3 text-xs sm:text-sm';

  const topicBtnSizeClass =
    fontSize === 'small'
      ? 'text-[10px] px-2 py-0.5'
      : fontSize === 'large'
      ? 'text-xs px-3 py-1.5'
      : 'text-xs px-2.5 py-1';

  const promptChipSizeClass =
    fontSize === 'small'
      ? 'text-[9px] px-1.5 py-0.5'
      : fontSize === 'large'
      ? 'text-xs px-2.5 py-1'
      : 'text-[10px] px-2 py-0.5';

  const btnSizeClass =
    fontSize === 'small'
      ? 'py-2 px-3 text-xs'
      : fontSize === 'large'
      ? 'py-3 sm:py-3.5 px-5 text-sm sm:text-base'
      : 'py-2.5 sm:py-3 px-4 text-xs sm:text-sm';

  // Form states
  const [selectedTopic, setSelectedTopic] = useState<string>(fc.topics[0] || '');
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [copied, setCopied] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleFieldChange = (fieldId: string, value: string) => {
    setFieldValues((prev) => ({ ...prev, [fieldId]: value }));
    if (validationError) setValidationError(null);
  };

  const handlePromptClick = (prompt: string) => {
    const textareaField = fields.find((f) => f.type === 'textarea') || fields[fields.length - 1];
    if (textareaField) {
      const current = fieldValues[textareaField.id] || '';
      const updated = current ? `${current}\n• ${prompt}` : prompt;
      handleFieldChange(textareaField.id, updated);
    }
  };

  const handleCopySummary = () => {
    const lines: string[] = [];
    if (selectedTopic) lines.push(`Topic: ${selectedTopic}`);
    fields.forEach((f) => {
      const val = fieldValues[f.id]?.trim();
      if (val) lines.push(`${f.label}: ${val}`);
    });
    navigator.clipboard.writeText(lines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    // Validate required fields
    for (const field of fields) {
      if (field.required && !fieldValues[field.id]?.trim()) {
        setValidationError(`Please enter ${field.label}.`);
        return;
      }
    }

    setIsSubmitting(true);
    const ref = `ENQ-${Math.floor(1000 + Math.random() * 9000)}`;
    setReferenceId(ref);

    // Format formatted WhatsApp markdown payload
    const lines = [
      `🛎️ *NEW ENQUIRY #${ref}*`,
      `━━━━━━━━━━━━━━━━━━`,
      ...(selectedTopic ? [`📌 *Topic:* ${selectedTopic}`] : []),
      ...fields
        .map((f) => {
          const val = fieldValues[f.id]?.trim();
          if (!val) return null;
          return `• *${f.label}:* ${val}`;
        })
        .filter(Boolean),
      `━━━━━━━━━━━━━━━━━━`,
      `Sent via ${brand.name || 'Website'}`,
    ];

    const waPayload = encodeURIComponent(lines.join('\n'));
    const targetWhatsApp =
      contact.whatsappPhone?.replace(/[^0-9]/g, '') ||
      contact.primaryPhone?.replace(/[^0-9]/g, '');

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      if (fc.directWhatsApp && targetWhatsApp) {
        window.open(`https://wa.me/${targetWhatsApp}?text=${waPayload}`, '_blank');
      }
    }, 450);
  };

  const handleResetForm = () => {
    setIsSubmitted(false);
    setFieldValues({});
    setValidationError(null);
  };

  const getFieldIcon = (field: FormFieldItem) => {
    switch (field.type) {
      case 'tel':
        return <Phone className="w-3.5 h-3.5" />;
      case 'email':
        return <Mail className="w-3.5 h-3.5" />;
      case 'date':
        return <Calendar className="w-3.5 h-3.5" />;
      case 'time':
        return <Clock className="w-3.5 h-3.5" />;
      case 'number':
        return <Hash className="w-3.5 h-3.5" />;
      default:
        return field.id.includes('name') ? <User className="w-3.5 h-3.5" /> : null;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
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

      <div className={fc.showContactInfoCard ? 'max-w-5xl mx-auto' : 'max-w-2xl mx-auto'}>
        <div
          className="w-full transition-all duration-200 border shadow-sm relative overflow-hidden"
          style={{
            backgroundColor: t.cardBg,
            borderColor: t.border,
            color: t.text,
            borderRadius: t.cardRadius || '1rem',
          }}
        >
          {/* Subtle Top Accent Gradient Line */}
          <div
            className="h-1 w-full"
            style={{
              background: `linear-gradient(90deg, ${t.primary}, ${t.accent || t.primary}80, transparent)`,
            }}
          />

          {/* Content Container */}
          <div className={`relative z-10 ${isPhone ? 'p-3.5 sm:p-4' : 'p-5 sm:p-6 md:p-8'}`}>
            {/* Main Grid or Focused Single Column */}
            <div className={fc.showContactInfoCard && isDesktop ? 'grid gap-6 lg:grid-cols-12 items-start' : 'space-y-6'}>
              {/* Form Column */}
              <div className={fc.showContactInfoCard && isDesktop ? 'lg:col-span-7 xl:col-span-8' : 'w-full'}>
                {/* Header */}
                <div className="mb-4 sm:mb-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    {fc.badge && (
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wide border shadow-2xs"
                        style={{
                          backgroundColor: `${t.primary}12`,
                          borderColor: `${t.primary}30`,
                          color: t.primary,
                        }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
                        {fc.badge}
                      </span>
                    )}

                    {fc.responseTimeText && (
                      <div
                        className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium"
                        style={{ color: t.muted }}
                      >
                        <Clock className="w-3 h-3 text-amber-500" />
                        <span>{fc.responseTimeText}</span>
                      </div>
                    )}
                  </div>

                  <h2
                    className={`${titleSizeClass} tracking-tight leading-tight`}
                    style={{ color: t.text }}
                  >
                    {fc.title}
                  </h2>

                  {fc.subtitle && (
                    <p
                      className={`${subtitleSizeClass} mt-1 leading-relaxed`}
                      style={{ color: t.muted }}
                    >
                      {fc.subtitle}
                    </p>
                  )}
                </div>

                {isSubmitted ? (
                  /* SUCCESS CONFIRMATION STATE */
                  <div
                    className="p-5 sm:p-7 rounded-2xl border text-center transition-all animate-fadeIn"
                    style={{
                      backgroundColor: t.isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                      borderColor: t.border,
                    }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center shadow-md"
                      style={{
                        backgroundColor: `${t.primary}18`,
                        color: t.primary,
                      }}
                    >
                      <CheckCircle2 className="w-7 h-7" />
                    </div>

                    <span
                      className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold tracking-wider mb-2 border"
                      style={{
                        borderColor: t.border,
                        backgroundColor: `${t.primary}10`,
                        color: t.primary,
                      }}
                    >
                      REFERENCE #{referenceId}
                    </span>

                    <h3 className={`${titleSizeClass} tracking-tight mb-1.5`} style={{ color: t.text }}>
                      Enquiry Sent Successfully!
                    </h3>

                    <p className={`${subtitleSizeClass} max-w-sm mx-auto leading-relaxed mb-5`} style={{ color: t.muted }}>
                      Thank you! Our concierge team has received your enquiry and is responding on WhatsApp.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 max-w-sm mx-auto">
                      {contact.whatsappPhone && (
                        <a
                          href={`https://wa.me/${contact.whatsappPhone.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noreferrer"
                          className={`${btnSizeClass} w-full sm:w-auto font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-all hover:brightness-110 active:scale-95`}
                          style={{
                            backgroundColor: '#25D366',
                            color: '#ffffff',
                            borderRadius: t.buttonRadius,
                          }}
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Open WhatsApp Chat</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={handleResetForm}
                        className={`${btnSizeClass} w-full sm:w-auto border font-medium transition-all hover:opacity-80 active:scale-95`}
                        style={{
                          borderColor: t.border,
                          color: t.text,
                          borderRadius: t.buttonRadius,
                          backgroundColor: t.cardBg,
                        }}
                      >
                        Send Another Request
                      </button>
                    </div>
                  </div>
                ) : (
                  /* DYNAMIC FORM */
                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    {/* Validation Error Banner */}
                    {validationError && (
                      <div
                        className="p-2.5 rounded-lg text-xs font-medium border flex items-center gap-2 animate-fadeIn"
                        style={{
                          backgroundColor: 'rgba(239, 68, 68, 0.08)',
                          borderColor: 'rgba(239, 68, 68, 0.3)',
                          color: '#ef4444',
                        }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                        <span>{validationError}</span>
                      </div>
                    )}

                    {/* Optional Topic Selector Pills (Only if topics configured) */}
                    {fc.topics && fc.topics.length > 0 && (
                      <div>
                        <label
                          className={`${labelSizeClass} block font-semibold uppercase tracking-wider mb-1.5`}
                          style={{ color: t.muted }}
                        >
                          Topic
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {fc.topics.map((topic) => {
                            const isSelected = selectedTopic === topic;
                            return (
                              <button
                                key={topic}
                                type="button"
                                onClick={() => setSelectedTopic(topic)}
                                className={`${topicBtnSizeClass} font-medium border transition-all cursor-pointer flex items-center gap-1 active:scale-95`}
                                style={{
                                  backgroundColor: isSelected
                                    ? (t.isDark ? 'rgba(255,255,255,0.08)' : `${t.primary}12`)
                                    : (t.isDark ? 'rgba(255,255,255,0.02)' : 'transparent'),
                                  borderColor: isSelected ? t.primary : t.border,
                                  color: isSelected ? (t.isDark ? '#ffffff' : t.primary) : t.muted,
                                  borderRadius: t.buttonRadius,
                                }}
                              >
                                {isSelected && <Check className="w-3 h-3 stroke-[2.5]" style={{ color: t.primary }} />}
                                <span>{topic}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* DYNAMIC FORM FIELDS GRID */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {fields.map((field) => {
                        const isFull = !field.halfWidth || field.type === 'textarea';
                        const val = fieldValues[field.id] || '';
                        const icon = getFieldIcon(field);

                        return (
                          <div
                            key={field.id}
                            className={isFull ? 'col-span-1 sm:col-span-2' : 'col-span-1'}
                          >
                            <label
                              htmlFor={`field-${field.id}`}
                              className={`${labelSizeClass} block font-medium mb-1`}
                              style={{ color: t.text }}
                            >
                              {field.label}{' '}
                              {field.required && <span className="text-rose-500 font-bold">*</span>}
                            </label>

                            <div className="relative">
                              {icon && (
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none opacity-50">
                                  {icon}
                                </div>
                              )}

                              {field.type === 'textarea' ? (
                                <textarea
                                  id={`field-${field.id}`}
                                  rows={2}
                                  value={val}
                                  onChange={(e) => handleFieldChange(field.id, e.target.value)}
                                  placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}...`}
                                  className={`w-full ${inputSizeClass} border outline-none transition-all leading-relaxed resize-none focus:ring-1 focus:ring-primary/20`}
                                  style={{
                                    backgroundColor: t.isDark ? 'rgba(255,255,255,0.04)' : '#ffffff',
                                    borderColor: t.border,
                                    color: t.text,
                                    borderRadius: t.buttonRadius,
                                  }}
                                />
                              ) : field.type === 'select' ? (
                                <select
                                  id={`field-${field.id}`}
                                  value={val}
                                  onChange={(e) => handleFieldChange(field.id, e.target.value)}
                                  className={`w-full ${icon ? 'pl-9' : 'pl-3'} pr-8 ${inputSizeClass} border outline-none transition-all cursor-pointer focus:ring-1 focus:ring-primary/20`}
                                  style={{
                                    backgroundColor: t.isDark ? 'rgba(255,255,255,0.04)' : '#ffffff',
                                    borderColor: t.border,
                                    color: t.text,
                                    borderRadius: t.buttonRadius,
                                  }}
                                >
                                  <option value="">Select {field.label}...</option>
                                  {(field.options || ['Option 1', 'Option 2', 'Option 3']).map((opt, i) => (
                                    <option key={i} value={opt}>
                                      {opt}
                                    </option>
                                  ))}
                                </select>
                              ) : (
                                <input
                                  id={`field-${field.id}`}
                                  type={field.type}
                                  value={val}
                                  onChange={(e) => handleFieldChange(field.id, e.target.value)}
                                  placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}...`}
                                  className={`w-full ${icon ? 'pl-9' : 'px-3'} ${inputSizeClass} border outline-none transition-all focus:ring-1 focus:ring-primary/20`}
                                  style={{
                                    backgroundColor: t.isDark ? 'rgba(255,255,255,0.04)' : '#ffffff',
                                    borderColor: t.border,
                                    color: t.text,
                                    borderRadius: t.buttonRadius,
                                  }}
                                />
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Optional Quick Suggestion Chips (Only if configured) */}
                    {fc.quickPrompts && fc.quickPrompts.length > 0 && (
                      <div className="pt-1">
                        <div className="flex flex-wrap gap-1.5">
                          {fc.quickPrompts.map((prompt, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => handlePromptClick(prompt)}
                              className={`${promptChipSizeClass} border transition-all hover:opacity-80 active:scale-95 cursor-pointer`}
                              style={{
                                backgroundColor: t.isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                                borderColor: t.border,
                                color: t.muted,
                                borderRadius: t.buttonRadius,
                              }}
                            >
                              + {prompt}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Submit Action */}
                    <div className="pt-1 space-y-2.5">
                      <div className="flex flex-col sm:flex-row items-center gap-2">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className={`${btnSizeClass} w-full sm:flex-1 font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm hover:brightness-110 active:scale-98`}
                          style={{
                            backgroundColor: t.primary,
                            color: t.primaryContrast || '#ffffff',
                            borderRadius: t.buttonRadius,
                            opacity: isSubmitting ? 0.8 : 1,
                          }}
                        >
                          {isSubmitting ? (
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          ) : (
                            <>
                              <Send className="w-3.5 h-3.5" />
                              <span>{fc.submitButtonText}</span>
                              <ArrowRight className="w-3.5 h-3.5 opacity-70" />
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={handleCopySummary}
                          title="Copy enquiry text to clipboard"
                          className={`${btnSizeClass} w-full sm:w-auto border font-medium flex items-center justify-center gap-1.5 transition-all hover:opacity-80 active:scale-95`}
                          style={{
                            borderColor: t.border,
                            backgroundColor: t.isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                            color: t.text,
                            borderRadius: t.buttonRadius,
                          }}
                        >
                          {copied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-500" />
                              <span className="text-emerald-500 font-semibold text-[11px]">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 opacity-60" />
                              <span className="text-[11px]">Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      {fc.privacyText && (
                        <div
                          className="flex items-center justify-center gap-1 text-[11px] text-center"
                          style={{ color: t.muted }}
                        >
                          <ShieldCheck className="w-3 h-3 text-emerald-500 shrink-0" />
                          <span>{fc.privacyText}</span>
                        </div>
                      )}
                    </div>
                  </form>
                )}
              </div>

              {/* Optional Sidebar Reach Card (Only if showContactInfoCard is true) */}
              {fc.showContactInfoCard && (
                <div className={isDesktop ? 'lg:col-span-5 xl:col-span-4' : 'w-full pt-4 border-t border-[#e5e5e5] dark:border-[#262626]'}>
                  <div
                    className="p-4 rounded-xl border space-y-3.5 h-full flex flex-col justify-between"
                    style={{
                      backgroundColor: t.isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.015)',
                      borderColor: t.border,
                    }}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 pb-2.5 border-b" style={{ borderColor: t.border }}>
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center"
                          style={{
                            backgroundColor: `${t.primary}15`,
                            color: t.primary,
                          }}
                        >
                          <PhoneCall className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <h4 className={`${labelSizeClass} font-bold leading-tight`} style={{ color: t.text }}>
                            Direct Reach
                          </h4>
                          <p className="text-[10px]" style={{ color: t.muted }}>
                            Live support & instant bookings
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {contact.whatsappPhone && (
                          <a
                            href={`https://wa.me/${contact.whatsappPhone.replace(/[^0-9]/g, '')}`}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 rounded-lg border flex items-center justify-between gap-2 transition-all hover:brightness-105 active:scale-98 group"
                            style={{
                              backgroundColor: t.cardBg,
                              borderColor: t.border,
                            }}
                          >
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-md bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                                <MessageSquare className="w-3 h-3" />
                              </div>
                              <div className="text-left">
                                <div className="text-[10px] font-medium" style={{ color: t.muted }}>
                                  WhatsApp Direct
                                </div>
                                <div className="text-xs font-bold font-mono" style={{ color: t.text }}>
                                  {contact.whatsappPhone}
                                </div>
                              </div>
                            </div>
                            <ExternalLink className="w-3 h-3 opacity-40 group-hover:opacity-80 transition-opacity" />
                          </a>
                        )}

                        {contact.primaryPhone && (
                          <a
                            href={`tel:${contact.primaryPhone}`}
                            className="p-2 rounded-lg border flex items-center justify-between gap-2 transition-all hover:brightness-105 active:scale-98 group"
                            style={{
                              backgroundColor: t.cardBg,
                              borderColor: t.border,
                            }}
                          >
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-md bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                                <Phone className="w-3 h-3" />
                              </div>
                              <div className="text-left">
                                <div className="text-[10px] font-medium" style={{ color: t.muted }}>
                                  24/7 Helpline
                                </div>
                                <div className="text-xs font-bold font-mono" style={{ color: t.text }}>
                                  {contact.displayPhone || contact.primaryPhone}
                                </div>
                              </div>
                            </div>
                            <ArrowRight className="w-3 h-3 opacity-40 group-hover:opacity-80 transition-opacity" />
                          </a>
                        )}

                        {contact.email && (
                          <a
                            href={`mailto:${contact.email}`}
                            className="p-2 rounded-lg border flex items-center justify-between gap-2 transition-all hover:brightness-105 active:scale-98 group"
                            style={{
                              backgroundColor: t.cardBg,
                              borderColor: t.border,
                            }}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <div className="w-6 h-6 rounded-md bg-purple-500/10 text-purple-500 flex items-center justify-center shrink-0">
                                <Mail className="w-3 h-3" />
                              </div>
                              <div className="text-left min-w-0">
                                <div className="text-[10px] font-medium" style={{ color: t.muted }}>
                                  Email
                                </div>
                                <div className="text-xs font-semibold truncate" style={{ color: t.text }}>
                                  {contact.email}
                                </div>
                              </div>
                            </div>
                            <ExternalLink className="w-3 h-3 opacity-40 group-hover:opacity-80 transition-opacity shrink-0" />
                          </a>
                        )}

                        {contact.address && (
                          <div
                            className="p-2 rounded-lg border flex items-start gap-2"
                            style={{
                              backgroundColor: t.cardBg,
                              borderColor: t.border,
                            }}
                          >
                            <div className="w-6 h-6 rounded-md bg-rose-500/10 text-rose-500 flex items-center justify-center shrink-0 mt-0.5">
                              <MapPin className="w-3 h-3" />
                            </div>
                            <div className="text-left text-xs min-w-0">
                              <div className="text-[10px] font-medium" style={{ color: t.muted }}>
                                Office Address
                              </div>
                              <div className="text-[11px] leading-snug mt-0.5" style={{ color: t.text }}>
                                {contact.address}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
