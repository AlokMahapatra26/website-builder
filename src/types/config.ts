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
  fontSize?: 'small' | 'medium' | 'large';
  showAmbientGlow?: boolean;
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
    fontSize?: 'small' | 'medium' | 'large';
    showCounter?: boolean;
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
  description?: string;
}

export interface GalleryConfig {
  badge?: string;
  title: string;
  subtitle: string;
  fontSize?: 'small' | 'medium' | 'large';
  columns?: 2 | 3 | 4;
  items: GalleryItem[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  phone: string;
  whatsapp?: string;
  avatar?: string;
}

export interface TeamConfig {
  badge?: string;
  title: string;
  subtitle: string;
  fontSize?: 'small' | 'medium' | 'large';
  columns?: 1 | 2 | 3;
  members: TeamMember[];
}

export interface SocialLinksSectionConfig {
  badge?: string;
  title?: string;
  subtitle?: string;
  fontSize?: 'small' | 'medium' | 'large';
}

export interface PwaInstallConfig {
  badge?: string;
  title?: string;
  subtitle?: string;
  buttonText?: string;
  fontSize?: 'small' | 'medium' | 'large';
}

export interface FooterConfig {
  fontSize?: 'small' | 'medium' | 'large';
  copyrightText?: string;
  showHelpline?: boolean;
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
  | 'features'
  | 'pricing'
  | 'taxi-booking'
  | 'travel-booking'
  | 'contact-form'
  | 'google-reviews'
  | 'testimonials-slider'
  | 'faq'
  | 'gallery'
  | 'social-links'
  | 'team-contacts'
  | 'pwa-install'
  | 'clients'
  | 'video-showcase'
  | 'location-map'
  | 'stats-counter'
  | 'how-it-works'
  | 'cta-banner'
  | 'footer';

export interface StatItem {
  id: string;
  value: string;
  label: string;
  description?: string;
  icon?: string;
}

export interface StatsCounterConfig {
  badge?: string;
  title?: string;
  subtitle?: string;
  style?: 'cards' | 'minimal' | 'banner';
  fontSize?: 'small' | 'medium' | 'large';
  items: StatItem[];
}

export interface StepItem {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  icon?: string;
}

export interface HowItWorksConfig {
  badge?: string;
  title?: string;
  subtitle?: string;
  fontSize?: 'small' | 'medium' | 'large';
  ctaText?: string;
  ctaUrl?: string;
  steps: StepItem[];
}

export interface CtaBannerConfig {
  badge?: string;
  title?: string;
  subtitle?: string;
  promoCode?: string;
  discountText?: string;
  showTimer?: boolean;
  timerMinutes?: number;
  primaryButtonText?: string;
  primaryButtonAction?: 'whatsapp' | 'call' | 'booking' | 'link';
  primaryButtonUrl?: string;
  secondaryButtonText?: string;
  secondaryButtonAction?: 'call' | 'whatsapp' | 'link';
  secondaryButtonUrl?: string;
  style?: 'gradient' | 'glass' | 'solid';
  fontSize?: 'small' | 'medium' | 'large';
}

export interface LocationMapConfig {
  badge?: string;
  title?: string;
  subtitle?: string;
  mapEmbedUrl: string;
  address?: string;
  city?: string;
  phone?: string;
  workingHours?: string;
  directionsUrl?: string;
  layout?: 'split' | 'full';
  height?: number;
  fontSize?: 'small' | 'medium' | 'large';
  showInfoCard?: boolean;
}

export interface VideoShowcaseConfig {
  badge?: string;
  title?: string;
  subtitle?: string;
  videoUrl: string;
  posterUrl?: string;
  aspectRatio?: '16/9' | '9/16' | '4/3';
  autoplay?: boolean;
  loop?: boolean;
  muted?: boolean;
  fontSize?: 'small' | 'medium' | 'large';
  ctaText?: string;
  ctaUrl?: string;
}

export interface ClientLogoItem {
  id: string;
  name: string;
  logoUrl?: string;
  brandPreset?: string;
  websiteUrl?: string;
}

export interface ClientsConfig {
  badge?: string;
  title?: string;
  subtitle?: string;
  fontSize?: 'small' | 'medium' | 'large';
  layout?: 'marquee' | 'grid';
  direction?: 'left' | 'right';
  speed?: number;
  grayscale?: boolean;
  items: ClientLogoItem[];
}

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
  gallery?: GalleryConfig;
  team?: TeamConfig;
  socialLinksConfig?: SocialLinksSectionConfig;
  pwaInstall?: PwaInstallConfig;
  clients?: ClientsConfig;
  videoShowcase?: VideoShowcaseConfig;
  locationMap?: LocationMapConfig;
  statsCounter?: StatsCounterConfig;
  howItWorks?: HowItWorksConfig;
  ctaBanner?: CtaBannerConfig;
  footer?: FooterConfig;
  googleReviews?: GoogleReviewsConfig;
  testimonialsSlider?: TestimonialsConfig;
  faq?: FaqConfig;
  contactForm?: ContactFormConfig;
  features?: FeaturesConfig;
  pricing?: PricingConfig;
  quickActions?: QuickActionsConfig;
  taxiBooking?: TaxiBookingConfig;
  travelBooking?: TravelBookingConfig;
  agencyBranding: AgencyBranding;
  activeWidgets: WidgetInstance[];
}

export interface TaxiBookingConfig {
  badge?: string;
  title?: string;
  subtitle?: string;
  fontSize?: 'small' | 'medium' | 'large';
  submitButtonText?: string;
}

export interface TourPackage {
  id: string;
  name: string;
  duration: string;
  price: string;
  badge?: string;
}

export interface TravelBookingConfig {
  badge?: string;
  title?: string;
  subtitle?: string;
  fontSize?: 'small' | 'medium' | 'large';
  submitButtonText?: string;
  packages: TourPackage[];
}

export interface PricingTier {
  id: string;
  name: string;
  tagline?: string;
  priceMonthly: string;
  priceYearly?: string;
  currency?: string;
  billingPeriod?: string;
  highlighted?: boolean;
  badge?: string;
  ctaText: string;
  ctaUrl?: string;
  features: string[];
}

export interface PricingConfig {
  badge?: string;
  title: string;
  subtitle?: string;
  enableBillingToggle?: boolean;
  yearlyDiscountBadge?: string;
  tiers: PricingTier[];
}

export interface QuickActionChannelConfig {
  enabled?: boolean;
  label?: string;
  subtitle?: string;
  badge?: string;
}

export interface QuickActionsConfig {
  showHeading?: boolean;
  badge?: string;
  title?: string;
  subtitle?: string;
  layout?: 'cards' | 'pills' | 'compact';
  showStatusDot?: boolean;
  phone?: QuickActionChannelConfig;
  whatsapp?: QuickActionChannelConfig;
  email?: QuickActionChannelConfig;
  maps?: QuickActionChannelConfig;
}

export interface FeatureItem {
  id: string;
  icon: string; // e.g. 'Zap', 'ShieldCheck', 'Sparkles', 'Layers', 'Globe', 'Cpu', 'BarChart', 'Clock', 'Smartphone', 'CheckCircle', 'Star', 'Heart'
  title: string;
  description: string;
  badge?: string;
  linkText?: string;
  linkUrl?: string;
}

export interface FeaturesConfig {
  badge?: string;
  title: string;
  subtitle?: string;
  columns?: 2 | 3 | 4;
  align?: 'left' | 'center';
  cardStyle?: 'bordered' | 'flat' | 'gradient';
  items: FeatureItem[];
}

export type FormFieldType = 'text' | 'tel' | 'number' | 'email' | 'date' | 'time' | 'select' | 'textarea';

export interface FormFieldItem {
  id: string;
  label: string;
  type: FormFieldType;
  placeholder?: string;
  required?: boolean;
  options?: string[]; // for select dropdown
  halfWidth?: boolean;
}

export interface ContactFormConfig {
  badge?: string;
  title?: string;
  subtitle?: string;
  fontSize?: 'small' | 'medium' | 'large';
  responseTimeText?: string;
  submitButtonText?: string;
  showContactInfoCard?: boolean;
  directWhatsApp?: boolean;
  privacyText?: string;
  fields?: FormFieldItem[];
  topics?: string[];
  quickPrompts?: string[];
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
  badge?: string;
  title?: string;
  subtitle?: string;
  fontSize?: 'small' | 'medium' | 'large';
  showContactCta?: boolean;
  ctaText?: string;
  items: FaqItem[];
}

export type DeviceMode = 'phone' | 'tablet' | 'desktop';

