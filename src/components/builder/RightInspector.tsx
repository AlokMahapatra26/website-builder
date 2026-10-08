import React, { useState } from 'react';
import { useBuilderStore } from '../../store/useBuilderStore';
import { HeroSlide, Vehicle, GalleryItem, TeamMember, SocialLink, NavLink, NavbarConfig, TestimonialItem, FaqItem, ContactFormConfig, FormFieldItem, FeaturesConfig, FeatureItem } from '../../types/config';
import { SocialIcon, AVAILABLE_SOCIAL_ICONS } from '../widgets/SocialIcon';
import {
  Sliders,
  Plus,
  Trash2,
  Image as ImageIcon,
  Sparkles,
  Phone,
  Car,
  Compass,
  Star,
  Quote,
  HelpCircle,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Menu,
  Zap,
  Layers,
  ShieldCheck,
  Globe,
  Cpu,
  BarChart,
  Smartphone,
  Clock,
  CheckCircle,
  Heart,
  Settings,
  Lock,
} from 'lucide-react';
import { FEATURE_ICON_MAP } from '../widgets/FeaturesWidget';

export const RightInspector: React.FC = () => {
  const { config, selectedWidgetId, updateBrand, updateContact, updateSocialLinks } = useBuilderStore();
  const [expandedSlideIndex, setExpandedSlideIndex] = useState<number | null>(0);
  const [expandedTestimonialIndex, setExpandedTestimonialIndex] = useState<number | null>(0);
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(0);
  const [expandedFieldIndex, setExpandedFieldIndex] = useState<number | null>(null);
  const [expandedFeatureIndex, setExpandedFeatureIndex] = useState<number | null>(0);
  const [iconPickerOpenIndex, setIconPickerOpenIndex] = useState<number | null>(null);

  const selectedWidget = config.activeWidgets.find((w) => w.id === selectedWidgetId);

  if (!selectedWidget) {
    return (
      <aside className="w-80 sm:w-88 bg-white border-l border-[#d8d8d8] p-4 flex flex-col justify-center items-center text-center text-[#898989] text-xs shrink-0 select-none shadow-[-1px_0_2px_rgba(0,0,0,0.02)]">
        <Sliders className="w-7 h-7 mb-2 opacity-30 text-[#080808]" />
        <p className="font-semibold text-[#080808] mb-1">Select a Section</p>
        <p className="max-w-[200px] text-[#5a5a5a]">Click any section in the left sidebar to edit its full properties.</p>
      </aside>
    );
  }

  // --- NAVBAR HELPERS ---
  const navbarConfig: NavbarConfig = config.navbar || {
    sticky: true,
    showLogo: true,
    ctaText: 'Book Ride',
    ctaAction: 'booking',
    links: [
      { label: 'Rides', href: '#booking' },
      { label: 'Tours', href: '#tours' },
      { label: 'Reviews', href: '#reviews' },
      { label: 'Gallery', href: '#gallery' },
      { label: 'Contact', href: '#contact' },
    ],
  };

  const updateNavbarSettings = (patch: Partial<NavbarConfig>) => {
    useBuilderStore.setState((s) => ({
      config: {
        ...s.config,
        navbar: {
          ...(s.config.navbar || navbarConfig),
          ...patch,
        },
      },
    }));
  };

  const updateNavLink = (index: number, patch: Partial<NavLink>) => {
    const updatedLinks = [...navbarConfig.links];
    updatedLinks[index] = { ...updatedLinks[index], ...patch };
    updateNavbarSettings({ links: updatedLinks });
  };

  const addNavLink = () => {
    const newLink: NavLink = { label: 'New Link', href: '#section' };
    updateNavbarSettings({ links: [...navbarConfig.links, newLink] });
  };

  const removeNavLink = (index: number) => {
    const updatedLinks = navbarConfig.links.filter((_, i) => i !== index);
    updateNavbarSettings({ links: updatedLinks });
  };

  // --- SLIDER HELPERS ---
  const updateSliderSettings = (patch: Record<string, any>) => {
    useBuilderStore.setState((s) => ({
      config: {
        ...s.config,
        heroSlider: {
          ...s.config.heroSlider,
          settings: { ...s.config.heroSlider.settings, ...patch },
        },
      },
    }));
  };

  const updateSlide = (index: number, patch: Partial<HeroSlide>) => {
    const updated = [...config.heroSlider.slides];
    updated[index] = { ...updated[index], ...patch };
    useBuilderStore.setState((s) => ({
      config: {
        ...s.config,
        heroSlider: { ...s.config.heroSlider, slides: updated },
      },
    }));
  };

  const addSlide = () => {
    const newSlide: HeroSlide = {
      imageUrl: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1200&auto=format&fit=crop&q=80',
      badge: 'Special Offer',
      title: 'New Luxury Fleet & Ride',
      subtitle: 'Comfortable, sanitized air-conditioned rides with verified chauffeurs.',
      btnText: 'Book Now',
      btnAction: 'booking',
    };
    useBuilderStore.setState((s) => ({
      config: {
        ...s.config,
        heroSlider: {
          ...s.config.heroSlider,
          slides: [...s.config.heroSlider.slides, newSlide],
        },
      },
    }));
    setExpandedSlideIndex(config.heroSlider.slides.length);
  };

  const removeSlide = (index: number) => {
    if (config.heroSlider.slides.length <= 1) {
      alert('Slider must have at least one slide.');
      return;
    }
    const updated = config.heroSlider.slides.filter((_, i) => i !== index);
    useBuilderStore.setState((s) => ({
      config: {
        ...s.config,
        heroSlider: { ...s.config.heroSlider, slides: updated },
      },
    }));
  };

  // --- SOCIAL LINKS HELPERS ---
  const socialLinks = config.socialLinks || [];

  const handleAddSocialLink = () => {
    const newLink: SocialLink = {
      type: 'website',
      label: 'Official Website',
      subtitle: '',
      url: 'https://',
    };
    updateSocialLinks([...socialLinks, newLink]);
  };

  const handleUpdateSocialLink = (index: number, patch: Partial<SocialLink>) => {
    const updated = [...socialLinks];
    updated[index] = { ...updated[index], ...patch };
    updateSocialLinks(updated);
  };

  const handleRemoveSocialLink = (index: number) => {
    const updated = socialLinks.filter((_, i) => i !== index);
    updateSocialLinks(updated);
  };

  const handleMoveSocialLink = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= socialLinks.length) return;
    const updated = [...socialLinks];
    const [moved] = updated.splice(index, 1);
    updated.splice(targetIndex, 0, moved);
    updateSocialLinks(updated);
  };

  // --- CONTACT FORM HELPERS ---
  const defaultContactFields: FormFieldItem[] = [
    { id: 'f-name', label: 'Full Name', type: 'text', placeholder: 'e.g. John Doe', required: true, halfWidth: true },
    { id: 'f-phone', label: 'Phone / WhatsApp', type: 'tel', placeholder: '+1 (555) 000-0000', required: true, halfWidth: true },
    { id: 'f-msg', label: 'Message / Notes', type: 'textarea', placeholder: 'Share your travel requirements or questions...', required: false, halfWidth: false },
  ];

  const contactFormConfig: ContactFormConfig = config.contactForm || {
    badge: 'Quick Enquiry',
    title: 'Get in Touch',
    subtitle: 'Send an enquiry and we will respond immediately on WhatsApp.',
    responseTimeText: 'Instant WhatsApp reply',
    submitButtonText: 'Send Enquiry via WhatsApp',
    showContactInfoCard: false,
    directWhatsApp: true,
    privacyText: 'Your details are strictly confidential.',
    fields: defaultContactFields,
    topics: [],
    quickPrompts: [],
  };

  const updateContactFormSettings = (patch: Partial<ContactFormConfig>) => {
    useBuilderStore.setState((s) => ({
      config: {
        ...s.config,
        contactForm: {
          ...(s.config.contactForm || contactFormConfig),
          ...patch,
        },
      },
    }));
  };

  const currentFormFields = contactFormConfig.fields && contactFormConfig.fields.length > 0
    ? contactFormConfig.fields
    : defaultContactFields;

  const updateFormField = (index: number, patch: Partial<FormFieldItem>) => {
    const updated = [...currentFormFields];
    updated[index] = { ...updated[index], ...patch };
    updateContactFormSettings({ fields: updated });
  };

  const addFormField = (preset?: Partial<FormFieldItem>) => {
    const newField: FormFieldItem = {
      id: `field-${Date.now().toString(36)}`,
      label: preset?.label || 'New Field',
      type: preset?.type || 'text',
      placeholder: preset?.placeholder || '',
      required: preset?.required ?? false,
      halfWidth: preset?.halfWidth ?? false,
      options: preset?.options,
    };
    const updated = [...currentFormFields, newField];
    updateContactFormSettings({ fields: updated });
    setExpandedFieldIndex(updated.length - 1);
  };

  const removeFormField = (index: number) => {
    if (currentFormFields.length <= 1) {
      alert('Form must have at least one field.');
      return;
    }
    const updated = currentFormFields.filter((_, i) => i !== index);
    updateContactFormSettings({ fields: updated });
    if (expandedFieldIndex === index) setExpandedFieldIndex(null);
  };

  const moveFormField = (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= currentFormFields.length) return;
    const updated = [...currentFormFields];
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;
    updateContactFormSettings({ fields: updated });
    setExpandedFieldIndex(targetIdx);
  };

  // --- FEATURES HELPERS ---
  const defaultFeaturesConfig: FeaturesConfig = {
    badge: 'Features & Capabilities',
    title: 'Engineered for Scale & Reliability',
    subtitle: 'Everything you need to deliver high-quality digital experiences with zero friction.',
    columns: 3,
    align: 'center',
    cardStyle: 'bordered',
    items: [
      {
        id: 'feat-1',
        icon: 'Zap',
        title: 'Ultra-Fast Performance',
        description: 'Optimized for instant page loads and seamless real-time interactions across all devices.',
        badge: 'Fast',
        linkText: 'Explore performance',
        linkUrl: '#',
      },
      {
        id: 'feat-2',
        icon: 'ShieldCheck',
        title: 'Enterprise Security',
        description: 'Built-in protection, end-to-end encryption, and rigorous safety standards for total peace of mind.',
        linkText: 'Learn about security',
        linkUrl: '#',
      },
      {
        id: 'feat-3',
        icon: 'Layers',
        title: 'Modular & Scalable',
        description: 'Easily customize, rearrange, and scale your sections with flexible modular components.',
        badge: 'Flexible',
        linkText: 'View architecture',
        linkUrl: '#',
      },
    ],
  };

  const featuresConfig: FeaturesConfig = config.features || defaultFeaturesConfig;

  const updateFeaturesSettings = (patch: Partial<FeaturesConfig>) => {
    useBuilderStore.setState((s) => ({
      config: {
        ...s.config,
        features: {
          ...(s.config.features || defaultFeaturesConfig),
          ...patch,
        },
      },
    }));
  };

  const updateFeatureItem = (index: number, patch: Partial<FeatureItem>) => {
    const updated = [...(featuresConfig.items || [])];
    updated[index] = { ...updated[index], ...patch };
    updateFeaturesSettings({ items: updated });
  };

  const addFeatureItem = () => {
    const newItem: FeatureItem = {
      id: `feat-${Date.now().toString(36)}`,
      icon: 'Zap',
      title: 'New Feature',
      description: 'Describe the key value or capability offered here.',
      linkText: 'Learn more',
      linkUrl: '#',
    };
    const updated = [...(featuresConfig.items || []), newItem];
    updateFeaturesSettings({ items: updated });
    setExpandedFeatureIndex(updated.length - 1);
  };

  const removeFeatureItem = (index: number) => {
    if ((featuresConfig.items || []).length <= 1) {
      alert('Must have at least one feature.');
      return;
    }
    const updated = featuresConfig.items.filter((_, i) => i !== index);
    updateFeaturesSettings({ items: updated });
    if (expandedFeatureIndex === index) setExpandedFeatureIndex(null);
  };

  const moveFeatureItem = (index: number, direction: 'up' | 'down') => {
    const items = featuresConfig.items || [];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= items.length) return;
    const updated = [...items];
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;
    updateFeaturesSettings({ items: updated });
    setExpandedFeatureIndex(targetIdx);
  };

  return (
    <aside className="w-80 sm:w-88 bg-white border-l border-[#d8d8d8] flex flex-col h-full select-none z-20 shrink-0 shadow-[-1px_0_2px_rgba(0,0,0,0.02)]">
      {/* Header */}
      <div className="p-3 border-b border-[#d8d8d8] flex items-center justify-between bg-[#f5f5f5]">
        <div>
          <span className="text-[10px] uppercase font-medium tracking-[0.06em] text-[#5a5a5a]">Property Inspector</span>
          <h3 className="text-xs font-semibold text-[#080808] capitalize">{selectedWidget.type.replace('-', ' ')}</h3>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded-[3px] bg-white border border-[#d8d8d8] text-[#5a5a5a] font-mono font-medium">
          {selectedWidget.id}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5 text-xs scrollbar-thin">
        {/* ========================================================================= */}
        {/* NAVBAR INSPECTOR */}
        {/* ========================================================================= */}
        {selectedWidget.type === 'navbar' && (
          <div className="space-y-3">
            {/* Header / Layout Settings */}
            <div className="space-y-2.5 bg-white p-3 rounded-[8px] border border-[#d8d8d8] shadow-2xs">
              <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#080808] block">Header Options</span>

              <div className="flex items-center justify-between pt-1">
                <div>
                  <span className="text-[#363636] font-medium block text-xs">Sticky Navigation</span>
                  <span className="text-[11px] text-[#898989]">Fix navbar to top while scrolling</span>
                </div>
                <input
                  type="checkbox"
                  checked={navbarConfig.sticky ?? true}
                  onChange={(e) => updateNavbarSettings({ sticky: e.target.checked })}
                  className="w-4 h-4 accent-[#080808] cursor-pointer rounded-[2px]"
                />
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-[#f0f0f0]">
                <div>
                  <span className="text-[#363636] font-medium block text-xs">Show Brand Logo</span>
                  <span className="text-[11px] text-[#898989]">Display brand icon or company name</span>
                </div>
                <input
                  type="checkbox"
                  checked={navbarConfig.showLogo ?? true}
                  onChange={(e) => updateNavbarSettings({ showLogo: e.target.checked })}
                  className="w-4 h-4 accent-[#080808] cursor-pointer rounded-[2px]"
                />
              </div>
            </div>

            {/* CTA Button Settings */}
            <div className="space-y-2.5 bg-white p-3 rounded-[8px] border border-[#d8d8d8] shadow-2xs">
              <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#080808] block">Header Action Button</span>

              <div>
                <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Button Label</label>
                <input
                  type="text"
                  value={navbarConfig.ctaText}
                  onChange={(e) => updateNavbarSettings({ ctaText: e.target.value })}
                  placeholder="e.g. Book Ride"
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] placeholder-[#898989] focus:outline-none focus:border-[#080808] transition-colors"
                />
              </div>

              <div>
                <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Click Behavior</label>
                <select
                  value={navbarConfig.ctaAction}
                  onChange={(e) => updateNavbarSettings({ ctaAction: e.target.value as any })}
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808] cursor-pointer transition-colors"
                >
                  <option value="booking">Scroll to Booking Form</option>
                  <option value="whatsapp">Open WhatsApp Chat</option>
                  <option value="call">Call Phone Helpline</option>
                </select>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="space-y-2.5 bg-white p-3 rounded-[8px] border border-[#d8d8d8] shadow-2xs">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#080808] block">Navigation Menu Links</span>
                  <span className="text-[11px] text-[#898989] block">Links appear in header & mobile drawer</span>
                </div>
                <button
                  type="button"
                  onClick={addNavLink}
                  className="px-2 py-1 bg-white border border-[#d8d8d8] rounded-[4px] text-[11px] font-medium text-[#363636] hover:text-[#080808] hover:bg-[#f5f5f5] flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <Plus className="w-3 h-3" /> Add Link
                </button>
              </div>

              <div className="space-y-2 pt-1">
                {navbarConfig.links.map((link, idx) => (
                  <div key={idx} className="bg-[#fbfbfb] p-2.5 rounded-[6px] border border-[#d8d8d8] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-medium font-mono text-[#898989]">#{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => removeNavLink(idx)}
                        disabled={navbarConfig.links.length <= 1}
                        className="p-1 text-[#898989] hover:text-[#ff3b30] hover:bg-rose-50 rounded-[4px] disabled:opacity-30 disabled:hover:text-[#898989] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[10px] text-[#5a5a5a] font-medium block mb-0.5">Label</label>
                        <input
                          type="text"
                          value={link.label}
                          onChange={(e) => updateNavLink(idx, { label: e.target.value })}
                          placeholder="e.g. Rides"
                          className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-[#5a5a5a] font-medium block mb-0.5">Target (URL / ID)</label>
                        <input
                          type="text"
                          value={link.href}
                          onChange={(e) => updateNavLink(idx, { href: e.target.value })}
                          placeholder="#booking"
                          className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-xs text-[#080808] font-mono focus:outline-none focus:border-[#080808]"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* HERO SLIDER INSPECTOR (FULL CONFIGURATION) */}
        {/* ========================================================================= */}
        {selectedWidget.type === 'hero-slider' && (
          <div className="space-y-3">
            {/* Header Titles & Toggle */}
            <div className="space-y-2.5 bg-white p-3 rounded-[8px] border border-[#d8d8d8] shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#080808]">Section Header</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-[#898989]">Show Header</span>
                  <input
                    type="checkbox"
                    checked={config.heroSlider.settings.showHeading ?? true}
                    onChange={(e) => updateSliderSettings({ showHeading: e.target.checked })}
                    className="w-4 h-4 accent-[#080808] cursor-pointer rounded-[2px]"
                  />
                </div>
              </div>

              {(config.heroSlider.settings.showHeading ?? true) && (
                <>
                  <div>
                    <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Section Title</label>
                    <input
                      type="text"
                      value={config.heroSlider.title}
                      onChange={(e) =>
                        useBuilderStore.setState((s) => ({
                          config: {
                            ...s.config,
                            heroSlider: { ...s.config.heroSlider, title: e.target.value },
                          },
                        }))
                      }
                      placeholder="e.g. Special Highlights"
                      className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Subtitle</label>
                    <input
                      type="text"
                      value={config.heroSlider.subtitle}
                      onChange={(e) =>
                        useBuilderStore.setState((s) => ({
                          config: {
                            ...s.config,
                            heroSlider: { ...s.config.heroSlider, subtitle: e.target.value },
                          },
                        }))
                      }
                      placeholder="e.g. Featured tours & premium rides"
                      className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      useBuilderStore.setState((s) => ({
                        config: {
                          ...s.config,
                          heroSlider: {
                            ...s.config.heroSlider,
                            title: '',
                            subtitle: '',
                            settings: { ...s.config.heroSlider.settings, showHeading: false },
                          },
                        },
                      }));
                    }}
                    className="w-full py-1.5 text-[11px] font-medium text-[#5a5a5a] hover:text-[#ff3b30] bg-white hover:bg-rose-50 border border-[#d8d8d8] rounded-[4px] transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Remove Header Text</span>
                  </button>
                </>
              )}
            </div>

            {/* Slider Playback & Layout Controls */}
            <div className="space-y-2.5 bg-white p-3 rounded-[8px] border border-[#d8d8d8] shadow-2xs">
              <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#080808] block">Playback & Layout</span>

              {/* Full Width Edge-to-Edge Toggle */}
              <div className="flex items-center justify-between p-2 rounded-[6px] bg-[#fbfbfb] border border-[#d8d8d8]">
                <div>
                  <span className="text-[#080808] font-medium block text-xs">Full Width (Edge-to-Edge)</span>
                  <span className="text-[10px] text-[#898989] block">Stretch banner across full screen width</span>
                </div>
                <input
                  type="checkbox"
                  checked={Boolean(config.heroSlider.settings.fullWidth)}
                  onChange={(e) => updateSliderSettings({ fullWidth: e.target.checked })}
                  className="w-4 h-4 accent-[#080808] cursor-pointer rounded-[2px]"
                />
              </div>

              {/* Height Selector */}
              <div>
                <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Banner Height</label>
                <div className="grid grid-cols-3 gap-1">
                  {(['compact', 'standard', 'tall'] as const).map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => updateSliderSettings({ height: h })}
                      className={`py-1 text-xs rounded-[4px] border font-medium capitalize transition-all cursor-pointer ${
                        (config.heroSlider.settings.height || 'standard') === h
                          ? 'bg-[#080808] text-white border-[#080808] shadow-2xs'
                          : 'bg-white text-[#5a5a5a] border-[#d8d8d8] hover:bg-[#f5f5f5] hover:text-[#080808]'
                      }`}
                    >
                      {h}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs text-[#363636] font-medium">Autoplay Slides</span>
                <input
                  type="checkbox"
                  checked={config.heroSlider.settings.autoPlay}
                  onChange={(e) => updateSliderSettings({ autoPlay: e.target.checked })}
                  className="w-4 h-4 accent-[#080808] cursor-pointer rounded-[2px]"
                />
              </div>

              <div>
                <div className="flex justify-between text-[#5a5a5a] text-[11px] mb-1">
                  <span>Slide Duration</span>
                  <span className="font-mono text-[#080808] font-medium">{config.heroSlider.settings.interval}s</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="10"
                  value={config.heroSlider.settings.interval || 4}
                  onChange={(e) => updateSliderSettings({ interval: Number(e.target.value) })}
                  className="w-full accent-[#080808] cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[#f0f0f0]">
                <div>
                  <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Arrows</label>
                  <select
                    value={config.heroSlider.settings.arrows ? 'true' : 'false'}
                    onChange={(e) => updateSliderSettings({ arrows: e.target.value === 'true' })}
                    className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-xs text-[#080808] cursor-pointer"
                  >
                    <option value="true">Enabled</option>
                    <option value="false">Hidden</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Dots</label>
                  <select
                    value={config.heroSlider.settings.dots ? 'true' : 'false'}
                    onChange={(e) => updateSliderSettings({ dots: e.target.value === 'true' })}
                    className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-xs text-[#080808] cursor-pointer"
                  >
                    <option value="true">Enabled</option>
                    <option value="false">Hidden</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Individual Slides List */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#080808]">
                  Slides Manager ({config.heroSlider.slides.length})
                </span>
                <button
                  type="button"
                  onClick={addSlide}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-[4px] bg-[#080808] text-white font-medium text-xs hover:bg-[#202020] transition-colors cursor-pointer shadow-xs"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Slide</span>
                </button>
              </div>

              {config.heroSlider.slides.map((slide, idx) => {
                const isExpanded = expandedSlideIndex === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white border border-[#d8d8d8] rounded-[8px] overflow-hidden shadow-2xs transition-all"
                  >
                    {/* Collapsible Header */}
                    <div
                      onClick={() => setExpandedSlideIndex(isExpanded ? null : idx)}
                      className="p-2.5 bg-[#fbfbfb] hover:bg-[#f5f5f5] cursor-pointer flex items-center justify-between border-b border-[#d8d8d8]"
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        <span className="w-5 h-5 rounded-[3px] bg-white border border-[#d8d8d8] flex items-center justify-center font-mono font-medium text-[10px] text-[#080808]">
                          {idx + 1}
                        </span>
                        <span className="font-medium text-[#080808] truncate text-[11px]">
                          {slide.title || `Slide #${idx + 1}`}
                        </span>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeSlide(idx);
                          }}
                          className="p-1 text-[#898989] hover:text-[#ff3b30] hover:bg-rose-50 rounded-[4px] transition-colors"
                          title="Delete Slide"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5 text-[#5a5a5a]" /> : <ChevronDown className="w-3.5 h-3.5 text-[#5a5a5a]" />}
                      </div>
                    </div>

                    {/* Slide Fields */}
                    {isExpanded && (
                      <div className="p-3 space-y-2.5 bg-white">
                        <div>
                          <label className="text-[10px] uppercase font-medium tracking-[0.05em] text-[#5a5a5a] block mb-1">Badge Tag</label>
                          <input
                            type="text"
                            value={slide.badge}
                            onChange={(e) => updateSlide(idx, { badge: e.target.value })}
                            placeholder="e.g. Executive Chauffeur"
                            className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1 text-[#080808] text-xs focus:outline-none focus:border-[#080808]"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] uppercase font-medium tracking-[0.05em] text-[#5a5a5a] block mb-1">Headline Title</label>
                          <input
                            type="text"
                            value={slide.title}
                            onChange={(e) => updateSlide(idx, { title: e.target.value })}
                            placeholder="Slide Title"
                            className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1 text-[#080808] text-xs focus:outline-none focus:border-[#080808]"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] uppercase font-medium tracking-[0.05em] text-[#5a5a5a] block mb-1">Subtitle / Description</label>
                          <textarea
                            rows={2}
                            value={slide.subtitle}
                            onChange={(e) => updateSlide(idx, { subtitle: e.target.value })}
                            placeholder="Description"
                            className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1 text-[#080808] text-xs focus:outline-none focus:border-[#080808] resize-none"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] uppercase font-medium tracking-[0.05em] text-[#5a5a5a] block mb-1">Image URL</label>
                          <input
                            type="text"
                            value={slide.imageUrl}
                            onChange={(e) => updateSlide(idx, { imageUrl: e.target.value })}
                            placeholder="https://..."
                            className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1 text-[#080808] text-[10px] font-mono focus:outline-none focus:border-[#080808]"
                          />
                        </div>

                        {/* CTA Button Controls */}
                        <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[#f0f0f0]">
                          <div>
                            <label className="text-[10px] uppercase font-medium tracking-[0.05em] text-[#5a5a5a] block mb-1">Button Text</label>
                            <input
                              type="text"
                              value={slide.btnText}
                              onChange={(e) => updateSlide(idx, { btnText: e.target.value })}
                              className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-[#080808] text-xs focus:outline-none focus:border-[#080808]"
                            />
                          </div>

                          <div>
                            <label className="text-[10px] uppercase font-medium tracking-[0.05em] text-[#5a5a5a] block mb-1">Button Action</label>
                            <select
                              value={slide.btnAction}
                              onChange={(e) => updateSlide(idx, { btnAction: e.target.value as any })}
                              className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-[#080808] text-xs focus:outline-none focus:border-[#080808] cursor-pointer"
                            >
                              <option value="booking">Open Booking</option>
                              <option value="whatsapp">Chat WhatsApp</option>
                              <option value="call">Direct Call</option>
                              <option value="custom">Custom URL</option>
                            </select>
                          </div>
                        </div>

                        {slide.btnAction === 'custom' && (
                          <div>
                            <label className="text-[10px] uppercase font-medium tracking-[0.05em] text-[#5a5a5a] block mb-1">Custom Link URL</label>
                            <input
                              type="text"
                              value={slide.customUrl || ''}
                              onChange={(e) => updateSlide(idx, { customUrl: e.target.value })}
                              placeholder="https://..."
                              className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1 text-[#080808] text-xs font-mono focus:outline-none focus:border-[#080808]"
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* HERO HEADER INSPECTOR */}
        {/* ========================================================================= */}
        {selectedWidget.type === 'hero-header' && (
          <div className="bg-white p-3 rounded-[8px] border border-[#d8d8d8] shadow-2xs space-y-3">
            <div>
              <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Display Title / Name</label>
              <input
                type="text"
                value={config.brand.name}
                onChange={(e) => updateBrand({ name: e.target.value })}
                className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
              />
            </div>

            <div>
              <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Tagline</label>
              <textarea
                rows={3}
                value={config.brand.tagline}
                onChange={(e) => updateBrand({ tagline: e.target.value })}
                className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808] resize-none"
              />
            </div>

            <div>
              <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">City / Region</label>
              <input
                type="text"
                value={config.brand.locationText}
                onChange={(e) => updateBrand({ locationText: e.target.value })}
                className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
              />
            </div>

            <div>
              <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Badge Text</label>
              <input
                type="text"
                value={config.brand.badge}
                onChange={(e) => updateBrand({ badge: e.target.value })}
                className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
              />
            </div>

            {/* Logo Shape & Geometry */}
            <div className="pt-2 border-t border-[#ececec] space-y-2.5">
              <div>
                <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1.5">
                  Logo Shape
                </label>
                <div className="grid grid-cols-4 gap-1 p-0.5 bg-[#f5f5f5] rounded-[4px] border border-[#d8d8d8]">
                  {[
                    { id: 'circle', label: 'Circle', radius: '50%' },
                    { id: 'squircle', label: 'Squircle', radius: '28%' },
                    { id: 'rounded', label: 'Rounded', radius: '16px' },
                    { id: 'square', label: 'Square', radius: '0px' },
                  ].map((shape) => {
                    const isSelected =
                      config.brand.logoShape === shape.id ||
                      (shape.id === 'circle' && (!config.brand.logoShape || config.brand.logoShape === 'circle'));
                    return (
                      <button
                        key={shape.id}
                        type="button"
                        onClick={() =>
                          updateBrand({
                            logoShape: shape.id as any,
                            logoRadius: shape.radius,
                          })
                        }
                        className={`py-1.5 px-1 text-[11px] font-medium rounded-[3px] text-center transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-white text-[#080808] border border-[#d8d8d8] shadow-2xs font-semibold'
                            : 'text-[#5a5a5a] hover:text-[#080808]'
                        }`}
                      >
                        {shape.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Border Radius Slider */}
              <div>
                <div className="flex items-center justify-between text-[#363636] mb-1">
                  <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a]">
                    Logo Border Radius
                  </label>
                  <span className="font-mono text-[10px] font-medium px-1.5 py-0.5 bg-[#f5f5f5] border border-[#d8d8d8] rounded-[3px] text-[#080808]">
                    {config.brand.logoRadius || (config.brand.logoShape === 'square' ? '0px' : config.brand.logoShape === 'squircle' ? '28%' : config.brand.logoShape === 'rounded' ? '16px' : '50%')}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="48"
                  value={
                    config.brand.logoRadius?.endsWith('%')
                      ? 48
                      : parseInt(config.brand.logoRadius || (config.brand.logoShape === 'square' ? '0' : config.brand.logoShape === 'rounded' ? '16' : '48'), 10) || 0
                  }
                  onChange={(e) =>
                    updateBrand({
                      logoShape: Number(e.target.value) === 0 ? 'square' : Number(e.target.value) >= 44 ? 'circle' : 'custom',
                      logoRadius: Number(e.target.value) >= 44 ? '50%' : `${e.target.value}px`,
                    })
                  }
                  className="w-full accent-[#080808] cursor-pointer"
                />
              </div>

              {/* Logo Size & Border Width */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">
                    Logo Size
                  </label>
                  <select
                    value={config.brand.logoSize ?? 80}
                    onChange={(e) => updateBrand({ logoSize: Number(e.target.value) })}
                    className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1.5 text-xs text-[#080808] cursor-pointer focus:outline-none focus:border-[#080808]"
                  >
                    <option value={64}>Compact (64px)</option>
                    <option value={80}>Standard (80px)</option>
                    <option value={96}>Large (96px)</option>
                    <option value={112}>Extra Large (112px)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">
                    Border Width
                  </label>
                  <select
                    value={config.brand.logoBorderWidth ?? 2}
                    onChange={(e) => updateBrand({ logoBorderWidth: Number(e.target.value) })}
                    className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1.5 text-xs text-[#080808] cursor-pointer focus:outline-none focus:border-[#080808]"
                  >
                    <option value={0}>None (0px)</option>
                    <option value={1}>Thin (1px)</option>
                    <option value={2}>Standard (2px)</option>
                    <option value={4}>Thick (4px)</option>
                  </select>
                </div>
              </div>

              {/* Glow & Alignment */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">
                    Logo Glow
                  </label>
                  <button
                    type="button"
                    onClick={() => updateBrand({ logoGlow: !config.brand.logoGlow })}
                    className={`w-full py-1.5 px-2 text-xs font-medium rounded-[4px] border transition-all cursor-pointer ${
                      config.brand.logoGlow
                        ? 'bg-[#080808] text-white border-[#080808]'
                        : 'bg-white text-[#5a5a5a] border-[#d8d8d8]'
                    }`}
                  >
                    {config.brand.logoGlow ? 'Glow On' : 'No Glow'}
                  </button>
                </div>

                <div>
                  <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">
                    Text Alignment
                  </label>
                  <div className="grid grid-cols-3 gap-1 p-0.5 bg-[#f5f5f5] rounded-[4px] border border-[#d8d8d8]">
                    <button
                      type="button"
                      onClick={() => updateBrand({ alignment: 'left' })}
                      className={`py-1 text-[11px] font-medium rounded-[3px] text-center transition-all cursor-pointer ${
                        config.brand.alignment === 'left'
                          ? 'bg-white text-[#080808] shadow-2xs font-semibold'
                          : 'text-[#5a5a5a] hover:text-[#080808]'
                      }`}
                    >
                      Left
                    </button>
                    <button
                      type="button"
                      onClick={() => updateBrand({ alignment: 'center' })}
                      className={`py-1 text-[11px] font-medium rounded-[3px] text-center transition-all cursor-pointer ${
                        (config.brand.alignment ?? 'center') === 'center'
                          ? 'bg-white text-[#080808] shadow-2xs font-semibold'
                          : 'text-[#5a5a5a] hover:text-[#080808]'
                      }`}
                    >
                      Center
                    </button>
                    <button
                      type="button"
                      onClick={() => updateBrand({ alignment: 'right' })}
                      className={`py-1 text-[11px] font-medium rounded-[3px] text-center transition-all cursor-pointer ${
                        config.brand.alignment === 'right'
                          ? 'bg-white text-[#080808] shadow-2xs font-semibold'
                          : 'text-[#5a5a5a] hover:text-[#080808]'
                      }`}
                    >
                      Right
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Logo Image URL</label>
              <input
                type="text"
                value={config.brand.logoUrl}
                onChange={(e) => updateBrand({ logoUrl: e.target.value })}
                placeholder="https://..."
                className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] font-mono focus:outline-none focus:border-[#080808]"
              />
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* QUICK CONTACT ACTIONS INSPECTOR */}
        {/* ========================================================================= */}
        {selectedWidget.type === 'quick-actions' && (
          <div className="bg-white p-3 rounded-[8px] border border-[#d8d8d8] shadow-2xs space-y-3">
            <div>
              <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Primary Call Phone</label>
              <input
                type="text"
                value={config.contact.primaryPhone}
                onChange={(e) => updateContact({ primaryPhone: e.target.value })}
                className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] font-mono focus:outline-none focus:border-[#080808]"
              />
            </div>

            <div>
              <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Display Call Number</label>
              <input
                type="text"
                value={config.contact.displayPhone}
                onChange={(e) => updateContact({ displayPhone: e.target.value })}
                className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
              />
            </div>

            <div>
              <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">WhatsApp Number</label>
              <input
                type="text"
                value={config.contact.whatsappPhone}
                onChange={(e) => updateContact({ whatsappPhone: e.target.value })}
                className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] font-mono focus:outline-none focus:border-[#080808]"
              />
            </div>

            <div>
              <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Google Maps Link</label>
              <input
                type="text"
                value={config.contact.googleMapsUrl}
                onChange={(e) => updateContact({ googleMapsUrl: e.target.value })}
                className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] font-mono focus:outline-none focus:border-[#080808]"
              />
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAXI BOOKING INSPECTOR */}
        {/* ========================================================================= */}
        {selectedWidget.type === 'taxi-booking' && (
          <div className="bg-white p-3 rounded-[8px] border border-[#d8d8d8] shadow-2xs space-y-3">
            {/* Vehicles Manager */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#080808]">
                  Fleet Vehicles ({config.vehicles.length})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const newVeh: Vehicle = {
                      id: `v-${Date.now().toString().slice(-4)}`,
                      name: 'Luxury SUV',
                      capacity: '6 Seater',
                      luggage: '4 Bags',
                      pricePerKm: '₹24/km',
                    };
                    useBuilderStore.setState((s) => ({
                      config: { ...s.config, vehicles: [...s.config.vehicles, newVeh] },
                    }));
                  }}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-[4px] bg-[#080808] text-white font-medium text-xs hover:bg-[#202020] transition-colors cursor-pointer shadow-xs"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Car</span>
                </button>
              </div>

              {config.vehicles.map((veh, idx) => (
                <div key={veh.id} className="p-2.5 rounded-[6px] bg-[#fbfbfb] border border-[#d8d8d8] space-y-2">
                  <div className="flex justify-between items-center gap-2">
                    <input
                      type="text"
                      value={veh.name}
                      onChange={(e) => {
                        const newVehs = [...config.vehicles];
                        newVehs[idx].name = e.target.value;
                        useBuilderStore.setState((s) => ({
                          config: { ...s.config, vehicles: newVehs },
                        }));
                      }}
                      className="font-medium text-[#080808] bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-xs flex-1 focus:outline-none focus:border-[#080808]"
                    />

                    <input
                      type="text"
                      value={veh.pricePerKm || ''}
                      onChange={(e) => {
                        const newVehs = [...config.vehicles];
                        newVehs[idx].pricePerKm = e.target.value;
                        useBuilderStore.setState((s) => ({
                          config: { ...s.config, vehicles: newVehs },
                        }));
                      }}
                      placeholder="₹12/km"
                      className="w-20 bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-right text-[#00d722] font-mono text-xs focus:outline-none focus:border-[#080808]"
                    />

                    <button
                      type="button"
                      onClick={() => {
                        const newVehs = config.vehicles.filter((_, i) => i !== idx);
                        useBuilderStore.setState((s) => ({
                          config: { ...s.config, vehicles: newVehs },
                        }));
                      }}
                      className="p-1 text-[#898989] hover:text-[#ff3b30] hover:bg-rose-50 rounded-[4px] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={veh.capacity}
                      onChange={(e) => {
                        const newVehs = [...config.vehicles];
                        newVehs[idx].capacity = e.target.value;
                        useBuilderStore.setState((s) => ({
                          config: { ...s.config, vehicles: newVehs },
                        }));
                      }}
                      placeholder="e.g. 4 Seater"
                      className="bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-[11px] text-[#5a5a5a] focus:outline-none focus:border-[#080808]"
                    />
                    <input
                      type="text"
                      value={veh.luggage}
                      onChange={(e) => {
                        const newVehs = [...config.vehicles];
                        newVehs[idx].luggage = e.target.value;
                        useBuilderStore.setState((s) => ({
                          config: { ...s.config, vehicles: newVehs },
                        }));
                      }}
                      placeholder="e.g. 2 Bags"
                      className="bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-[11px] text-[#5a5a5a] focus:outline-none focus:border-[#080808]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* GOOGLE REVIEWS INSPECTOR */}
        {/* ========================================================================= */}
        {selectedWidget.type === 'google-reviews' && (
          <div className="bg-white p-3 rounded-[8px] border border-[#d8d8d8] shadow-2xs space-y-3.5">
            <div>
              <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Google Maps / Review URL</label>
              <input
                type="text"
                value={config.contact.googleMapsUrl}
                onChange={(e) => updateContact({ googleMapsUrl: e.target.value })}
                placeholder="https://maps.google.com/..."
                className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] font-mono focus:outline-none focus:border-[#080808]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Overall Rating</label>
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  max="5"
                  value={config.googleReviews?.overallRating ?? 4.9}
                  onChange={(e) =>
                    useBuilderStore.setState((s) => ({
                      config: {
                        ...s.config,
                        googleReviews: {
                          overallRating: parseFloat(e.target.value) || 5.0,
                          totalReviews: s.config.googleReviews?.totalReviews ?? 486,
                          items: s.config.googleReviews?.items || [],
                        },
                      },
                    }))
                  }
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                />
              </div>

              <div>
                <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Review Count</label>
                <input
                  type="number"
                  value={config.googleReviews?.totalReviews ?? 486}
                  onChange={(e) =>
                    useBuilderStore.setState((s) => ({
                      config: {
                        ...s.config,
                        googleReviews: {
                          overallRating: s.config.googleReviews?.overallRating ?? 4.9,
                          totalReviews: parseInt(e.target.value, 10) || 0,
                          items: s.config.googleReviews?.items || [],
                        },
                      },
                    }))
                  }
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-[#ececec]">
              <span className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-2">
                Customer Testimonials ({config.googleReviews?.items?.length ?? 3})
              </span>
              <p className="text-[11px] text-[#898989] leading-relaxed">
                Automatically formats as authentic verified Google cards with interactive carousel &amp; 4-color Google trust badge.
              </p>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TESTIMONIALS SLIDER INSPECTOR */}
        {/* ========================================================================= */}
        {selectedWidget.type === 'testimonials-slider' && (
          <div className="bg-white p-3 rounded-[8px] border border-[#d8d8d8] shadow-2xs space-y-3.5">
            {/* Header Titles */}
            <div className="space-y-2">
              <div>
                <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Section Title</label>
                <input
                  type="text"
                  value={config.testimonialsSlider?.title ?? 'Customer Stories'}
                  onChange={(e) =>
                    useBuilderStore.setState((s) => ({
                      config: {
                        ...s.config,
                        testimonialsSlider: {
                          ...s.config.testimonialsSlider,
                          title: e.target.value,
                          items: s.config.testimonialsSlider?.items || [],
                        },
                      },
                    }))
                  }
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                />
              </div>

              <div>
                <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Subtitle</label>
                <input
                  type="text"
                  value={config.testimonialsSlider?.subtitle ?? 'What our clients say about their journey'}
                  onChange={(e) =>
                    useBuilderStore.setState((s) => ({
                      config: {
                        ...s.config,
                        testimonialsSlider: {
                          ...s.config.testimonialsSlider,
                          subtitle: e.target.value,
                          items: s.config.testimonialsSlider?.items || [],
                        },
                      },
                    }))
                  }
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                />
              </div>
            </div>

            {/* Slide Engine Controls */}
            <div className="pt-2 border-t border-[#ececec] space-y-2.5">
              <span className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block">
                Slide Configuration
              </span>

              {/* Slide Direction */}
              <div>
                <label className="text-[11px] font-medium text-[#363636] block mb-1">Slide Direction</label>
                <div className="grid grid-cols-2 gap-1.5 p-0.5 bg-[#f5f5f5] rounded-[4px] border border-[#d8d8d8]">
                  <button
                    type="button"
                    onClick={() =>
                      useBuilderStore.setState((s) => ({
                        config: {
                          ...s.config,
                          testimonialsSlider: {
                            ...s.config.testimonialsSlider,
                            direction: 'left',
                            items: s.config.testimonialsSlider?.items || [],
                          },
                        },
                      }))
                    }
                    className={`py-1.5 px-2 text-xs font-medium rounded-[3px] flex items-center justify-center gap-1 transition-all cursor-pointer ${
                      (config.testimonialsSlider?.direction ?? 'left') === 'left'
                        ? 'bg-white text-[#080808] shadow-2xs'
                        : 'text-[#5a5a5a] hover:text-[#080808]'
                    }`}
                  >
                    <span>Right to Left</span>
                    <ArrowLeft className="w-3 h-3" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      useBuilderStore.setState((s) => ({
                        config: {
                          ...s.config,
                          testimonialsSlider: {
                            ...s.config.testimonialsSlider,
                            direction: 'right',
                            items: s.config.testimonialsSlider?.items || [],
                          },
                        },
                      }))
                    }
                    className={`py-1.5 px-2 text-xs font-medium rounded-[3px] flex items-center justify-center gap-1 transition-all cursor-pointer ${
                      config.testimonialsSlider?.direction === 'right'
                        ? 'bg-white text-[#080808] shadow-2xs'
                        : 'text-[#5a5a5a] hover:text-[#080808]'
                    }`}
                  >
                    <span>Left to Right</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Autoplay & Interval */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-medium text-[#363636] block mb-1">Autoplay</label>
                  <button
                    type="button"
                    onClick={() =>
                      useBuilderStore.setState((s) => ({
                        config: {
                          ...s.config,
                          testimonialsSlider: {
                            ...s.config.testimonialsSlider,
                            autoPlay: !(s.config.testimonialsSlider?.autoPlay ?? true),
                            items: s.config.testimonialsSlider?.items || [],
                          },
                        },
                      }))
                    }
                    className={`w-full py-1.5 px-2.5 text-xs font-medium rounded-[4px] border transition-all cursor-pointer ${
                      (config.testimonialsSlider?.autoPlay ?? true)
                        ? 'bg-[#080808] text-white border-[#080808]'
                        : 'bg-white text-[#5a5a5a] border-[#d8d8d8]'
                    }`}
                  >
                    {(config.testimonialsSlider?.autoPlay ?? true) ? 'Active' : 'Paused'}
                  </button>
                </div>

                <div>
                  <label className="text-[11px] font-medium text-[#363636] block mb-1">Glide Speed (sec)</label>
                  <input
                    type="number"
                    min="2"
                    max="30"
                    value={config.testimonialsSlider?.interval ?? 5}
                    onChange={(e) =>
                      useBuilderStore.setState((s) => ({
                        config: {
                          ...s.config,
                          testimonialsSlider: {
                            ...s.config.testimonialsSlider,
                            interval: parseInt(e.target.value, 10) || 5,
                            items: s.config.testimonialsSlider?.items || [],
                          },
                        },
                      }))
                    }
                    className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                  />
                </div>
              </div>
            </div>

            {/* Testimonials Items Manager */}
            <div className="pt-2 border-t border-[#ececec] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a]">
                  Testimonials ({config.testimonialsSlider?.items?.length ?? 3})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const newTestimonial: TestimonialItem = {
                      id: `test-${Date.now()}`,
                      name: 'Client Name',
                      role: 'Verified Rider',
                      rating: 5,
                      comment: 'Enter client testimonial review here...',
                      avatarInitials: 'CN',
                      avatarBg: '#0f766e',
                      verified: true,
                    };
                    useBuilderStore.setState((s) => ({
                      config: {
                        ...s.config,
                        testimonialsSlider: {
                          ...s.config.testimonialsSlider,
                          items: [...(s.config.testimonialsSlider?.items || []), newTestimonial],
                        },
                      },
                    }));
                    setExpandedTestimonialIndex(
                      (config.testimonialsSlider?.items?.length || 0)
                    );
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#080808] hover:underline cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Review</span>
                </button>
              </div>

              {/* Items Accordion */}
              <div className="space-y-1.5">
                {(config.testimonialsSlider?.items || []).map((item, idx) => (
                  <div
                    key={item.id}
                    className="border border-[#d8d8d8] rounded-[6px] bg-[#fafafa] overflow-hidden"
                  >
                    {/* Item Header */}
                    <div
                      className="px-2.5 py-2 flex items-center justify-between cursor-pointer hover:bg-[#f0f0f0] transition-colors"
                      onClick={() =>
                        setExpandedTestimonialIndex(
                          expandedTestimonialIndex === idx ? null : idx
                        )
                      }
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[9px] font-semibold shrink-0"
                          style={{ backgroundColor: item.avatarBg || '#0f766e' }}
                        >
                          {item.avatarInitials || item.name.slice(0, 2).toUpperCase()}
                        </div>
                        <span className="text-xs font-medium text-[#080808] truncate">
                          {item.name || `Testimonial ${idx + 1}`}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            useBuilderStore.setState((s) => ({
                              config: {
                                ...s.config,
                                testimonialsSlider: {
                                  ...s.config.testimonialsSlider,
                                  items: (s.config.testimonialsSlider?.items || []).filter(
                                    (_, i) => i !== idx
                                  ),
                                },
                              },
                            }));
                          }}
                          className="p-1 text-[#898989] hover:text-[#ee1d36] transition-colors cursor-pointer"
                          title="Delete testimonial"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                        {expandedTestimonialIndex === idx ? (
                          <ChevronUp className="w-3 h-3 text-[#5a5a5a]" />
                        ) : (
                          <ChevronDown className="w-3 h-3 text-[#5a5a5a]" />
                        )}
                      </div>
                    </div>

                    {/* Item Form Body */}
                    {expandedTestimonialIndex === idx && (
                      <div className="p-2.5 bg-white border-t border-[#ececec] space-y-2">
                        <div>
                          <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-0.5">
                            Author Name
                          </label>
                          <input
                            type="text"
                            value={item.name}
                            onChange={(e) => {
                              const updated = [...(config.testimonialsSlider?.items || [])];
                              updated[idx] = { ...updated[idx], name: e.target.value };
                              useBuilderStore.setState((s) => ({
                                config: {
                                  ...s.config,
                                  testimonialsSlider: {
                                    ...s.config.testimonialsSlider,
                                    items: updated,
                                  },
                                },
                              }));
                            }}
                            className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-0.5">
                            Role / Subtitle
                          </label>
                          <input
                            type="text"
                            value={item.role}
                            onChange={(e) => {
                              const updated = [...(config.testimonialsSlider?.items || [])];
                              updated[idx] = { ...updated[idx], role: e.target.value };
                              useBuilderStore.setState((s) => ({
                                config: {
                                  ...s.config,
                                  testimonialsSlider: {
                                    ...s.config.testimonialsSlider,
                                    items: updated,
                                  },
                                },
                              }));
                            }}
                            className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-0.5">
                            Review Quote
                          </label>
                          <textarea
                            rows={3}
                            value={item.comment}
                            onChange={(e) => {
                              const updated = [...(config.testimonialsSlider?.items || [])];
                              updated[idx] = { ...updated[idx], comment: e.target.value };
                              useBuilderStore.setState((s) => ({
                                config: {
                                  ...s.config,
                                  testimonialsSlider: {
                                    ...s.config.testimonialsSlider,
                                    items: updated,
                                  },
                                },
                              }));
                            }}
                            className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-xs text-[#080808] focus:outline-none focus:border-[#080808] leading-relaxed"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-0.5">
                              Initials
                            </label>
                            <input
                              type="text"
                              maxLength={3}
                              value={item.avatarInitials || ''}
                              placeholder={item.name.slice(0, 2).toUpperCase()}
                              onChange={(e) => {
                                const updated = [...(config.testimonialsSlider?.items || [])];
                                updated[idx] = { ...updated[idx], avatarInitials: e.target.value };
                                useBuilderStore.setState((s) => ({
                                  config: {
                                    ...s.config,
                                    testimonialsSlider: {
                                      ...s.config.testimonialsSlider,
                                      items: updated,
                                    },
                                  },
                                }));
                              }}
                              className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                            />
                          </div>

                          <div>
                            <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-0.5">
                              Rating Stars
                            </label>
                            <select
                              value={item.rating || 5}
                              onChange={(e) => {
                                const updated = [...(config.testimonialsSlider?.items || [])];
                                updated[idx] = {
                                  ...updated[idx],
                                  rating: parseInt(e.target.value, 10) || 5,
                                };
                                useBuilderStore.setState((s) => ({
                                  config: {
                                    ...s.config,
                                    testimonialsSlider: {
                                      ...s.config.testimonialsSlider,
                                      items: updated,
                                    },
                                  },
                                }));
                              }}
                              className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                            >
                              <option value={5}>5 Stars ★★★★★</option>
                              <option value={4}>4 Stars ★★★★☆</option>
                              <option value={3}>3 Stars ★★★☆☆</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* GALLERY INSPECTOR */}
        {/* ========================================================================= */}
        {selectedWidget.type === 'gallery' && (
          <div className="bg-white p-3 rounded-[8px] border border-[#d8d8d8] shadow-2xs space-y-3">
            <div>
              <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Gallery Title</label>
              <input
                type="text"
                value={config.gallery?.title || ''}
                onChange={(e) =>
                  useBuilderStore.setState((s) => ({
                    config: {
                      ...s.config,
                      gallery: {
                        title: e.target.value,
                        subtitle: s.config.gallery?.subtitle || '',
                        items: s.config.gallery?.items || [],
                      },
                    },
                  }))
                }
                className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
              />
            </div>

            <div>
              <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Subtitle</label>
              <input
                type="text"
                value={config.gallery?.subtitle || ''}
                onChange={(e) =>
                  useBuilderStore.setState((s) => ({
                    config: {
                      ...s.config,
                      gallery: {
                        title: s.config.gallery?.title || '',
                        subtitle: e.target.value,
                        items: s.config.gallery?.items || [],
                      },
                    },
                  }))
                }
                className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
              />
            </div>

            <div className="space-y-2 pt-1 border-t border-[#f0f0f0]">
              <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#080808] block">Photos ({config.gallery?.items?.length || 0})</span>
              {config.gallery?.items?.map((item, idx) => (
                <div key={item.id} className="p-2 rounded-[6px] bg-[#fbfbfb] border border-[#d8d8d8] space-y-1.5">
                  <div className="flex justify-between items-center">
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const newItems = [...(config.gallery?.items || [])];
                        newItems[idx].title = e.target.value;
                        useBuilderStore.setState((s) => ({
                          config: { ...s.config, gallery: { ...s.config.gallery!, items: newItems } },
                        }));
                      }}
                      className="bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-xs text-[#080808] flex-1 mr-2 focus:outline-none focus:border-[#080808]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const newItems = config.gallery!.items.filter((_, i) => i !== idx);
                        useBuilderStore.setState((s) => ({
                          config: { ...s.config, gallery: { ...s.config.gallery!, items: newItems } },
                        }));
                      }}
                      className="p-1 text-[#898989] hover:text-[#ff3b30] hover:bg-rose-50 rounded-[4px] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={item.imageUrl}
                    onChange={(e) => {
                      const newItems = [...(config.gallery?.items || [])];
                      newItems[idx].imageUrl = e.target.value;
                      useBuilderStore.setState((s) => ({
                        config: { ...s.config, gallery: { ...s.config.gallery!, items: newItems } },
                      }));
                    }}
                    className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-[10px] font-mono text-[#5a5a5a] focus:outline-none focus:border-[#080808]"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* SOCIAL & DIRECTORY LINKS INSPECTOR */}
        {/* ========================================================================= */}
        {selectedWidget.type === 'social-links' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#d8d8d8]">
              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#080808]">Directory & Social Links</h4>
                <p className="text-[11px] text-[#898989]">
                  {socialLinks.length} {socialLinks.length === 1 ? 'link' : 'links'} configured
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddSocialLink}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-[4px] bg-[#080808] hover:bg-[#202020] text-white shadow-xs transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Row</span>
              </button>
            </div>

            {socialLinks.length === 0 ? (
              <div className="text-center py-8 px-4 rounded-[8px] border border-dashed border-[#d8d8d8] bg-[#fbfbfb]">
                <p className="text-xs font-medium text-[#080808]">No links added yet</p>
                <p className="text-[11px] text-[#898989] mt-1 mb-3">Add links to your Instagram, WhatsApp, website, phone or maps.</p>
                <button
                  type="button"
                  onClick={handleAddSocialLink}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-[4px] bg-[#080808] hover:bg-[#202020] text-white shadow-xs cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add First Row</span>
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                {socialLinks.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-[8px] bg-white border border-[#d8d8d8] shadow-2xs space-y-2.5 transition-colors hover:border-[#898989]"
                  >
                    {/* Row Header */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-7 h-7 rounded-[4px] bg-[#f5f5f5] border border-[#d8d8d8] flex items-center justify-center shrink-0 text-[#080808]">
                          <SocialIcon type={item.type} className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs font-medium text-[#080808] truncate">
                          {item.label || `Link #${idx + 1}`}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => handleMoveSocialLink(idx, 'up')}
                          title="Move up"
                          className="p-1 text-[#898989] hover:text-[#080808] hover:bg-[#f5f5f5] disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer disabled:cursor-not-allowed rounded-[4px]"
                        >
                          <ChevronUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === socialLinks.length - 1}
                          onClick={() => handleMoveSocialLink(idx, 'down')}
                          title="Move down"
                          className="p-1 text-[#898989] hover:text-[#080808] hover:bg-[#f5f5f5] disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer disabled:cursor-not-allowed rounded-[4px]"
                        >
                          <ChevronDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveSocialLink(idx)}
                          title="Delete row"
                          className="p-1 text-[#898989] hover:text-[#ff3b30] hover:bg-rose-50 transition-colors cursor-pointer rounded-[4px] ml-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Inputs */}
                    <div className="space-y-2 pt-2 border-t border-[#f0f0f0] text-xs">
                      {/* Icon selector */}
                      <div>
                        <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">
                          Choose Icon
                        </label>
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-[4px] bg-[#f5f5f5] border border-[#d8d8d8] flex items-center justify-center shrink-0 text-[#080808]">
                            <SocialIcon type={item.type} className="w-3.5 h-3.5" />
                          </div>
                          <select
                            value={item.type || 'website'}
                            onChange={(e) => {
                              const selectedOpt = AVAILABLE_SOCIAL_ICONS.find((opt) => opt.id === e.target.value);
                              const patch: Partial<SocialLink> = { type: e.target.value };
                              // If current label is blank or matches a default label from any icon, auto-populate new default
                              if (!item.label || AVAILABLE_SOCIAL_ICONS.some((opt) => opt.defaultLabel === item.label)) {
                                patch.label = selectedOpt?.defaultLabel || item.label;
                              }
                              // If url is default https:// or empty, suggest placeholder
                              if (!item.url || item.url === 'https://') {
                                patch.url = selectedOpt?.placeholderUrl || 'https://';
                              }
                              handleUpdateSocialLink(idx, patch);
                            }}
                            className="flex-1 bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] font-medium cursor-pointer focus:outline-none focus:border-[#080808]"
                          >
                            {AVAILABLE_SOCIAL_ICONS.map((opt) => (
                              <option key={opt.id} value={opt.id}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Label Input */}
                      <div>
                        <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">
                          Label
                        </label>
                        <input
                          type="text"
                          value={item.label || ''}
                          placeholder="e.g. Official Website or Instagram"
                          onChange={(e) => handleUpdateSocialLink(idx, { label: e.target.value })}
                          className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                        />
                      </div>

                      {/* URL Link Input */}
                      <div>
                        <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">
                          Link URL
                        </label>
                        <input
                          type="text"
                          value={item.url || ''}
                          placeholder="https://... or tel:... or mailto:..."
                          onChange={(e) => handleUpdateSocialLink(idx, { url: e.target.value })}
                          className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs font-mono text-[#080808] focus:outline-none focus:border-[#080808]"
                        />
                      </div>

                      {/* Subtitle / Handle */}
                      <div>
                        <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">
                          Subtitle / Handle <span className="font-normal text-[#898989] lowercase">(optional)</span>
                        </label>
                        <input
                          type="text"
                          value={item.subtitle || ''}
                          placeholder="e.g. @yourcompany or yourcompany.com"
                          onChange={(e) => handleUpdateSocialLink(idx, { subtitle: e.target.value })}
                          className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#5a5a5a] focus:outline-none focus:border-[#080808]"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={handleAddSocialLink}
                  className="w-full py-2 border border-dashed border-[#d8d8d8] hover:border-[#080808] hover:bg-[#f5f5f5] rounded-[4px] text-xs font-medium text-[#5a5a5a] hover:text-[#080808] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Another Link</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* FAQ INSPECTOR */}
        {/* ========================================================================= */}
        {selectedWidget.type === 'faq' && (
          <div className="bg-white p-3 rounded-[8px] border border-[#d8d8d8] shadow-2xs space-y-3.5">
            {/* Header Titles */}
            <div className="space-y-2">
              <div>
                <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Section Title</label>
                <input
                  type="text"
                  value={config.faq?.title ?? 'Frequently Asked Questions'}
                  onChange={(e) =>
                    useBuilderStore.setState((s) => ({
                      config: {
                        ...s.config,
                        faq: {
                          ...s.config.faq,
                          title: e.target.value,
                          items: s.config.faq?.items || [],
                        },
                      },
                    }))
                  }
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                />
              </div>

              <div>
                <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Subtitle</label>
                <input
                  type="text"
                  value={config.faq?.subtitle ?? 'Everything you need to know about our fleet, pricing, and terms'}
                  onChange={(e) =>
                    useBuilderStore.setState((s) => ({
                      config: {
                        ...s.config,
                        faq: {
                          ...s.config.faq,
                          subtitle: e.target.value,
                          items: s.config.faq?.items || [],
                        },
                      },
                    }))
                  }
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                />
              </div>
            </div>

            {/* Assistance CTA Banner Settings */}
            <div className="pt-2 border-t border-[#ececec] space-y-2">
              <span className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block">
                Bottom Help Desk CTA
              </span>
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#363636]">Show Help Desk Bar</span>
                <button
                  type="button"
                  onClick={() =>
                    useBuilderStore.setState((s) => ({
                      config: {
                        ...s.config,
                        faq: {
                          ...s.config.faq,
                          showContactCta: !(s.config.faq?.showContactCta !== false),
                          items: s.config.faq?.items || [],
                        },
                      },
                    }))
                  }
                  className={`px-2.5 py-1 text-xs font-medium rounded-[4px] border transition-all cursor-pointer ${
                    config.faq?.showContactCta !== false
                      ? 'bg-[#080808] text-white border-[#080808]'
                      : 'bg-white text-[#5a5a5a] border-[#d8d8d8]'
                  }`}
                >
                  {config.faq?.showContactCta !== false ? 'Enabled' : 'Hidden'}
                </button>
              </div>

              {config.faq?.showContactCta !== false && (
                <div>
                  <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-0.5">
                    CTA Title
                  </label>
                  <input
                    type="text"
                    value={config.faq?.ctaText ?? 'Still have questions? Chat with our team'}
                    onChange={(e) =>
                      useBuilderStore.setState((s) => ({
                        config: {
                          ...s.config,
                          faq: {
                            ...s.config.faq,
                            ctaText: e.target.value,
                            items: s.config.faq?.items || [],
                          },
                        },
                      }))
                    }
                    className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                  />
                </div>
              )}
            </div>

            {/* FAQ Questions Manager */}
            <div className="pt-2 border-t border-[#ececec] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a]">
                  Questions ({config.faq?.items?.length ?? 5})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const newFaq: FaqItem = {
                      id: `faq-${Date.now()}`,
                      question: 'New Question Title',
                      answer: 'Enter clear, helpful answer text for your travelers here...',
                      category: 'General',
                    };
                    useBuilderStore.setState((s) => ({
                      config: {
                        ...s.config,
                        faq: {
                          ...s.config.faq,
                          items: [...(s.config.faq?.items || []), newFaq],
                        },
                      },
                    }));
                    setExpandedFaqIndex((config.faq?.items?.length || 0));
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#080808] hover:underline cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Question</span>
                </button>
              </div>

              {/* Questions Accordion List */}
              <div className="space-y-1.5">
                {(config.faq?.items || []).map((item, idx) => (
                  <div
                    key={item.id}
                    className="border border-[#d8d8d8] rounded-[6px] bg-[#fafafa] overflow-hidden"
                  >
                    {/* Item Header */}
                    <div
                      className="px-2.5 py-2 flex items-center justify-between cursor-pointer hover:bg-[#f0f0f0] transition-colors"
                      onClick={() =>
                        setExpandedFaqIndex(expandedFaqIndex === idx ? null : idx)
                      }
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[10px] font-mono text-[#898989] shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-xs font-medium text-[#080808] truncate">
                          {item.question || `Question ${idx + 1}`}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            useBuilderStore.setState((s) => ({
                              config: {
                                ...s.config,
                                faq: {
                                  ...s.config.faq,
                                  items: (s.config.faq?.items || []).filter((_, i) => i !== idx),
                                },
                              },
                            }));
                          }}
                          className="p-1 text-[#898989] hover:text-[#ee1d36] transition-colors cursor-pointer"
                          title="Delete question"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                        {expandedFaqIndex === idx ? (
                          <ChevronUp className="w-3 h-3 text-[#5a5a5a]" />
                        ) : (
                          <ChevronDown className="w-3 h-3 text-[#5a5a5a]" />
                        )}
                      </div>
                    </div>

                    {/* Item Form Body */}
                    {expandedFaqIndex === idx && (
                      <div className="p-2.5 bg-white border-t border-[#ececec] space-y-2">
                        <div>
                          <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-0.5">
                            Question
                          </label>
                          <input
                            type="text"
                            value={item.question}
                            onChange={(e) => {
                              const updated = [...(config.faq?.items || [])];
                              updated[idx] = { ...updated[idx], question: e.target.value };
                              useBuilderStore.setState((s) => ({
                                config: {
                                  ...s.config,
                                  faq: { ...s.config.faq, items: updated },
                                },
                              }));
                            }}
                            className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-0.5">
                            Category Tag
                          </label>
                          <input
                            type="text"
                            value={item.category || ''}
                            placeholder="e.g. Pricing & Tolls, Airport, Safety"
                            onChange={(e) => {
                              const updated = [...(config.faq?.items || [])];
                              updated[idx] = { ...updated[idx], category: e.target.value };
                              useBuilderStore.setState((s) => ({
                                config: {
                                  ...s.config,
                                  faq: { ...s.config.faq, items: updated },
                                },
                              }));
                            }}
                            className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-0.5">
                            Answer
                          </label>
                          <textarea
                            rows={3}
                            value={item.answer}
                            onChange={(e) => {
                              const updated = [...(config.faq?.items || [])];
                              updated[idx] = { ...updated[idx], answer: e.target.value };
                              useBuilderStore.setState((s) => ({
                                config: {
                                  ...s.config,
                                  faq: { ...s.config.faq, items: updated },
                                },
                              }));
                            }}
                            className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-xs text-[#080808] focus:outline-none focus:border-[#080808] leading-relaxed"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* CONTACT / ENQUIRY FORM INSPECTOR */}
        {/* ========================================================================= */}
        {selectedWidget.type === 'contact-form' && (
          <div className="space-y-3.5">
            {/* DYNAMIC FORM FIELDS MANAGER */}
            <div className="space-y-2.5 bg-white p-3 rounded-[8px] border border-[#d8d8d8] shadow-2xs">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#080808] block">
                    Form Input Fields ({currentFormFields.length})
                  </span>
                  <span className="text-[11px] text-[#898989] block">
                    Add custom fields & choose data types
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => addFormField()}
                  className="px-2.5 py-1 bg-[#080808] text-white rounded-[4px] text-[11px] font-medium hover:bg-black flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Field
                </button>
              </div>

              {/* Quick Add Presets */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1.5 border-t border-[#f0f0f0]">
                <span className="text-[10px] text-[#898989] font-medium">Quick add:</span>
                <button
                  type="button"
                  onClick={() => addFormField({ label: 'Email', type: 'email', placeholder: 'name@example.com', halfWidth: true })}
                  className="px-2 py-0.5 bg-[#f5f5f5] hover:bg-[#e8e8e8] text-[#363636] rounded text-[10px] font-medium transition-colors cursor-pointer"
                >
                  + Email
                </button>
                <button
                  type="button"
                  onClick={() => addFormField({ label: 'Date', type: 'date', halfWidth: true })}
                  className="px-2 py-0.5 bg-[#f5f5f5] hover:bg-[#e8e8e8] text-[#363636] rounded text-[10px] font-medium transition-colors cursor-pointer"
                >
                  + Date
                </button>
                <button
                  type="button"
                  onClick={() => addFormField({ label: 'Number of Guests', type: 'number', placeholder: 'e.g. 2', halfWidth: true })}
                  className="px-2 py-0.5 bg-[#f5f5f5] hover:bg-[#e8e8e8] text-[#363636] rounded text-[10px] font-medium transition-colors cursor-pointer"
                >
                  + Number
                </button>
                <button
                  type="button"
                  onClick={() => addFormField({ label: 'Trip Type', type: 'select', options: ['One Way', 'Round Trip', 'Airport Transfer', 'Hourly Rental'], halfWidth: true })}
                  className="px-2 py-0.5 bg-[#f5f5f5] hover:bg-[#e8e8e8] text-[#363636] rounded text-[10px] font-medium transition-colors cursor-pointer"
                >
                  + Dropdown
                </button>
              </div>

              {/* Form Fields List */}
              <div className="space-y-2 pt-1">
                {currentFormFields.map((field, idx) => {
                  const isExpanded = expandedFieldIndex === idx;
                  return (
                    <div
                      key={field.id}
                      className="border border-[#d8d8d8] rounded-[6px] overflow-hidden bg-white shadow-2xs"
                    >
                      {/* Field Card Header */}
                      <div className="flex items-center justify-between p-2 bg-[#fcfcfc] border-b border-[#f0f0f0]">
                        <div
                          className="flex items-center gap-2 cursor-pointer flex-1 min-w-0"
                          onClick={() => setExpandedFieldIndex(isExpanded ? null : idx)}
                        >
                          <span className="w-5 h-5 rounded-[4px] bg-[#f0f0f0] text-[#5a5a5a] text-[10px] font-bold flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <span className="font-semibold text-xs text-[#080808] truncate">
                            {field.label || 'Untitled Field'}
                          </span>
                          <span className="px-1.5 py-0.2 rounded bg-slate-100 text-slate-700 font-mono text-[9px] uppercase font-semibold shrink-0">
                            {field.type}
                          </span>
                          {field.required && (
                            <span className="text-rose-500 font-bold text-xs shrink-0">*</span>
                          )}
                        </div>

                        <div className="flex items-center gap-0.5 shrink-0 ml-1">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => moveFormField(idx, 'up')}
                            className="p-1 text-[#898989] hover:text-[#080808] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                            title="Move Up"
                          >
                            <ChevronUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === currentFormFields.length - 1}
                            onClick={() => moveFormField(idx, 'down')}
                            className="p-1 text-[#898989] hover:text-[#080808] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                            title="Move Down"
                          >
                            <ChevronDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeFormField(idx)}
                            className="p-1 text-[#898989] hover:text-[#ff3b30] hover:bg-rose-50 rounded transition-colors cursor-pointer"
                            title="Delete Field"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setExpandedFieldIndex(isExpanded ? null : idx)}
                            className="p-1 text-[#898989] hover:text-[#080808] cursor-pointer"
                          >
                            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>

                      {/* Field Card Body / Editor */}
                      {isExpanded && (
                        <div className="p-2.5 space-y-2.5 bg-white text-xs">
                          {/* Field Label */}
                          <div>
                            <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-1">
                              Field Label
                            </label>
                            <input
                              type="text"
                              value={field.label}
                              onChange={(e) => updateFormField(idx, { label: e.target.value })}
                              placeholder="e.g. Destination, Pickup Date, Guests..."
                              className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                            />
                          </div>

                          {/* Data Type Selector */}
                          <div>
                            <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-1">
                              Data Type
                            </label>
                            <select
                              value={field.type}
                              onChange={(e) => updateFormField(idx, { type: e.target.value as any })}
                              className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] font-medium focus:outline-none focus:border-[#080808] cursor-pointer"
                            >
                              <option value="text">Text (Single-line)</option>
                              <option value="tel">Phone / Mobile (Tel)</option>
                              <option value="number">Number (Numeric)</option>
                              <option value="email">Email address</option>
                              <option value="date">Date picker</option>
                              <option value="time">Time picker</option>
                              <option value="select">Dropdown menu</option>
                              <option value="textarea">Multiline text / Notes</option>
                            </select>
                          </div>

                          {/* Placeholder */}
                          <div>
                            <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-1">
                              Placeholder Text
                            </label>
                            <input
                              type="text"
                              value={field.placeholder || ''}
                              onChange={(e) => updateFormField(idx, { placeholder: e.target.value })}
                              placeholder="e.g. Enter details..."
                              className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                            />
                          </div>

                          {/* If select: Options */}
                          {field.type === 'select' && (
                            <div>
                              <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-1">
                                Dropdown Options (Comma separated)
                              </label>
                              <input
                                type="text"
                                value={(field.options || []).join(', ')}
                                onChange={(e) => {
                                  const opts = e.target.value
                                    .split(',')
                                    .map((s) => s.trim())
                                    .filter(Boolean);
                                  updateFormField(idx, { options: opts });
                                }}
                                placeholder="e.g. Sedan, SUV, Luxury Cab"
                                className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                              />
                            </div>
                          )}

                          {/* Toggles: Required & Half-width */}
                          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[#f0f0f0]">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={field.required ?? false}
                                onChange={(e) => updateFormField(idx, { required: e.target.checked })}
                                className="w-4 h-4 accent-[#080808] rounded-[2px] cursor-pointer"
                              />
                              <span className="text-xs font-medium text-[#363636]">Required Field</span>
                            </label>

                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={field.halfWidth ?? false}
                                onChange={(e) => updateFormField(idx, { halfWidth: e.target.checked })}
                                className="w-4 h-4 accent-[#080808] rounded-[2px] cursor-pointer"
                              />
                              <span className="text-xs font-medium text-[#363636]">Half Width (50%)</span>
                            </label>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Header & Typography */}
            <div className="space-y-2.5 bg-white p-3 rounded-[8px] border border-[#d8d8d8] shadow-2xs">
              <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#080808] block">
                Header & Typography
              </span>

              <div>
                <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-1">
                  Status Badge Text
                </label>
                <input
                  type="text"
                  value={contactFormConfig.badge || ''}
                  onChange={(e) => updateContactFormSettings({ badge: e.target.value })}
                  placeholder="e.g. Quick Enquiry"
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                />
              </div>

              <div>
                <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-1">
                  Main Title
                </label>
                <input
                  type="text"
                  value={contactFormConfig.title || ''}
                  onChange={(e) => updateContactFormSettings({ title: e.target.value })}
                  placeholder="e.g. Get in Touch"
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                />
              </div>

              <div>
                <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-1">
                  Subtitle Description
                </label>
                <textarea
                  rows={2}
                  value={contactFormConfig.subtitle || ''}
                  onChange={(e) => updateContactFormSettings({ subtitle: e.target.value })}
                  placeholder="Short description note..."
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808] leading-relaxed resize-none"
                />
              </div>

              <div>
                <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-1">
                  Response Time Indicator
                </label>
                <input
                  type="text"
                  value={contactFormConfig.responseTimeText || ''}
                  onChange={(e) => updateContactFormSettings({ responseTimeText: e.target.value })}
                  placeholder="e.g. Instant WhatsApp reply"
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                />
              </div>
            </div>

            {/* Submission & Conversion Settings */}
            <div className="space-y-2.5 bg-white p-3 rounded-[8px] border border-[#d8d8d8] shadow-2xs">
              <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#080808] block">
                Submission & Conversion
              </span>

              <div>
                <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-1">
                  Submit Button Label
                </label>
                <input
                  type="text"
                  value={contactFormConfig.submitButtonText || ''}
                  onChange={(e) => updateContactFormSettings({ submitButtonText: e.target.value })}
                  placeholder="e.g. Send Enquiry via WhatsApp"
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <div>
                  <span className="text-[#363636] font-medium block text-xs">Direct WhatsApp Routing</span>
                  <span className="text-[11px] text-[#898989]">Auto-launch formatted chat on submission</span>
                </div>
                <input
                  type="checkbox"
                  checked={contactFormConfig.directWhatsApp !== false}
                  onChange={(e) => updateContactFormSettings({ directWhatsApp: e.target.checked })}
                  className="w-4 h-4 accent-[#080808] cursor-pointer rounded-[2px]"
                />
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-[#f0f0f0]">
                <div>
                  <span className="text-[#363636] font-medium block text-xs">Show Contact Details Card</span>
                  <span className="text-[11px] text-[#898989]">Display hotline, address & hours sidebar</span>
                </div>
                <input
                  type="checkbox"
                  checked={contactFormConfig.showContactInfoCard === true}
                  onChange={(e) => updateContactFormSettings({ showContactInfoCard: e.target.checked })}
                  className="w-4 h-4 accent-[#080808] cursor-pointer rounded-[2px]"
                />
              </div>

              <div className="pt-1">
                <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-1">
                  Privacy Note
                </label>
                <input
                  type="text"
                  value={contactFormConfig.privacyText || ''}
                  onChange={(e) => updateContactFormSettings({ privacyText: e.target.value })}
                  placeholder="Privacy reassurance..."
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                />
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* FEATURES & CAPABILITIES INSPECTOR */}
        {/* ========================================================================= */}
        {selectedWidget.type === 'features' && (
          <div className="space-y-3.5">
            {/* Header & Layout */}
            <div className="space-y-2.5 bg-white p-3 rounded-[8px] border border-[#d8d8d8] shadow-2xs">
              <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#080808] block">
                Section Header & Layout
              </span>

              <div>
                <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-1">
                  Pill Badge
                </label>
                <input
                  type="text"
                  value={featuresConfig.badge || ''}
                  onChange={(e) => updateFeaturesSettings({ badge: e.target.value })}
                  placeholder="e.g. Why Choose Us"
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                />
              </div>

              <div>
                <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-1">
                  Section Title
                </label>
                <input
                  type="text"
                  value={featuresConfig.title || ''}
                  onChange={(e) => updateFeaturesSettings({ title: e.target.value })}
                  placeholder="e.g. Engineered for Scale"
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                />
              </div>

              <div>
                <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-1">
                  Subtitle Description
                </label>
                <textarea
                  rows={2}
                  value={featuresConfig.subtitle || ''}
                  onChange={(e) => updateFeaturesSettings({ subtitle: e.target.value })}
                  placeholder="Brief context note..."
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808] leading-relaxed resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[#f0f0f0]">
                <div>
                  <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-1">
                    Columns
                  </label>
                  <select
                    value={featuresConfig.columns || 3}
                    onChange={(e) => updateFeaturesSettings({ columns: Number(e.target.value) as any })}
                    className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-xs text-[#080808] focus:outline-none focus:border-[#080808] cursor-pointer"
                  >
                    <option value={2}>2 Columns</option>
                    <option value={3}>3 Columns</option>
                    <option value={4}>4 Columns</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-1">
                    Alignment
                  </label>
                  <select
                    value={featuresConfig.align || 'center'}
                    onChange={(e) => updateFeaturesSettings({ align: e.target.value as any })}
                    className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-xs text-[#080808] focus:outline-none focus:border-[#080808] cursor-pointer"
                  >
                    <option value="center">Centered</option>
                    <option value="left">Left Aligned</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Features Items Manager */}
            <div className="space-y-2.5 bg-white p-3 rounded-[8px] border border-[#d8d8d8] shadow-2xs">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#080808] block">
                    Features ({featuresConfig.items?.length || 0})
                  </span>
                  <span className="text-[11px] text-[#898989] block">
                    Cards displayed in the grid
                  </span>
                </div>
                <button
                  type="button"
                  onClick={addFeatureItem}
                  className="px-2.5 py-1 bg-[#080808] text-white rounded-[4px] text-[11px] font-medium hover:bg-black flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Feature
                </button>
              </div>

              {/* Items List */}
              <div className="space-y-2 pt-1">
                {(featuresConfig.items || []).map((item, idx) => {
                  const isExpanded = expandedFeatureIndex === idx;

                  return (
                    <div
                      key={item.id}
                      className="border border-[#d8d8d8] rounded-[6px] overflow-hidden bg-white shadow-2xs"
                    >
                      {/* Item Header */}
                      <div className="flex items-center justify-between p-2 bg-[#fcfcfc] border-b border-[#f0f0f0]">
                        <div
                          className="flex items-center gap-2 cursor-pointer flex-1 min-w-0"
                          onClick={() => setExpandedFeatureIndex(isExpanded ? null : idx)}
                        >
                          <span className="w-5 h-5 rounded-[4px] bg-[#f0f0f0] text-[#5a5a5a] text-[10px] font-bold flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <span className="font-semibold text-xs text-[#080808] truncate">
                            {item.title || 'Untitled Feature'}
                          </span>
                          <span className="px-1.5 py-0.2 rounded bg-amber-50 text-amber-700 font-mono text-[9px] uppercase font-semibold shrink-0">
                            {item.icon}
                          </span>
                        </div>

                        <div className="flex items-center gap-0.5 shrink-0 ml-1">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => moveFeatureItem(idx, 'up')}
                            className="p-1 text-[#898989] hover:text-[#080808] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                            title="Move Up"
                          >
                            <ChevronUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === (featuresConfig.items || []).length - 1}
                            onClick={() => moveFeatureItem(idx, 'down')}
                            className="p-1 text-[#898989] hover:text-[#080808] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                            title="Move Down"
                          >
                            <ChevronDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeFeatureItem(idx)}
                            className="p-1 text-[#898989] hover:text-[#ff3b30] hover:bg-rose-50 rounded transition-colors cursor-pointer"
                            title="Delete Feature"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setExpandedFeatureIndex(isExpanded ? null : idx)}
                            className="p-1 text-[#898989] hover:text-[#080808] cursor-pointer"
                          >
                            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>

                      {/* Item Body / Editor */}
                      {isExpanded && (
                        <div className="p-2.5 space-y-2.5 bg-white text-xs">
                          {/* Title */}
                          <div>
                            <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-1">
                              Feature Title
                            </label>
                            <input
                              type="text"
                              value={item.title}
                              onChange={(e) => updateFeatureItem(idx, { title: e.target.value })}
                              placeholder="e.g. Ultra-Fast Speed"
                              className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                            />
                          </div>

                          {/* Description */}
                          <div>
                            <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-1">
                              Description
                            </label>
                            <textarea
                              rows={2}
                              value={item.description}
                              onChange={(e) => updateFeatureItem(idx, { description: e.target.value })}
                              placeholder="Highlight benefits and value..."
                              className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808] leading-relaxed resize-none"
                            />
                          </div>

                          {/* Proper Vector Icon Selector */}
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a]">
                                Feature Icon
                              </label>
                              <span className="text-[10px] text-[#898989] font-mono">
                                {item.icon || 'Zap'}
                              </span>
                            </div>

                            {/* Current Selected Icon Trigger */}
                            <button
                              type="button"
                              onClick={() => setIconPickerOpenIndex(iconPickerOpenIndex === idx ? null : idx)}
                              className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 flex items-center justify-between text-xs text-[#080808] hover:border-[#080808] transition-colors cursor-pointer"
                            >
                              <div className="flex items-center gap-2">
                                {(() => {
                                  const SelectedIcon = FEATURE_ICON_MAP[item.icon] || Zap;
                                  return (
                                    <div className="w-5 h-5 rounded-[3px] bg-slate-100 flex items-center justify-center text-[#080808]">
                                      <SelectedIcon className="w-3.5 h-3.5" />
                                    </div>
                                  );
                                })()}
                                <span className="font-semibold text-xs text-[#080808]">
                                  {item.icon || 'Zap'}
                                </span>
                              </div>
                              <span className="text-[10px] text-[#5a5a5a] font-medium px-1.5 py-0.5 rounded bg-[#f5f5f5]">
                                {iconPickerOpenIndex === idx ? 'Close' : 'Choose Icon'}
                              </span>
                            </button>

                            {/* Visual Grid of Proper Vector SVG Icons */}
                            {iconPickerOpenIndex === idx && (
                              <div className="mt-1.5 p-2 bg-[#fcfcfc] border border-[#d8d8d8] rounded-[6px] shadow-sm animate-in fade-in duration-100">
                                <div className="text-[9px] font-semibold text-[#898989] uppercase tracking-wider mb-1.5">
                                  Click to Select SVG Icon ({Object.keys(FEATURE_ICON_MAP).length})
                                </div>
                                <div className="grid grid-cols-6 gap-1 max-h-44 overflow-y-auto scrollbar-thin p-0.5">
                                  {Object.keys(FEATURE_ICON_MAP).map((iconName) => {
                                    const IconComp = FEATURE_ICON_MAP[iconName];
                                    const isSelected = (item.icon || 'Zap') === iconName;
                                    return (
                                      <button
                                        key={iconName}
                                        type="button"
                                        onClick={() => {
                                          updateFeatureItem(idx, { icon: iconName });
                                          setIconPickerOpenIndex(null);
                                        }}
                                        title={iconName}
                                        className={`h-7 rounded-[4px] border flex items-center justify-center transition-all cursor-pointer ${
                                          isSelected
                                            ? 'bg-[#080808] text-white border-[#080808] shadow-xs scale-105'
                                            : 'bg-white text-[#363636] border-[#d8d8d8] hover:bg-slate-100 hover:text-[#080808]'
                                        }`}
                                      >
                                        <IconComp className="w-3.5 h-3.5" />
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Badge (Optional) */}
                          <div>
                            <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-1">
                              Badge (Optional)
                            </label>
                            <input
                              type="text"
                              value={item.badge || ''}
                              onChange={(e) => updateFeatureItem(idx, { badge: e.target.value })}
                              placeholder="e.g. Fast, New, Pro"
                              className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                            />
                          </div>

                          {/* Link Text & URL */}
                          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[#f0f0f0]">
                            <div>
                              <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-1">
                                Link Label (Optional)
                              </label>
                              <input
                                type="text"
                                value={item.linkText || ''}
                                onChange={(e) => updateFeatureItem(idx, { linkText: e.target.value })}
                                placeholder="e.g. Learn more"
                                className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                              />
                            </div>

                            <div>
                              <label className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-1">
                                Link URL
                              </label>
                              <input
                                type="text"
                                value={item.linkUrl || ''}
                                onChange={(e) => updateFeatureItem(idx, { linkUrl: e.target.value })}
                                placeholder="e.g. # or /docs"
                                className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* FOOTER INSPECTOR */}
        {/* ========================================================================= */}
        {selectedWidget.type === 'footer' && (
          <div className="bg-white p-3 rounded-[8px] border border-[#d8d8d8] shadow-2xs space-y-3">
            <div>
              <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Secondary Helpline Phone</label>
              <input
                type="text"
                value={config.contact.secondaryPhone}
                onChange={(e) => updateContact({ secondaryPhone: e.target.value })}
                className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] font-mono focus:outline-none focus:border-[#080808]"
              />
            </div>

            <div>
              <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Display Helpline Text</label>
              <input
                type="text"
                value={config.contact.secondaryDisplayPhone}
                onChange={(e) => updateContact({ secondaryDisplayPhone: e.target.value })}
                className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
              />
            </div>

            <div>
              <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#363636] block mb-1">Agency Brand Name</label>
              <input
                type="text"
                value={config.agencyBranding.agencyName}
                onChange={(e) =>
                  useBuilderStore.setState((s) => ({
                    config: {
                      ...s.config,
                      agencyBranding: { ...s.config.agencyBranding, agencyName: e.target.value },
                    },
                  }))
                }
                className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] focus:outline-none focus:border-[#080808]"
              />
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-[#f0f0f0]">
              <span className="text-xs text-[#363636] font-medium">Show &quot;Powered by&quot; attribution</span>
              <input
                type="checkbox"
                checked={config.agencyBranding.showPoweredBy}
                onChange={(e) =>
                  useBuilderStore.setState((s) => ({
                    config: {
                      ...s.config,
                      agencyBranding: { ...s.config.agencyBranding, showPoweredBy: e.target.checked },
                    },
                  }))
                }
                className="w-4 h-4 accent-[#080808] cursor-pointer rounded-[2px]"
              />
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
