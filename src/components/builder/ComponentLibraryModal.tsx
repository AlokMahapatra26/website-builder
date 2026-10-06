import React, { useState, useEffect, useRef } from 'react';
import { WidgetType } from '../../types/config';
import { useBuilderStore } from '../../store/useBuilderStore';
import { HeroHeader } from '../widgets/HeroHeader';
import { QuickActions } from '../widgets/QuickActions';
import { HeroSlider } from '../widgets/HeroSlider';
import { TaxiBooking } from '../widgets/TaxiBooking';
import { TravelBooking } from '../widgets/TravelBooking';
import { GoogleReviews } from '../widgets/GoogleReviews';
import { GalleryWidget } from '../widgets/GalleryWidget';
import { SocialLinksWidget } from '../widgets/SocialLinksWidget';
import { TeamContactsWidget } from '../widgets/TeamContactsWidget';
import { PwaInstallWidget } from '../widgets/PwaInstallWidget';
import { FooterWidget } from '../widgets/FooterWidget';
import { NavbarWidget } from '../widgets/NavbarWidget';
import {
  Search,
  X,
  Sparkles,
  Phone,
  Car,
  Compass,
  Star,
  Image as ImageIcon,
  Share2,
  Users,
  Smartphone,
  Building2,
  Sliders,
  Plus,
  CornerDownLeft,
  Menu,
} from 'lucide-react';

interface ComponentItem {
  type: WidgetType;
  label: string;
  desc: string;
  category: 'core' | 'booking' | 'media' | 'social' | 'utility';
  tag: string;
  icon: React.ReactNode;
  iconBg: string;
}

const COMPONENT_LIBRARY: ComponentItem[] = [
  {
    type: 'navbar',
    label: 'Navigation Bar',
    desc: 'Responsive header with brand identity, nav links, and mobile drawer.',
    category: 'core',
    tag: 'Navigation',
    icon: <Menu className="w-4 h-4 text-blue-600" />,
    iconBg: 'bg-blue-50/80 border-blue-200/60',
  },
  {
    type: 'hero-header',
    label: 'Hero Header',
    desc: 'Company identity, verified partner badge, tagline, and location.',
    category: 'core',
    tag: 'Brand',
    icon: <Sparkles className="w-4 h-4 text-violet-600" />,
    iconBg: 'bg-violet-50/80 border-violet-200/60',
  },
  {
    type: 'quick-actions',
    label: 'Contact Actions',
    desc: 'Direct calling, WhatsApp chat, and Google Maps directions.',
    category: 'core',
    tag: 'Contact',
    icon: <Phone className="w-4 h-4 text-emerald-600" />,
    iconBg: 'bg-emerald-50/80 border-emerald-200/60',
  },
  {
    type: 'hero-slider',
    label: 'Image Carousel',
    desc: 'Featured promotional slides with headline overlays and CTA buttons.',
    category: 'media',
    tag: 'Media',
    icon: <Sliders className="w-4 h-4 text-amber-600" />,
    iconBg: 'bg-amber-50/80 border-amber-200/60',
  },
  {
    type: 'taxi-booking',
    label: 'Ride Booking',
    desc: 'Trip type switcher, hourly packages, vehicle cards, and fare estimate.',
    category: 'booking',
    tag: 'Booking',
    icon: <Car className="w-4 h-4 text-sky-600" />,
    iconBg: 'bg-sky-50/80 border-sky-200/60',
  },
  {
    type: 'travel-booking',
    label: 'Tour Enquiry',
    desc: 'Curated holiday packages, passenger counters, and booking inquiry.',
    category: 'booking',
    tag: 'Tours',
    icon: <Compass className="w-4 h-4 text-indigo-600" />,
    iconBg: 'bg-indigo-50/80 border-indigo-200/60',
  },
  {
    type: 'google-reviews',
    label: 'Customer Reviews',
    desc: 'Star rating summary, verified customer reviews, and Google review CTA.',
    category: 'social',
    tag: 'Reviews',
    icon: <Star className="w-4 h-4 text-amber-500 fill-amber-500/20" />,
    iconBg: 'bg-amber-50/80 border-amber-200/60',
  },
  {
    type: 'gallery',
    label: 'Photo Gallery',
    desc: 'Category-filtered fleet, destination, and travel photo collection.',
    category: 'media',
    tag: 'Gallery',
    icon: <ImageIcon className="w-4 h-4 text-pink-600" />,
    iconBg: 'bg-pink-50/80 border-pink-200/60',
  },
  {
    type: 'social-links',
    label: 'Social & Directory Links',
    desc: 'Direct links to Instagram, official website, WhatsApp, and socials.',
    category: 'social',
    tag: 'Social',
    icon: <Share2 className="w-4 h-4 text-rose-600" />,
    iconBg: 'bg-rose-50/80 border-rose-200/60',
  },
  {
    type: 'team-contacts',
    label: 'Staff Directory',
    desc: 'Support coordinators with dedicated call and messaging channels.',
    category: 'core',
    tag: 'Team',
    icon: <Users className="w-4 h-4 text-teal-600" />,
    iconBg: 'bg-teal-50/80 border-teal-200/60',
  },
  {
    type: 'pwa-install',
    label: 'App Install Banner',
    desc: 'Prompt visitors to install the web app to their home screen.',
    category: 'utility',
    tag: 'Mobile',
    icon: <Smartphone className="w-4 h-4 text-purple-600" />,
    iconBg: 'bg-purple-50/80 border-purple-200/60',
  },
  {
    type: 'footer',
    label: 'Footer & Helpline',
    desc: 'Secondary support helpline, copyright, and agency attribution.',
    category: 'core',
    tag: 'Footer',
    icon: <Building2 className="w-4 h-4 text-slate-700" />,
    iconBg: 'bg-slate-100 border-slate-200/80',
  },
];

