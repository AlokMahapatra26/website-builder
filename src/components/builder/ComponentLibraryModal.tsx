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
import { TestimonialsSlider } from '../widgets/TestimonialsSlider';
import { FaqWidget } from '../widgets/FaqWidget';
import { ContactForm } from '../widgets/ContactForm';
import { FeaturesWidget } from '../widgets/FeaturesWidget';
import { PricingWidget } from '../widgets/PricingWidget';
import { ClientsWidget } from '../widgets/ClientsWidget';
import { VideoShowcase } from '../widgets/VideoShowcase';
import { LocationMap } from '../widgets/LocationMap';
import { StatsCounter } from '../widgets/StatsCounter';
import { HowItWorks } from '../widgets/HowItWorks';
import { CtaBanner } from '../widgets/CtaBanner';
import {
  Search,
  X,
  Sparkles,
  Zap,
  CreditCard,
  Briefcase,
  Video,
  MapPin,
  TrendingUp,
  ListOrdered,
  Megaphone,
  Phone,
  Mail,
  Car,
  Compass,
  Star,
  Quote,
  HelpCircle,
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
  category: 'core' | 'booking' | 'media' | 'social' | 'utility';
  tag: string;
  keywords: string[];
  icon: React.ReactNode;
  iconBg: string;
}

