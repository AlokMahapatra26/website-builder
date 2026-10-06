import React, { useState } from 'react';
import { useBuilderStore } from '../../store/useBuilderStore';
import { HeroSlide, Vehicle, GalleryItem, TeamMember, SocialLink, NavLink, NavbarConfig } from '../../types/config';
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
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Menu,
} from 'lucide-react';

export const RightInspector: React.FC = () => {
  const { config, selectedWidgetId, updateBrand, updateContact, updateSocialLinks } = useBuilderStore();
  const [expandedSlideIndex, setExpandedSlideIndex] = useState<number | null>(0);

  const selectedWidget = config.activeWidgets.find((w) => w.id === selectedWidgetId);

  if (!selectedWidget) {
    return (
      <aside className="w-80 sm:w-92 bg-white border-l border-slate-200/90 p-4 flex flex-col justify-center items-center text-center text-slate-400 text-xs shrink-0 select-none shadow-[-1px_0_4px_rgba(0,0,0,0.01)]">
        <Sliders className="w-8 h-8 mb-2 opacity-30 text-slate-500" />
        <p className="font-semibold text-slate-700 mb-1">Select a Section</p>
        <p className="max-w-[200px] text-slate-400">Click any section in the left sidebar to edit its full properties.</p>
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

  return (
    <aside className="w-80 sm:w-92 bg-white border-l border-slate-200/90 flex flex-col h-full select-none z-20 shrink-0 shadow-[-1px_0_4px_rgba(0,0,0,0.01)]">
      {/* Header */}
      <div className="p-3.5 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Property Inspector</span>
          <h3 className="text-xs font-bold text-slate-900 capitalize">{selectedWidget.type.replace('-', ' ')}</h3>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-600 font-mono font-medium">
          {selectedWidget.id}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs scrollbar-thin">
        {/* ========================================================================= */}
        {/* NAVBAR INSPECTOR */}
        {/* ========================================================================= */}
        {selectedWidget.type === 'navbar' && (
          <div className="space-y-4">
            {/* Header / Layout Settings */}
            <div className="space-y-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <span className="text-xs font-bold text-slate-900 block">Header Options</span>

              <div className="flex items-center justify-between pt-1">
                <div>
                  <span className="text-slate-800 font-medium block">Sticky Navigation</span>
                  <span className="text-[11px] text-slate-400">Fix navbar to top while scrolling</span>
                </div>
                <input
                  type="checkbox"
                  checked={navbarConfig.sticky ?? true}
                  onChange={(e) => updateNavbarSettings({ sticky: e.target.checked })}
                  className="w-4 h-4 accent-slate-900 cursor-pointer rounded"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <div>
                  <span className="text-slate-800 font-medium block">Show Brand Logo</span>
                  <span className="text-[11px] text-slate-400">Display brand icon or company name</span>
                </div>
                <input
                  type="checkbox"
                  checked={navbarConfig.showLogo ?? true}
                  onChange={(e) => updateNavbarSettings({ showLogo: e.target.checked })}
                  className="w-4 h-4 accent-slate-900 cursor-pointer rounded"
                />
              </div>
            </div>

            {/* CTA Button Settings */}
            <div className="space-y-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <span className="text-xs font-bold text-slate-900 block">Header Action Button</span>

              <div>
                <label className="text-slate-600 font-medium block mb-1">Button Label</label>
                <input
                  type="text"
                  value={navbarConfig.ctaText}
                  onChange={(e) => updateNavbarSettings({ ctaText: e.target.value })}
                  placeholder="e.g. Book Ride"
                  className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900 focus:outline-none focus:border-slate-400"
                />
              </div>

              <div>
                <label className="text-slate-600 font-medium block mb-1">Click Behavior</label>
                <select
                  value={navbarConfig.ctaAction}
                  onChange={(e) => updateNavbarSettings({ ctaAction: e.target.value as any })}
                  className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900 focus:outline-none focus:border-slate-400 cursor-pointer"
                >
                  <option value="booking">Scroll to Booking Form</option>
                  <option value="whatsapp">Open WhatsApp Chat</option>
                  <option value="call">Call Phone Helpline</option>
                </select>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="space-y-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-slate-900">Navigation Menu Links</span>
                  <span className="text-[11px] text-slate-400 block">Links appear in header & mobile drawer</span>
                </div>
                <button
                  type="button"
                  onClick={addNavLink}
                  className="px-2 py-1 bg-white border border-slate-200 rounded-md text-[11px] font-semibold text-slate-700 hover:bg-slate-100 flex items-center gap-1 shadow-xs transition-colors"
                >
                  <Plus className="w-3 h-3" /> Add Link
                </button>
              </div>

              <div className="space-y-2 pt-1">
                {navbarConfig.links.map((link, idx) => (
                  <div key={idx} className="bg-white p-2.5 rounded-lg border border-slate-200/90 shadow-2xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-500">#{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => removeNavLink(idx)}
                        disabled={navbarConfig.links.length <= 1}
                        className="p-1 text-slate-400 hover:text-rose-600 rounded disabled:opacity-30 disabled:hover:text-slate-400 transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[10px] text-slate-500 font-medium block mb-0.5">Label</label>
                        <input
                          type="text"
                          value={link.label}
                          onChange={(e) => updateNavLink(idx, { label: e.target.value })}
                          placeholder="e.g. Rides"
                          className="w-full bg-slate-50 border border-slate-200 rounded px-2 py-1 text-xs text-slate-900 focus:outline-none focus:border-slate-400"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-500 font-medium block mb-0.5">Target (URL / ID)</label>
                        <input
                          type="text"
                          value={link.href}
                          onChange={(e) => updateNavLink(idx, { href: e.target.value })}
                          placeholder="#booking"
                          className="w-full bg-slate-50 border border-slate-200 rounded px-2 py-1 text-xs text-slate-900 font-mono focus:outline-none focus:border-slate-400"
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
          <div className="space-y-4">
            {/* Header Titles & Toggle */}
            <div className="space-y-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">Section Header</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-slate-500">Show Header</span>
                  <input
                    type="checkbox"
                    checked={config.heroSlider.settings.showHeading ?? true}
                    onChange={(e) => updateSliderSettings({ showHeading: e.target.checked })}
                    className="w-4 h-4 accent-slate-900 cursor-pointer rounded"
                  />
                </div>
              </div>

              {(config.heroSlider.settings.showHeading ?? true) && (
                <>
                  <div>
                    <label className="text-slate-600 font-medium block mb-1">Section Title</label>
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
                      className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900 focus:outline-none focus:border-slate-400"
                    />
                  </div>

                  <div>
                    <label className="text-slate-600 font-medium block mb-1">Subtitle</label>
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
                      className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900 focus:outline-none focus:border-slate-400"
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
                    className="w-full py-1.5 text-[11px] font-medium text-slate-600 hover:text-rose-600 bg-white hover:bg-rose-50 border border-slate-200 rounded-lg transition-colors flex items-center justify-center gap-1 shadow-2xs"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Remove Header Text</span>
                  </button>
                </>
              )}
            </div>

            {/* Slider Playback & Layout Controls */}
            <div className="space-y-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <span className="text-xs font-bold text-slate-900 block">Playback & Layout</span>

              {/* Full Width Edge-to-Edge Toggle */}
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
                <div>
                  <span className="text-slate-900 font-semibold block text-xs">Full Width (Edge-to-Edge)</span>
                  <span className="text-[10px] text-slate-500 block">Stretch banner across full screen width</span>
                </div>
                <input
                  type="checkbox"
                  checked={Boolean(config.heroSlider.settings.fullWidth)}
                  onChange={(e) => updateSliderSettings({ fullWidth: e.target.checked })}
                  className="w-4 h-4 accent-slate-900 cursor-pointer rounded"
                />
              </div>

              {/* Height Selector */}
              <div>
                <label className="text-slate-600 block mb-1">Banner Height</label>
                <div className="grid grid-cols-3 gap-1">
                  {(['compact', 'standard', 'tall'] as const).map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => updateSliderSettings({ height: h })}
                      className={`py-1 text-xs rounded-lg border font-medium capitalize transition-all ${
                        (config.heroSlider.settings.height || 'standard') === h
                          ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {h}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-slate-700">Autoplay Slides</span>
                <input
                  type="checkbox"
                  checked={config.heroSlider.settings.autoPlay}
                  onChange={(e) => updateSliderSettings({ autoPlay: e.target.checked })}
                  className="w-4 h-4 accent-slate-900 cursor-pointer rounded"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-600 mb-1">
                  <span>Slide Duration</span>
                  <span className="font-mono text-slate-900 font-semibold">{config.heroSlider.settings.interval}s</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="10"
                  value={config.heroSlider.settings.interval || 4}
                  onChange={(e) => updateSliderSettings({ interval: Number(e.target.value) })}
                  className="w-full accent-slate-900 cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <div>
                  <label className="text-slate-600 block mb-1">Navigation Arrows</label>
                  <select
                    value={config.heroSlider.settings.arrows ? 'true' : 'false'}
                    onChange={(e) => updateSliderSettings({ arrows: e.target.value === 'true' })}
                    className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 text-slate-900"
                  >
                    <option value="true">Enabled</option>
                    <option value="false">Hidden</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-600 block mb-1">Pagination Dots</label>
                  <select
                    value={config.heroSlider.settings.dots ? 'true' : 'false'}
                    onChange={(e) => updateSliderSettings({ dots: e.target.value === 'true' })}
                    className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 text-slate-900"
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
                <span className="text-xs font-bold text-slate-900">
                  Slides Manager ({config.heroSlider.slides.length})
                </span>
                <button
                  type="button"
                  onClick={addSlide}
                  className="flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-900 text-white font-semibold text-[11px] hover:bg-slate-800 transition-all active:scale-95 shadow-2xs"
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
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs transition-all"
                  >
                    {/* Collapsible Header */}
                    <div
                      onClick={() => setExpandedSlideIndex(isExpanded ? null : idx)}
                      className="p-2.5 bg-slate-50/70 hover:bg-slate-100/60 cursor-pointer flex items-center justify-between border-b border-slate-100"
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        <span className="w-5 h-5 rounded-md bg-white border border-slate-200 flex items-center justify-center font-mono font-bold text-[10px] text-slate-700">
                          {idx + 1}
                        </span>
                        <span className="font-semibold text-slate-800 truncate text-[11px]">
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
                          className="p-1 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50"
                          title="Delete Slide"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5 text-slate-500" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-500" />}
                      </div>
                    </div>

                    {/* Slide Fields */}
                    {isExpanded && (
                      <div className="p-3 space-y-2.5 bg-white">
                        <div>
                          <label className="text-slate-600 font-medium block mb-1">Badge Tag</label>
                          <input
                            type="text"
                            value={slide.badge}
                            onChange={(e) => updateSlide(idx, { badge: e.target.value })}
                            placeholder="e.g. Executive Chauffeur"
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-slate-900 text-xs"
                          />
                        </div>

                        <div>
                          <label className="text-slate-600 font-medium block mb-1">Headline Title</label>
                          <input
                            type="text"
                            value={slide.title}
                            onChange={(e) => updateSlide(idx, { title: e.target.value })}
                            placeholder="Slide Title"
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-slate-900 text-xs"
                          />
                        </div>

                        <div>
                          <label className="text-slate-600 font-medium block mb-1">Subtitle / Description</label>
                          <textarea
                            rows={2}
                            value={slide.subtitle}
                            onChange={(e) => updateSlide(idx, { subtitle: e.target.value })}
                            placeholder="Description"
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-slate-900 text-xs"
                          />
                        </div>

                        <div>
                          <label className="text-slate-600 font-medium block mb-1">Image URL</label>
                          <input
                            type="text"
                            value={slide.imageUrl}
                            onChange={(e) => updateSlide(idx, { imageUrl: e.target.value })}
                            placeholder="https://..."
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-slate-900 text-[10px] font-mono"
                          />
                        </div>

                        {/* CTA Button Controls */}
                        <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-100">
                          <div>
                            <label className="text-slate-600 block mb-1">Button Text</label>
                            <input
                              type="text"
                              value={slide.btnText}
                              onChange={(e) => updateSlide(idx, { btnText: e.target.value })}
                              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-slate-900 text-xs"
                            />
                          </div>

                          <div>
                            <label className="text-slate-600 block mb-1">Button Action</label>
                            <select
                              value={slide.btnAction}
                              onChange={(e) => updateSlide(idx, { btnAction: e.target.value as any })}
                              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-slate-900 text-xs"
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
                            <label className="text-slate-600 block mb-1">Custom Link URL</label>
                            <input
                              type="text"
                              value={slide.customUrl || ''}
                              onChange={(e) => updateSlide(idx, { customUrl: e.target.value })}
                              placeholder="https://..."
                              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-slate-900 text-xs font-mono"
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
          <div className="space-y-3">
            <div>
              <label className="text-slate-700 font-medium block mb-1">Display Title / Name</label>
              <input
                type="text"
                value={config.brand.name}
                onChange={(e) => updateBrand({ name: e.target.value })}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900 focus:outline-none focus:border-slate-400"
              />
            </div>

            <div>
              <label className="text-slate-700 font-medium block mb-1">Tagline</label>
              <textarea
                rows={3}
                value={config.brand.tagline}
                onChange={(e) => updateBrand({ tagline: e.target.value })}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900 focus:outline-none focus:border-slate-400"
              />
            </div>

            <div>
              <label className="text-slate-700 font-medium block mb-1">City / Region</label>
              <input
                type="text"
                value={config.brand.locationText}
                onChange={(e) => updateBrand({ locationText: e.target.value })}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900 focus:outline-none focus:border-slate-400"
              />
            </div>

            <div>
              <label className="text-slate-700 font-medium block mb-1">Badge Text</label>
              <input
                type="text"
                value={config.brand.badge}
                onChange={(e) => updateBrand({ badge: e.target.value })}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900 focus:outline-none focus:border-slate-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-slate-700 font-medium block mb-1">Logo Shape</label>
                <select
                  value={config.brand.logoShape}
                  onChange={(e) => updateBrand({ logoShape: e.target.value as any })}
                  className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-slate-900"
                >
                  <option value="circle">Circle</option>
                  <option value="rounded">Squircle</option>
                  <option value="square">Square</option>
                </select>
              </div>

              <div>
                <label className="text-slate-700 font-medium block mb-1">Logo Glow</label>
                <select
                  value={config.brand.logoGlow ? 'true' : 'false'}
                  onChange={(e) => updateBrand({ logoGlow: e.target.value === 'true' })}
                  className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-slate-900"
                >
                  <option value="true">Glow On</option>
                  <option value="false">No Glow</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-slate-700 font-medium block mb-1">Logo Image URL</label>
              <input
                type="text"
                value={config.brand.logoUrl}
                onChange={(e) => updateBrand({ logoUrl: e.target.value })}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900 text-[11px] font-mono focus:outline-none focus:border-slate-400"
              />
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* QUICK CONTACT ACTIONS INSPECTOR */}
        {/* ========================================================================= */}
        {selectedWidget.type === 'quick-actions' && (
          <div className="space-y-3">
            <div>
              <label className="text-slate-700 font-medium block mb-1">Primary Call Phone</label>
              <input
                type="text"
                value={config.contact.primaryPhone}
                onChange={(e) => updateContact({ primaryPhone: e.target.value })}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900"
              />
            </div>

            <div>
              <label className="text-slate-700 font-medium block mb-1">Display Call Number</label>
              <input
                type="text"
                value={config.contact.displayPhone}
                onChange={(e) => updateContact({ displayPhone: e.target.value })}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900"
              />
            </div>

            <div>
              <label className="text-slate-700 font-medium block mb-1">WhatsApp Number</label>
              <input
                type="text"
                value={config.contact.whatsappPhone}
                onChange={(e) => updateContact({ whatsappPhone: e.target.value })}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900"
              />
            </div>

            <div>
              <label className="text-slate-700 font-medium block mb-1">Google Maps Link</label>
              <input
                type="text"
                value={config.contact.googleMapsUrl}
                onChange={(e) => updateContact({ googleMapsUrl: e.target.value })}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900"
              />
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAXI BOOKING INSPECTOR */}
        {/* ========================================================================= */}
        {selectedWidget.type === 'taxi-booking' && (
          <div className="space-y-4">
            {/* Vehicles Manager */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">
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
                  className="flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-900 text-white font-semibold text-[11px] shadow-2xs hover:bg-slate-800"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Car</span>
                </button>
              </div>

              {config.vehicles.map((veh, idx) => (
                <div key={veh.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex justify-between items-center">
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
                      className="font-bold text-slate-900 bg-white border border-slate-200 rounded px-1.5 py-0.5 text-xs flex-1 mr-2"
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
                      className="w-16 bg-white border border-slate-200 rounded px-1.5 py-0.5 text-right text-emerald-700 font-mono text-[10px]"
                    />

                    <button
                      type="button"
                      onClick={() => {
                        const newVehs = config.vehicles.filter((_, i) => i !== idx);
                        useBuilderStore.setState((s) => ({
                          config: { ...s.config, vehicles: newVehs },
                        }));
                      }}
                      className="ml-1 p-1 text-slate-400 hover:text-rose-600 rounded"
                    >
                      <Trash2 className="w-3 h-3" />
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
                      className="bg-white border border-slate-200 rounded px-2 py-0.5 text-[10px] text-slate-600"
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
                      className="bg-white border border-slate-200 rounded px-2 py-0.5 text-[10px] text-slate-600"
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
          <div className="space-y-3">
            <div>
              <label className="text-slate-700 font-medium block mb-1">Google Maps / Review URL</label>
              <input
                type="text"
                value={config.contact.googleMapsUrl}
                onChange={(e) => updateContact({ googleMapsUrl: e.target.value })}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900 text-xs"
              />
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* GALLERY INSPECTOR */}
        {/* ========================================================================= */}
        {selectedWidget.type === 'gallery' && (
          <div className="space-y-3">
            <div>
              <label className="text-slate-700 font-medium block mb-1">Gallery Title</label>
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
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900"
              />
            </div>

            <div>
              <label className="text-slate-700 font-medium block mb-1">Subtitle</label>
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
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900"
              />
            </div>

            <div className="space-y-2 pt-2">
              <span className="text-xs font-bold text-slate-900 block">Photos ({config.gallery?.items?.length || 0})</span>
              {config.gallery?.items?.map((item, idx) => (
                <div key={item.id} className="p-2 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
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
                      className="bg-white border border-slate-200 rounded px-1.5 py-0.5 text-xs text-slate-900 flex-1 mr-2"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const newItems = config.gallery!.items.filter((_, i) => i !== idx);
                        useBuilderStore.setState((s) => ({
                          config: { ...s.config, gallery: { ...s.config.gallery!, items: newItems } },
                        }));
                      }}
                      className="p-1 text-slate-400 hover:text-rose-600 rounded"
                    >
                      <Trash2 className="w-3 h-3" />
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
                    className="w-full bg-white border border-slate-200 rounded px-2 py-0.5 text-[10px] font-mono text-slate-600"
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
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <div>
                <h4 className="text-xs font-bold text-slate-800">Directory & Social Links</h4>
                <p className="text-[11px] text-slate-500">
                  {socialLinks.length} {socialLinks.length === 1 ? 'link' : 'links'} configured
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddSocialLink}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Row</span>
              </button>
            </div>

            {socialLinks.length === 0 ? (
              <div className="text-center py-8 px-4 rounded-xl border border-dashed border-slate-300 bg-slate-50/50">
                <p className="text-xs font-semibold text-slate-700">No links added yet</p>
                <p className="text-[11px] text-slate-500 mt-1 mb-3">Add links to your Instagram, WhatsApp, website, phone or maps.</p>
                <button
                  type="button"
                  onClick={handleAddSocialLink}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-xs cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add First Row</span>
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {socialLinks.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200/90 shadow-2xs space-y-2.5 transition-all hover:border-slate-300"
                  >
                    {/* Row Header */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-2xs">
                          <SocialIcon type={item.type} className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs font-bold text-slate-900 truncate">
                          {item.label || `Link #${idx + 1}`}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => handleMoveSocialLink(idx, 'up')}
                          title="Move up"
                          className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30 disabled:hover:text-slate-400 cursor-pointer disabled:cursor-not-allowed rounded"
                        >
                          <ChevronUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === socialLinks.length - 1}
                          onClick={() => handleMoveSocialLink(idx, 'down')}
                          title="Move down"
                          className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30 disabled:hover:text-slate-400 cursor-pointer disabled:cursor-not-allowed rounded"
                        >
                          <ChevronDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveSocialLink(idx)}
                          title="Delete row"
                          className="p-1 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer rounded ml-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Inputs */}
                    <div className="space-y-2 pt-1 border-t border-slate-200/60 text-xs">
                      {/* Icon selector */}
                      <div>
                        <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                          Choose Icon
                        </label>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                            <SocialIcon type={item.type} className="w-4 h-4" />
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
                            className="flex-1 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 font-medium cursor-pointer focus:outline-hidden focus:ring-1 focus:ring-blue-500"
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
                        <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                          Label
                        </label>
                        <input
                          type="text"
                          value={item.label || ''}
                          placeholder="e.g. Official Website or Instagram"
                          onChange={(e) => handleUpdateSocialLink(idx, { label: e.target.value })}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                        />
                      </div>

                      {/* URL Link Input */}
                      <div>
                        <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                          Link URL
                        </label>
                        <input
                          type="text"
                          value={item.url || ''}
                          placeholder="https://... or tel:... or mailto:..."
                          onChange={(e) => handleUpdateSocialLink(idx, { url: e.target.value })}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-mono text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                        />
                      </div>

                      {/* Subtitle / Handle */}
                      <div>
                        <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                          Subtitle / Handle <span className="font-normal text-slate-400">(optional)</span>
                        </label>
                        <input
                          type="text"
                          value={item.subtitle || ''}
                          placeholder="e.g. @dawlabs or dawlabs.in"
                          onChange={(e) => handleUpdateSocialLink(idx, { subtitle: e.target.value })}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={handleAddSocialLink}
                  className="w-full py-2 border border-dashed border-slate-300 hover:border-blue-400 hover:bg-blue-50/50 rounded-xl text-xs font-semibold text-slate-600 hover:text-blue-600 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Another Link</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* FOOTER INSPECTOR */}
        {/* ========================================================================= */}
        {selectedWidget.type === 'footer' && (
          <div className="space-y-3">
            <div>
              <label className="text-slate-700 font-medium block mb-1">Secondary Helpline Phone</label>
              <input
                type="text"
                value={config.contact.secondaryPhone}
                onChange={(e) => updateContact({ secondaryPhone: e.target.value })}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900"
              />
            </div>

            <div>
              <label className="text-slate-700 font-medium block mb-1">Display Helpline Text</label>
              <input
                type="text"
                value={config.contact.secondaryDisplayPhone}
                onChange={(e) => updateContact({ secondaryDisplayPhone: e.target.value })}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900"
              />
            </div>

            <div>
              <label className="text-slate-700 font-medium block mb-1">Agency Brand Name</label>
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
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900"
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-slate-700">Show &quot;Powered by&quot; attribution</span>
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
                className="w-4 h-4 accent-slate-900 cursor-pointer rounded"
              />
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
