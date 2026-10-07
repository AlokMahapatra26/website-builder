export interface ThemeConfig {
  primary: string;
  primaryHover?: string;
  primaryContrast?: string;
  background: string;
  cardBg: string;
  text: string;
  muted: string;
  border: string;
  accent?: string;
  cardRadius: string;
  buttonRadius: string;
  pattern?: string;
  bgImageUrl?: string;
  bgImageOpacity?: number;
  fontFamily?: string;
}

export interface BrandConfig {
  name: string;
  shortName: string;
  tagline: string;
  locationText: string;
  badge: string;
  logoUrl: string;
  logoShape: 'circle' | 'rounded' | 'square' | 'squircle' | 'custom';
  logoRadius: string;
  logoGlow: boolean;
  logoSize?: number;
  logoBorderWidth?: number;
  logoBorderColor?: string;
  alignment?: 'center' | 'left' | 'right';
  theme: ThemeConfig;
}

export interface ContactConfig {
  primaryPhone: string;
  displayPhone: string;
  whatsappPhone: string;
  secondaryPhone: string;
  secondaryDisplayPhone: string;
  email: string;
  address: string;
  googleMapsUrl: string;
}

export interface RideOption {
  id: string;
  label: string;
  default?: boolean;
  hasHourlyPackages?: boolean;
}

export interface HourlyPackage {
  id: string;
  hours: string;
  km: string;
  default?: boolean;
}

export interface Vehicle {
  id: string;
  name: string;
  capacity: string;
  luggage: string;
  default?: boolean;
  pricePerKm?: string;
  image?: string;
}

export interface SocialLink {
  type: string;
  label: string;
  subtitle?: string;
  url: string;
}

export interface HeroSlide {
  imageUrl: string;
  badge: string;
  title: string;
  subtitle: string;
  btnText: string;
  btnAction: 'booking' | 'whatsapp' | 'call' | 'custom';
  customUrl?: string;
}

export interface HeroSliderConfig {
  title: string;
  subtitle: string;
  settings: {
    autoPlay: boolean;
    interval: number;
    height: 'compact' | 'standard' | 'tall';
    effect: 'slide' | 'fade';
    overlayStyle: 'gradient' | 'dim' | 'none';
    arrows: boolean;
    dots: boolean;
    borderRadius: 'rounded' | 'sharp' | 'full';
    fullWidth?: boolean;
    showHeading?: boolean;
  };
  slides: HeroSlide[];
}

export interface AgencyBranding {
  showPoweredBy: boolean;
  agencyName: string;
  agencyLink: string;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  title: string;
  category: 'fleet' | 'destinations' | 'tours' | 'all';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  phone: string;
  whatsapp?: string;
  avatar?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface NavbarConfig {
  sticky: boolean;
  showLogo: boolean;
  ctaText: string;
  ctaAction: 'booking' | 'call' | 'whatsapp';
  links: NavLink[];
}

export type WidgetType =
  | 'navbar'
  | 'hero-header'
  | 'quick-actions'
  | 'hero-slider'
  | 'taxi-booking'
  | 'travel-booking'
  | 'google-reviews'
  | 'testimonials-slider'
  | 'faq'
  | 'gallery'
  | 'social-links'
  | 'team-contacts'
  | 'pwa-install'
  | 'footer';

export interface WidgetInstance {
  id: string;
  type: WidgetType;
  enabled: boolean;
  customTitle?: string;
  settings?: Record<string, any>;
}

export interface AppConfig {
  $schema?: string;
  template: 'taxi' | 'travel' | 'custom';
  brand: BrandConfig;
  contact: ContactConfig;
  navbar?: NavbarConfig;
  rides: RideOption[];
  hourlyPackages: HourlyPackage[];
  vehicles: Vehicle[];
  socialLinks: SocialLink[];
  vcard?: {
    fn: string;
    org: string;
    title: string;
    note: string;
  };
  heroSlider: HeroSliderConfig;
  gallery?: {
    title: string;
    subtitle: string;
    items: GalleryItem[];
  };
  team?: {
    title: string;
    subtitle: string;
    members: TeamMember[];
  };
  googleReviews?: GoogleReviewsConfig;
  testimonialsSlider?: TestimonialsConfig;
  faq?: FaqConfig;
  agencyBranding: AgencyBranding;
  activeWidgets: WidgetInstance[];
}

export interface GoogleReviewItem {
  id: string;
  author: string;
  role?: string;
  rating: number;
  timeAgo: string;
  comment: string;
  avatarText?: string;
  avatarBg?: string;
}

export interface GoogleReviewsConfig {
  overallRating: number;
  totalReviews: number;
  badgeTitle?: string;
  items?: GoogleReviewItem[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  avatarUrl?: string;
  avatarInitials?: string;
  avatarBg?: string;
  verified?: boolean;
}

export interface TestimonialsConfig {
  title?: string;
  subtitle?: string;
  direction?: 'left' | 'right';
  autoPlay?: boolean;
  interval?: number;
  items: TestimonialItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface FaqConfig {
  title?: string;
  subtitle?: string;
  showContactCta?: boolean;
  ctaText?: string;
  items: FaqItem[];
}

export type DeviceMode = 'phone' | 'tablet' | 'desktop';