interface ComponentLibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (type: WidgetType) => void;
}

export const ComponentLibraryModal: React.FC<ComponentLibraryModalProps> = ({
  isOpen,
  onClose,
  onAdd,
}) => {
  const { config } = useBuilderStore();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeItem, setActiveItem] = useState<ComponentItem>(COMPONENT_LIBRARY[0]);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Fluid sliding pill state for category switcher (matching TopNavbar)
  const [pillStyle, setPillStyle] = useState({ left: 4, width: 44 });
  const tabRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
      setActiveItem(COMPONENT_LIBRARY[0]);
    } else {
      setSearch('');
      setSelectedCategory('all');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      const currentTab = tabRefs.current[selectedCategory];
      if (currentTab) {
        setPillStyle({
          left: currentTab.offsetLeft,
          width: currentTab.offsetWidth,
        });
      }
    }, 20);
    return () => clearTimeout(timer);
  }, [selectedCategory, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
      if (e.key === 'Enter' && isOpen && activeItem) {
        onAdd(activeItem.type);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeItem, onAdd, onClose]);

  if (!isOpen) return null;

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'core', label: 'Core' },
    { id: 'booking', label: 'Booking' },
    { id: 'media', label: 'Media' },
    { id: 'social', label: 'Social' },
    { id: 'utility', label: 'Utilities' },
  ];

  const filteredComponents = COMPONENT_LIBRARY.filter((item) => {
    const matchesSearch =
      item.label.toLowerCase().includes(search.toLowerCase()) ||
      item.desc.toLowerCase().includes(search.toLowerCase()) ||
      item.tag.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const { brand, contact, heroSlider, gallery, team, agencyBranding } = config;
  const { theme } = brand;

  const renderWidgetPreview = (type: WidgetType) => {
    switch (type) {
      case 'navbar':
        return (
          <NavbarWidget
            brand={brand}
            contact={contact}
            navbar={config.navbar}
            theme={theme}
          />
        );
      case 'hero-header':
        return <HeroHeader brand={brand} />;
      case 'quick-actions':
        return <QuickActions contact={contact} theme={theme} />;
      case 'hero-slider':
        return <HeroSlider slider={heroSlider} theme={theme} whatsappPhone={contact.whatsappPhone} />;
      case 'taxi-booking':
        return <TaxiBooking config={config} />;
      case 'travel-booking':
        return <TravelBooking config={config} />;
      case 'google-reviews':
        return <GoogleReviews theme={theme} reviewUrl={contact.googleMapsUrl} />;
      case 'gallery':
        return <GalleryWidget gallery={gallery} theme={theme} />;
      case 'social-links':
        return <SocialLinksWidget socialLinks={config.socialLinks} theme={theme} />;
      case 'team-contacts':
        return <TeamContactsWidget team={team} theme={theme} />;
      case 'pwa-install':
        return <PwaInstallWidget brandName={brand.name} theme={theme} />;
      case 'footer':
        return <FooterWidget agency={agencyBranding} contact={contact} theme={theme} />;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 select-none animate-in fade-in duration-200">
      {/* Soft Blurred Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modern Solid & Squarish SaaS Modal Shell */}
      <div className="relative bg-white border border-slate-200/90 rounded-xl w-full max-w-5xl h-[80vh] max-h-[700px] flex flex-col shadow-[0_24px_80px_-12px_rgba(15,23,42,0.18),0_0_0_1px_rgba(226,232,240,0.8)] overflow-hidden z-10 font-sans">
        
        {/* Top Header: Inset Search Bar & Close Button - Compact */}
        <div className="p-2.5 px-4 border-b border-slate-200/80 flex items-center gap-2.5 bg-white shrink-0">
          <div className="relative flex-1 flex items-center bg-slate-100/95 hover:bg-slate-100 focus-within:bg-white rounded-[5px] border border-slate-200/90 focus-within:border-slate-300 focus-within:shadow-2xs px-3 py-1.5 transition-all">
            <Search className="w-3.5 h-3.5 text-slate-400 shrink-0 mr-2" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search components (e.g. taxi, reviews, slider, booking)..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                const firstMatch = COMPONENT_LIBRARY.find(
                  (c) =>
                    c.label.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    c.tag.toLowerCase().includes(e.target.value.toLowerCase())
                );
                if (firstMatch) setActiveItem(firstMatch);
              }}
              className="flex-1 bg-transparent border-0 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none font-medium"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="text-slate-400 hover:text-slate-700 p-0.5 rounded-[3px] hover:bg-slate-200/60 transition-colors mr-1 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            )}
            <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[9px] font-mono font-medium text-slate-400 bg-white rounded-[3px] border border-slate-200/80 shadow-2xs">
              ESC
            </kbd>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-[5px] bg-slate-100/95 hover:bg-slate-200/80 text-slate-500 hover:text-slate-800 border border-slate-200/80 flex items-center justify-center transition-colors cursor-pointer shrink-0 shadow-2xs"
            title="Close (Esc)"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Master-Detail Split Workspace */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* LEFT PANE (50%): Category Tabs & Component Stack */}
          <div className="w-full sm:w-[50%] lg:w-[48%] border-r border-slate-150 flex flex-col h-full bg-slate-50/60">
            
            {/* Category Filter Bar with Squarish Compact Sliding Pill */}
            <div className="px-3 py-2 border-b border-slate-200/70 flex items-center justify-between bg-white shrink-0">
              <div className="relative flex items-center bg-slate-100/95 p-[2px] rounded-[5px] border border-slate-200/90 shadow-2xs select-none overflow-x-auto scrollbar-none">
                {/* Fluid sliding white indicator */}
                <div
                  className="absolute top-[2px] bottom-[2px] rounded-[3px] bg-white shadow-xs border border-slate-200/95 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none"
                  style={{
                    left: `${pillStyle.left}px`,
                    width: `${pillStyle.width}px`,
                  }}
                />

                {categories.map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      ref={(el) => {
                        tabRefs.current[cat.id] = el;
                      }}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`relative z-10 px-2.5 py-1 rounded-[3px] text-[11px] font-semibold transition-colors duration-200 outline-none focus:outline-none cursor-pointer ${
                        isActive
                          ? 'text-slate-900 font-bold'
                          : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              <span className="text-[10px] text-slate-400 font-medium px-1.5 shrink-0">
                {filteredComponents.length} items
              </span>
            </div>

            {/* Component List - Compact */}
            <div className="flex-1 overflow-y-auto p-2.5 space-y-1.5 scrollbar-thin">
              {filteredComponents.length === 0 ? (
                <div className="py-16 text-center flex flex-col items-center justify-center">
                  <div className="w-9 h-9 rounded-[5px] bg-slate-100 flex items-center justify-center text-slate-400 mb-2">
                    <Search className="w-4 h-4" />
                  </div>
                  <p className="text-xs font-semibold text-slate-700">No components match &quot;{search}&quot;</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Try searching for taxi, slider, reviews, or contact.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch('');
                      setSelectedCategory('all');
                    }}
                    className="mt-2.5 text-xs text-blue-600 hover:text-blue-700 font-medium hover:underline cursor-pointer"
                  >
                    Clear search filter
                  </button>
                </div>
              ) : (
                filteredComponents.map((item) => {
                  const isHoveredOrActive = activeItem?.type === item.type;
                  return (
                    <div
                      key={item.type}
                      onMouseEnter={() => setActiveItem(item)}
                      onClick={() => {
                        onAdd(item.type);
                        onClose();
                      }}
                      className={`group flex items-center justify-between p-2 px-2.5 rounded-[6px] border text-xs cursor-pointer transition-all duration-200 select-none ${
                        isHoveredOrActive
                          ? 'bg-white border-slate-300 shadow-sm ring-1 ring-slate-900/5'
                          : 'bg-white/80 border-slate-200/80 hover:bg-white hover:border-slate-300 hover:shadow-2xs'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0 pr-2">
                        {/* Soft Tinted Icon Badge */}
                        <div
                          className={`w-7 h-7 rounded-[5px] flex items-center justify-center shrink-0 border transition-all duration-200 ${item.iconBg} ${
                            isHoveredOrActive ? 'scale-105 shadow-2xs' : ''
                          }`}
                        >
                          {item.icon}
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-slate-900 truncate text-[11px]">
                              {item.label}
                            </span>
                            <span className="text-[9px] font-medium px-1.5 py-0.2 rounded-[3px] bg-slate-100 text-slate-500 border border-slate-200/60 shrink-0">
                              {item.tag}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-500 line-clamp-1 leading-normal">
                            {item.desc}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          className={`px-2 py-0.5 rounded-[4px] text-[10px] font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                            isHoveredOrActive
                              ? 'bg-slate-900 text-white shadow-xs'
                              : 'text-slate-500 bg-slate-100 hover:bg-slate-200 hover:text-slate-900 opacity-0 group-hover:opacity-100 border border-slate-200/60'
                          }`}
                        >
                          <Plus className="w-3 h-3" />
                          <span className="hidden sm:inline">Add</span>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* RIGHT PANE (52%): Real-Time Interactive Component Preview */}
          <div className="hidden sm:flex sm:flex-1 bg-[#fafbfc] flex-col h-full border-slate-150">
            
            {/* Preview Pane Header */}
            <div className="px-5 py-2.5 border-b border-slate-200/70 flex items-center justify-between bg-white shrink-0">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                <span>Live Component Stage</span>
              </div>
              {activeItem && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200/80">
                  {activeItem.tag}
                </span>
              )}
            </div>

            {/* Scrollable Live Component Render Stage with Mini Mockup Chassis */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center justify-center relative scrollbar-thin">
              {/* Subtle background stage pattern */}
              <div
                className="absolute inset-0 opacity-40 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.2) 1px, transparent 0)',
                  backgroundSize: '16px 16px',
                }}
              />

              {activeItem ? (
                <div className="w-full max-w-sm bg-white rounded-[8px] border border-slate-200/95 shadow-[0_10px_28px_rgba(0,0,0,0.05)] overflow-hidden pointer-events-none select-none transition-all z-10">
                  {/* Miniature Chassis Header */}
                  <div className="h-7 bg-slate-50/90 border-b border-slate-200/80 px-3 flex items-center gap-1.5 select-none">
                    <div className="w-2 h-2 rounded-full bg-rose-400/80" />
                    <div className="w-2 h-2 rounded-full bg-amber-400/80" />
                    <div className="w-2 h-2 rounded-full bg-emerald-400/80" />
                    <div className="flex-1 max-w-[130px] mx-auto bg-white rounded-[4px] h-4 border border-slate-200/70 flex items-center justify-center text-[9px] text-slate-400 font-medium truncate px-1">
                      {activeItem.label}
                    </div>
                  </div>

                  {/* Component Viewport */}
                  <div className="p-0.5 bg-[#f8fafc]">
                    {renderWidgetPreview(activeItem.type)}
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-400 z-10">Hover over any component to preview</p>
              )}
            </div>

            {/* Bottom Insert Action Bar - Compact */}
            <div className="p-3 px-4 border-t border-slate-200/80 bg-white flex items-center justify-between shrink-0 shadow-2xs">
              <div className="min-w-0 pr-4">
                <span className="text-[11px] font-bold text-slate-900 block truncate">
                  {activeItem?.label}
                </span>
                <span className="text-[10px] text-slate-500 block truncate">
                  Press <kbd className="font-mono text-[9px] bg-slate-100 px-1 py-0.5 rounded-[3px] border border-slate-200">Enter ↵</kbd> or click to add
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (activeItem) {
                    onAdd(activeItem.type);
                    onClose();
                  }
                }}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-[5px] text-[11px] font-semibold bg-slate-900 hover:bg-slate-800 text-white transition-all shadow-xs active:scale-98 cursor-pointer shrink-0"
              >
                <span>Insert Section</span>
                <CornerDownLeft className="w-3 h-3 text-slate-400" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