const COMPONENT_LIBRARY: ComponentItem[] = [
  {
    type: 'navbar',
    label: 'Navigation Bar',
    category: 'core',
    tag: 'Navigation',
    keywords: ['navbar', 'header', 'menu', 'nav', 'links', 'logo'],
    icon: <Menu className="w-3.5 h-3.5 text-blue-600" />,
    iconBg: 'bg-blue-50/80 border-blue-200/60',
  },
  {
    type: 'hero-header',
    label: 'Hero Header',
    category: 'core',
    tag: 'Brand',
    keywords: ['hero', 'header', 'brand', 'badge', 'title', 'tagline', 'location'],
    icon: <Sparkles className="w-3.5 h-3.5 text-violet-600" />,
    iconBg: 'bg-violet-50/80 border-violet-200/60',
  },
  {
    type: 'quick-actions',
    label: 'Contact Actions',
    category: 'core',
    tag: 'Contact',
    keywords: ['contact', 'call', 'phone', 'whatsapp', 'maps', 'directions'],
    icon: <Phone className="w-3.5 h-3.5 text-emerald-600" />,
    iconBg: 'bg-emerald-50/80 border-emerald-200/60',
  },
  {
    type: 'hero-slider',
    label: 'Image Carousel',
    category: 'media',
    tag: 'Media',
    keywords: ['slider', 'carousel', 'slides', 'banner', 'images', 'promo'],
    icon: <Sliders className="w-3.5 h-3.5 text-amber-600" />,
    iconBg: 'bg-amber-50/80 border-amber-200/60',
  },
  {
    type: 'features',
    label: 'Features & Capabilities',
    category: 'core',
    tag: 'Features',
    keywords: ['features', 'services', 'capabilities', 'benefits', 'grid', 'cards', 'icons', 'offerings'],
    icon: <Zap className="w-3.5 h-3.5 text-amber-500" />,
    iconBg: 'bg-amber-50/80 border-amber-200/60',
  },
  {
    type: 'pricing',
    label: 'Pricing & Plans',
    category: 'core',
    tag: 'Pricing',
    keywords: ['pricing', 'plans', 'tiers', 'subscription', 'rates', 'table', 'monthly', 'annual', 'cost'],
    icon: <CreditCard className="w-3.5 h-3.5 text-emerald-600" />,
    iconBg: 'bg-emerald-50/80 border-emerald-200/60',
  },
  {
    type: 'taxi-booking',
    label: 'Ride Booking',
    category: 'booking',
    tag: 'Booking',
    keywords: ['taxi', 'cab', 'ride', 'booking', 'fare', 'vehicle', 'car', 'fleet'],
    icon: <Car className="w-3.5 h-3.5 text-sky-600" />,
    iconBg: 'bg-sky-50/80 border-sky-200/60',
  },
  {
    type: 'travel-booking',
    label: 'Tour Enquiry',
    category: 'booking',
    tag: 'Tours',
    keywords: ['tour', 'travel', 'holiday', 'trip', 'package', 'enquiry'],
    icon: <Compass className="w-3.5 h-3.5 text-indigo-600" />,
    iconBg: 'bg-indigo-50/80 border-indigo-200/60',
  },
  {
    type: 'contact-form',
    label: 'Contact & Enquiry Form',
    category: 'booking',
    tag: 'Enquiry',
    keywords: ['contact', 'enquiry', 'form', 'inquiry', 'message', 'quote', 'support', 'help', 'whatsapp'],
    icon: <Mail className="w-3.5 h-3.5 text-rose-600" />,
    iconBg: 'bg-rose-50/80 border-rose-200/60',
  },
  {
    type: 'google-reviews',
    label: 'Customer Reviews',
    category: 'social',
    tag: 'Reviews',
    keywords: ['reviews', 'google', 'stars', 'ratings', 'feedback', 'testimonials'],
    icon: <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500/20" />,
    iconBg: 'bg-amber-50/80 border-amber-200/60',
  },
  {
    type: 'testimonials-slider',
    label: 'Sliding Testimonials',
    category: 'social',
    tag: 'Testimonials',
    keywords: ['testimonials', 'slider', 'carousel', 'reviews', 'stories', 'feedback', 'quotes', 'ratings'],
    icon: <Quote className="w-3.5 h-3.5 text-indigo-600" />,
    iconBg: 'bg-indigo-50/80 border-indigo-200/60',
  },
  {
    type: 'gallery',
    label: 'Photo Gallery',
    category: 'media',
    tag: 'Gallery',
    keywords: ['gallery', 'photos', 'images', 'portfolio', 'fleet', 'destinations'],
    icon: <ImageIcon className="w-3.5 h-3.5 text-pink-600" />,
    iconBg: 'bg-pink-50/80 border-pink-200/60',
  },
  {
    type: 'social-links',
    label: 'Social & Directory Links',
    category: 'social',
    tag: 'Social',
    keywords: ['social', 'links', 'instagram', 'facebook', 'youtube', 'website'],
    icon: <Share2 className="w-3.5 h-3.5 text-rose-600" />,
    iconBg: 'bg-rose-50/80 border-rose-200/60',
  },
  {
    type: 'team-contacts',
    label: 'Staff Directory',
    category: 'core',
    tag: 'Team',
    keywords: ['team', 'staff', 'coordinators', 'support', 'directors', 'agents'],
    icon: <Users className="w-3.5 h-3.5 text-teal-600" />,
    iconBg: 'bg-teal-50/80 border-teal-200/60',
  },
  {
    type: 'pwa-install',
    label: 'App Install Banner',
    category: 'utility',
    tag: 'Mobile',
    keywords: ['app', 'install', 'pwa', 'mobile', 'homescreen', 'download'],
    icon: <Smartphone className="w-3.5 h-3.5 text-purple-600" />,
    iconBg: 'bg-purple-50/80 border-purple-200/60',
  },
  {
    type: 'faq',
    label: 'FAQ & Help Center',
    category: 'utility',
    tag: 'FAQ',
    keywords: ['faq', 'questions', 'answers', 'help', 'support', 'terms', 'tolls', 'cancellation'],
    icon: <HelpCircle className="w-3.5 h-3.5 text-blue-600" />,
    iconBg: 'bg-blue-50/80 border-blue-200/60',
  },
  {
    type: 'clients',
    label: 'Client & Partner Logos',
    category: 'social',
    tag: 'Clients',
    keywords: ['clients', 'logos', 'partners', 'brands', 'companies', 'social proof', 'trust'],
    icon: <Briefcase className="w-3.5 h-3.5 text-blue-600" />,
    iconBg: 'bg-blue-50/80 border-blue-200/60',
  },
  {
    type: 'video-showcase',
    label: 'Video Showcase & Reels',
    category: 'media',
    tag: 'Video',
    keywords: ['video', 'youtube', 'vimeo', 'reel', 'player', 'showcase', 'tour', 'promo', 'trailer'],
    icon: <Video className="w-3.5 h-3.5 text-rose-600" />,
    iconBg: 'bg-rose-50/80 border-rose-200/60',
  },
  {
    type: 'location-map',
    label: 'Google Map & Location',
    category: 'core',
    tag: 'Location',
    keywords: ['map', 'location', 'google maps', 'directions', 'address', 'office', 'hub', 'navigation'],
    icon: <MapPin className="w-3.5 h-3.5 text-emerald-600" />,
    iconBg: 'bg-emerald-50/80 border-emerald-200/60',
  },
  {
    type: 'stats-counter',
    label: 'Stats & Impact Counter',
    category: 'social',
    tag: 'Trust',
    keywords: ['stats', 'counter', 'numbers', 'metrics', 'trips', 'rating', 'drivers', 'support'],
    icon: <TrendingUp className="w-3.5 h-3.5 text-indigo-600" />,
    iconBg: 'bg-indigo-50/80 border-indigo-200/60',
  },
  {
    type: 'how-it-works',
    label: 'How It Works (Process)',
    category: 'core',
    tag: 'Steps',
    keywords: ['how it works', 'process', 'steps', 'timeline', 'guide', 'order', 'flow'],
    icon: <ListOrdered className="w-3.5 h-3.5 text-amber-600" />,
    iconBg: 'bg-amber-50/80 border-amber-200/60',
  },
  {
    type: 'cta-banner',
    label: 'Offer & Promo CTA Banner',
    category: 'core',
    tag: 'Conversion',
    keywords: ['cta', 'banner', 'offer', 'discount', 'promo', 'coupon', 'timer', 'urgent', 'lead'],
    icon: <Megaphone className="w-3.5 h-3.5 text-rose-600" />,
    iconBg: 'bg-rose-50/80 border-rose-200/60',
  },
  {
    type: 'footer',
    label: 'Footer & Helpline',
    category: 'core',
    tag: 'Footer',
    keywords: ['footer', 'helpline', 'copyright', 'branding', 'powered by'],
    icon: <Building2 className="w-3.5 h-3.5 text-slate-700" />,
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
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.label.toLowerCase().includes(q) ||
      item.tag.toLowerCase().includes(q) ||
      item.keywords.some((k) => k.toLowerCase().includes(q));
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
        return <QuickActions contact={contact} theme={theme} quickActionsConfig={config.quickActions} />;
      case 'hero-slider':
        return <HeroSlider slider={heroSlider} theme={theme} whatsappPhone={contact.whatsappPhone} />;
      case 'taxi-booking':
        return <TaxiBooking config={config} />;
      case 'travel-booking':
        return <TravelBooking config={config} />;
      case 'google-reviews':
        return <GoogleReviews theme={theme} reviewUrl={contact.googleMapsUrl} reviewsConfig={config.googleReviews} brandName={brand.name} />;
      case 'testimonials-slider':
        return <TestimonialsSlider theme={theme} config={config.testimonialsSlider} />;
      case 'gallery':
        return <GalleryWidget gallery={gallery} theme={theme} />;
      case 'social-links':
        return <SocialLinksWidget socialLinks={config.socialLinks} config={config.socialLinksConfig} theme={theme} />;
      case 'team-contacts':
        return <TeamContactsWidget team={team} theme={theme} />;
      case 'pwa-install':
        return <PwaInstallWidget brandName={brand.name} config={config.pwaInstall} theme={theme} />;
      case 'faq':
        return <FaqWidget theme={theme} config={config.faq} contact={contact} />;
      case 'contact-form':
        return <ContactForm config={config} formConfig={config.contactForm} />;
      case 'features':
        return <FeaturesWidget config={config} featuresConfig={config.features} />;
      case 'pricing':
        return <PricingWidget config={config} pricingConfig={config.pricing} />;
      case 'clients':
        return <ClientsWidget config={config.clients} theme={theme} />;
      case 'video-showcase':
        return <VideoShowcase config={config.videoShowcase} theme={theme} />;
      case 'location-map':
        return <LocationMap config={config.locationMap} theme={theme} />;
      case 'stats-counter':
        return <StatsCounter config={config.statsCounter} theme={theme} />;
      case 'how-it-works':
        return <HowItWorks config={config.howItWorks} theme={theme} />;
      case 'cta-banner':
        return <CtaBanner config={config.ctaBanner} theme={theme} whatsappPhone={contact.whatsappPhone} phone={contact.primaryPhone} />;
      case 'footer':
        return <FooterWidget agency={agencyBranding} contact={contact} footerConfig={config.footer} brand={brand} theme={theme} />;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 select-none animate-in fade-in duration-150">
      {/* Soft Backdrop */}
      <div
        className="fixed inset-0 bg-[#080808]/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Webflow Modal Shell */}
      <div className="relative bg-white border border-[#d8d8d8] rounded-[8px] w-full max-w-5xl h-[80vh] max-h-[700px] flex flex-col shadow-2xl overflow-hidden z-10 font-sans">
        
        {/* Top Header: Inset Search Bar & Close Button */}
        <div className="p-2.5 px-4 border-b border-[#d8d8d8] flex items-center gap-2.5 bg-white shrink-0">
          <div className="relative flex-1 flex items-center bg-white rounded-[4px] border border-[#d8d8d8] focus-within:border-[#080808] px-3 py-1.5 transition-colors">
            <Search className="w-3.5 h-3.5 text-[#898989] shrink-0 mr-2" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search components..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                const firstMatch = COMPONENT_LIBRARY.find(
                  (c) =>
                    c.label.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    c.tag.toLowerCase().includes(e.target.value.toLowerCase()) ||
                    c.keywords.some((k) => k.toLowerCase().includes(e.target.value.toLowerCase()))
                );
                if (firstMatch) setActiveItem(firstMatch);
              }}
              className="flex-1 bg-transparent border-0 text-xs text-[#080808] placeholder:text-[#ababab] focus:outline-none font-medium"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="text-[#898989] hover:text-[#080808] p-0.5 rounded-[3px] hover:bg-[#f5f5f5] transition-colors mr-1 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            )}
            <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[9px] font-mono font-medium text-[#898989] bg-[#f5f5f5] rounded-[3px] border border-[#d8d8d8]">
              ESC
            </kbd>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-[4px] bg-white hover:bg-[#f5f5f5] text-[#5a5a5a] hover:text-[#080808] border border-[#d8d8d8] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            title="Close (Esc)"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Master-Detail Split Workspace */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* LEFT PANE (45%): Category Tabs & Component Stack */}
          <div className="w-full sm:w-[46%] lg:w-[44%] border-r border-[#d8d8d8] flex flex-col h-full bg-[#fafafa]">
            
            {/* Category Filter Bar with Webflow 4px Pill */}
            <div className="px-3 py-2 border-b border-[#d8d8d8] flex items-center bg-white shrink-0 overflow-x-auto scrollbar-none">
              <div className="relative flex items-center bg-[#f5f5f5] p-[2px] rounded-[4px] border border-[#d8d8d8] select-none">
                {/* Fluid sliding white indicator */}
                <div
                  className="absolute top-[2px] bottom-[2px] rounded-[3px] bg-white border border-[#d8d8d8] shadow-2xs transition-all duration-200 pointer-events-none"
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
                      className={`relative z-10 px-2.5 py-1 rounded-[3px] text-[11px] font-medium transition-colors duration-150 outline-none focus:outline-none cursor-pointer ${
                        isActive
                          ? 'text-[#080808] font-semibold'
                          : 'text-[#5a5a5a] hover:text-[#080808]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Component List */}
            <div className="flex-1 overflow-y-auto p-2 space-y-1 scrollbar-thin">
              {filteredComponents.length === 0 ? (
                <div className="py-16 text-center flex flex-col items-center justify-center">
                  <div className="w-8 h-8 rounded-[4px] bg-[#f5f5f5] flex items-center justify-center text-[#898989] mb-2 border border-[#d8d8d8]">
                    <Search className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-xs font-medium text-[#080808]">No components match &quot;{search}&quot;</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch('');
                      setSelectedCategory('all');
                    }}
                    className="mt-2 text-xs text-[#080808] hover:underline font-medium cursor-pointer"
                  >
                    Clear search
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
                      className={`group flex items-center justify-between p-2 px-2.5 rounded-[4px] border text-xs cursor-pointer transition-colors duration-150 select-none ${
                        isHoveredOrActive
                          ? 'bg-white border-[#080808] shadow-xs'
                          : 'bg-white border-[#d8d8d8] hover:border-[#898989]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0 pr-2">
                        {/* Soft Tinted Icon Badge */}
                        <div
                          className={`w-6 h-6 rounded-[3px] flex items-center justify-center shrink-0 border transition-all duration-150 ${item.iconBg}`}
                        >
                          {item.icon}
                        </div>

                        <span className="font-medium text-[#080808] truncate text-xs">
                          {item.label}
                        </span>
                      </div>

                      <span className="text-[10px] font-mono text-[#898989] group-hover:text-[#5a5a5a] transition-colors shrink-0">
                        {item.tag}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* RIGHT PANE (55%): Real-Time Interactive Component Preview */}
          <div className="hidden sm:flex sm:flex-1 bg-[#f5f5f5] flex-col h-full">
            
            {/* Scrollable Live Component Render Stage */}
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
                <div className="w-full max-w-sm bg-white rounded-[8px] border border-[#d8d8d8] shadow-sm overflow-hidden pointer-events-none select-none transition-all z-10">
                  <div className="p-0.5 bg-[#ffffff]">
                    {renderWidgetPreview(activeItem.type)}
                  </div>
                </div>
              ) : (
                <p className="text-xs text-[#898989] z-10">Select any component to preview</p>
              )}
            </div>

            {/* Bottom Insert Action Bar */}
            <div className="p-3 px-4 border-t border-[#d8d8d8] bg-white flex items-center justify-between shrink-0">
              <span className="text-xs font-semibold text-[#080808] truncate">
                {activeItem?.label}
              </span>

              <button
                type="button"
                onClick={() => {
                  if (activeItem) {
                    onAdd(activeItem.type);
                    onClose();
                  }
                }}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-[4px] text-xs font-medium bg-[#080808] hover:bg-[#202020] text-white transition-colors cursor-pointer shrink-0 shadow-xs"
              >
                <span>Insert Component</span>
                <CornerDownLeft className="w-3 h-3 text-white/70" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
