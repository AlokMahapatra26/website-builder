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
  Eye,
  Menu,
} from 'lucide-react';

interface ComponentItem {
  type: WidgetType;
  label: string;
  desc: string;
  category: 'core' | 'booking' | 'media' | 'social' | 'utility';
  tag: string;
  icon: React.ReactNode;
}

const COMPONENT_LIBRARY: ComponentItem[] = [
  {
    type: 'navbar',
    label: 'Navigation Bar',
    desc: 'Responsive header with brand logo, nav links, and mobile hamburger drawer.',
    category: 'core',
    tag: 'Navigation',
    icon: <Menu className="w-4 h-4 text-zinc-700" />,
  },
  {
    type: 'hero-header',
    label: 'Hero Header',
    desc: 'Company identity, verified badge, tagline, and location.',
    category: 'core',
    tag: 'Brand',
    icon: <Sparkles className="w-4 h-4 text-zinc-700" />,
  },
  {
    type: 'quick-actions',
    label: 'Contact Actions',
    desc: 'Direct calling, WhatsApp chat, and Google Maps directions.',
    category: 'core',
    tag: 'Contact',
    icon: <Phone className="w-4 h-4 text-zinc-700" />,
  },
  {
    type: 'hero-slider',
    label: 'Image Carousel',
    desc: 'Featured promotion slides with headline overlays and action links.',
    category: 'media',
    tag: 'Media',
    icon: <Sliders className="w-4 h-4 text-zinc-700" />,
  },
  {
    type: 'taxi-booking',
    label: 'Ride Booking',
    desc: 'Trip type switcher, hourly rental options, vehicle cards, and dispatch.',
    category: 'booking',
    tag: 'Booking',
    icon: <Car className="w-4 h-4 text-zinc-700" />,
  },
  {
    type: 'travel-booking',
    label: 'Tour Enquiry',
    desc: 'Holiday packages, passenger counters, and itinerary inquiry form.',
    category: 'booking',
    tag: 'Booking',
    icon: <Compass className="w-4 h-4 text-zinc-700" />,
  },
  {
    type: 'google-reviews',
    label: 'Customer Reviews',
    desc: 'Star ratings, verified customer testimonial, and review CTA.',
    category: 'social',
    tag: 'Reviews',
    icon: <Star className="w-4 h-4 text-zinc-700" />,
  },
  {
    type: 'gallery',
    label: 'Photo Gallery',
    desc: 'Category-filtered fleet, destination, and trip photo grid.',
    category: 'media',
    tag: 'Media',
    icon: <ImageIcon className="w-4 h-4 text-zinc-700" />,
  },
  {
    type: 'social-links',
    label: 'Social Profiles',
    desc: 'Direct links to Instagram, official website, and external directory.',
    category: 'social',
    tag: 'Social',
    icon: <Share2 className="w-4 h-4 text-zinc-700" />,
  },
  {
    type: 'team-contacts',
    label: 'Staff Directory',
    desc: 'Support coordinators with dedicated call and messaging buttons.',
    category: 'core',
    tag: 'Support',
    icon: <Users className="w-4 h-4 text-zinc-700" />,
  },
  {
    type: 'pwa-install',
    label: 'App Install Banner',
    desc: 'Mobile home-screen installation prompt for faster access.',
    category: 'utility',
    tag: 'Mobile',
    icon: <Smartphone className="w-4 h-4 text-zinc-700" />,
  },
  {
    type: 'footer',
    label: 'Footer & Helpline',
    desc: 'Secondary support helpline and agency attribution.',
    category: 'core',
    tag: 'Footer',
    icon: <Building2 className="w-4 h-4 text-zinc-700" />,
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
  }, [isOpen, onClose, onAdd, activeItem]);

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
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const query = search.toLowerCase().trim();
    if (!query) return matchesCategory;

    const matchesSearch =
      item.label.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query) ||
      item.tag.toLowerCase().includes(query) ||
      item.type.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const renderWidgetPreview = (type: WidgetType) => {
    const { brand, contact, heroSlider, gallery, team, agencyBranding } = config;
    const { theme } = brand;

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 select-none animate-in fade-in duration-150">
      {/* Dim Minimal Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      {/* High-End Master-Detail Command Window (Figma/Framer Style) */}
      <div className="relative bg-white border border-neutral-200/90 rounded-2xl w-full max-w-5xl h-[84vh] flex flex-col shadow-[0_24px_70px_-15px_rgba(0,0,0,0.15)] overflow-hidden z-10 font-sans">
        
        {/* Top Header & Search Bar Combined */}
        <div className="p-3.5 px-4 border-b border-neutral-150 flex items-center gap-3 bg-white shrink-0">
          <Search className="w-4 h-4 text-neutral-400 shrink-0 ml-1" />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Type to search components (e.g. taxi, reviews, slider, booking)..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              const firstMatch = COMPONENT_LIBRARY.find((c) =>
                c.label.toLowerCase().includes(e.target.value.toLowerCase())
              );
              if (firstMatch) setActiveItem(firstMatch);
            }}
            className="flex-1 bg-transparent border-0 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-0 font-medium"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="text-neutral-400 hover:text-neutral-700 p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-[10px] font-mono text-neutral-400 bg-neutral-100 rounded border border-neutral-200">
            ESC
          </kbd>
        </div>

        {/* Master-Detail Split Workspace */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* LEFT PANE (55%): Category Tabs & Component List */}
          <div className="w-full sm:w-[54%] border-r border-neutral-150 flex flex-col h-full bg-white">
            
            {/* Minimal Filter Tabs */}
            <div className="px-3 py-2 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/60 shrink-0">
              <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-2.5 py-1 text-xs rounded-lg transition-colors font-medium ${
                        isActive
                          ? 'bg-neutral-900 text-white shadow-2xs'
                          : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              <span className="text-[11px] text-neutral-400 font-medium px-2 shrink-0">
                {filteredComponents.length} items
              </span>
            </div>

            {/* Component List */}
            <div className="flex-1 overflow-y-auto p-3 space-y-1.5 scrollbar-thin">
              {filteredComponents.length === 0 ? (
                <div className="py-16 text-center flex flex-col items-center justify-center">
                  <p className="text-xs text-neutral-400">No components found for &quot;{search}&quot;</p>
                  <button
                    onClick={() => {
                      setSearch('');
                      setSelectedCategory('all');
                    }}
                    className="mt-3 text-xs text-neutral-700 underline font-medium"
                  >
                    Clear filter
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
                      className={`group flex items-center justify-between p-2.5 rounded-xl border text-xs cursor-pointer transition-all duration-100 select-none ${
                        isHoveredOrActive
                          ? 'bg-neutral-50 border-neutral-900 shadow-2xs ring-1 ring-neutral-900/10'
                          : 'bg-white border-neutral-200/70 hover:border-neutral-300 hover:bg-neutral-50/50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0 pr-2">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                            isHoveredOrActive
                              ? 'bg-white border border-neutral-300 text-neutral-900 shadow-2xs'
                              : 'bg-neutral-100 border border-neutral-200/60 text-neutral-600'
                          }`}
                        >
                          {item.icon}
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-semibold text-neutral-900 truncate">
                              {item.label}
                            </span>
                            <span className="text-[10px] text-neutral-400 font-mono">
                              {item.tag}
                            </span>
                          </div>
                          <p className="text-[11px] text-neutral-500 truncate max-w-[280px]">
                            {item.desc}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                            isHoveredOrActive
                              ? 'bg-neutral-900 text-white shadow-2xs'
                              : 'text-neutral-400 opacity-0 group-hover:opacity-100'
                          }`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Add</span>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* RIGHT PANE (46%): Real-Time Interactive Component Preview */}
          <div className="hidden sm:flex sm:w-[46%] bg-neutral-50/70 flex-col h-full border-neutral-150">
            
            {/* Preview Pane Header */}
            <div className="px-4 py-2.5 border-b border-neutral-150 flex items-center justify-between bg-white shrink-0">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-700">
                <Eye className="w-3.5 h-3.5 text-neutral-400" />
                <span>Live Preview</span>
              </div>
              {activeItem && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-100 text-neutral-600 border border-neutral-200">
                  {activeItem.label}
                </span>
              )}
            </div>

            {/* Scrollable Live Component Render Box */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col items-center justify-center scrollbar-thin">
              {activeItem ? (
                <div className="w-full max-w-sm bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden pointer-events-none select-none transition-all">
                  <div className="transform scale-[0.95] origin-top">
                    {renderWidgetPreview(activeItem.type)}
                  </div>
                </div>
              ) : (
                <p className="text-xs text-neutral-400">Hover over any component to preview</p>
              )}
            </div>

            {/* Bottom Insert Action Card */}
            <div className="p-3.5 border-t border-neutral-150 bg-white flex items-center justify-between shrink-0">
              <div>
                <span className="text-xs font-bold text-neutral-900 block truncate max-w-[180px]">
                  {activeItem?.label}
                </span>
                <span className="text-[10px] text-neutral-400">Hover to preview, click to insert</span>
              </div>

              <button
                onClick={() => {
                  if (activeItem) {
                    onAdd(activeItem.type);
                    onClose();
                  }
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-neutral-900 text-white hover:bg-neutral-800 transition-all shadow-xs active:scale-95 cursor-pointer"
              >
                <span>Insert Section</span>
                <CornerDownLeft className="w-3 h-3 text-neutral-400" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
