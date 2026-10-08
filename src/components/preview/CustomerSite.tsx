import React from 'react';
import { AppConfig, WidgetInstance } from '../../types/config';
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

import { getComputedTheme } from '../../lib/themeUtils';

interface CustomerSiteProps {
  config: AppConfig;
}

export const CustomerSite: React.FC<CustomerSiteProps> = ({ config }) => {
  const { brand, contact, heroSlider, gallery, team, agencyBranding, activeWidgets } = config;
  const { theme } = brand;
  const t = getComputedTheme(theme);

  const renderWidget = (widget: WidgetInstance) => {
    if (!widget.enabled) return null;

    switch (widget.type) {
      case 'navbar':
        return (
          <NavbarWidget
            key={widget.id}
            brand={brand}
            contact={contact}
            navbar={config.navbar}
            theme={theme}
          />
        );
      case 'hero-header':
        return <HeroHeader key={widget.id} brand={brand} />;
      case 'quick-actions':
        return <QuickActions key={widget.id} contact={contact} theme={theme} quickActionsConfig={config.quickActions} />;
      case 'hero-slider':
        return <HeroSlider key={widget.id} slider={heroSlider} theme={theme} whatsappPhone={contact.whatsappPhone} />;
      case 'taxi-booking':
        return <TaxiBooking key={widget.id} config={config} />;
      case 'travel-booking':
        return <TravelBooking key={widget.id} config={config} />;
      case 'google-reviews':
        return (
          <GoogleReviews
            key={widget.id}
            theme={theme}
            reviewUrl={contact.googleMapsUrl}
            reviewsConfig={config.googleReviews}
            brandName={brand.name}
          />
        );
      case 'testimonials-slider':
        return (
          <TestimonialsSlider
            key={widget.id}
            theme={theme}
            config={config.testimonialsSlider}
          />
        );
      case 'gallery':
        return <GalleryWidget key={widget.id} gallery={gallery} theme={theme} />;
      case 'social-links':
        return <SocialLinksWidget key={widget.id} socialLinks={config.socialLinks} config={config.socialLinksConfig} theme={theme} />;
      case 'team-contacts':
        return <TeamContactsWidget key={widget.id} team={config.team} theme={theme} />;
      case 'pwa-install':
        return <PwaInstallWidget key={widget.id} brandName={brand.name} config={config.pwaInstall} theme={theme} />;
      case 'faq':
        return (
          <FaqWidget
            key={widget.id}
            theme={theme}
            config={config.faq}
            contact={contact}
          />
        );
      case 'contact-form':
        return (
          <ContactForm
            key={widget.id}
            config={config}
            formConfig={config.contactForm}
          />
        );
      case 'features':
        return (
          <FeaturesWidget
            key={widget.id}
            config={config}
            featuresConfig={config.features}
          />
        );
      case 'pricing':
        return (
          <PricingWidget
            key={widget.id}
            config={config}
            pricingConfig={config.pricing}
          />
        );
      case 'clients':
        return (
          <ClientsWidget
            key={widget.id}
            config={config.clients}
            theme={theme}
          />
        );
      case 'video-showcase':
        return (
          <VideoShowcase
            key={widget.id}
            config={config.videoShowcase}
            theme={theme}
          />
        );
      case 'location-map':
        return (
          <LocationMap
            key={widget.id}
            config={config.locationMap}
            theme={theme}
          />
        );
      case 'stats-counter':
        return (
          <StatsCounter
            key={widget.id}
            config={config.statsCounter}
            theme={theme}
          />
        );
      case 'how-it-works':
        return (
          <HowItWorks
            key={widget.id}
            config={config.howItWorks}
            theme={theme}
          />
        );
      case 'cta-banner':
        return (
          <CtaBanner
            key={widget.id}
            config={config.ctaBanner}
            theme={theme}
            whatsappPhone={contact.whatsappPhone}
            phone={contact.primaryPhone}
          />
        );
      case 'footer':
        return <FooterWidget key={widget.id} agency={agencyBranding} contact={contact} footerConfig={config.footer} brand={brand} theme={theme} />;
      default:
        return null;
    }
  };

  const enabledWidgets = activeWidgets.filter((w) => w.enabled);

  return (
    <div
      className="min-h-full w-full flex flex-col transition-colors duration-300 relative select-none"
      style={{
        backgroundColor: t.background,
        color: t.text,
        fontFamily: t.fontFamily,
      }}
    >
      {/* Subtle soft top radial gradient for depth */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-96 pointer-events-none opacity-40"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${t.primary}1f, transparent 70%)`,
        }}
      />

      {/* Optional Custom Background Image with Opacity & Blend */}
      {t.bgImageUrl && (
        <div
          className="absolute inset-0 pointer-events-none bg-cover bg-center transition-opacity duration-300"
          style={{
            backgroundImage: `url(${t.bgImageUrl})`,
            opacity: t.bgImageOpacity / 100,
          }}
        />
      )}

      {enabledWidgets.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center my-auto z-10">
          <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center mb-3">
            <svg className="w-6 h-6 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
              <line x1="12" x2="12" y1="8" y2="16"/>
              <line x1="8" x2="16" y1="12" y2="12"/>
            </svg>
          </div>
          <h3 className="text-sm font-bold text-slate-900 mb-1">Canvas is Clear</h3>
          <p className="text-xs text-slate-500 max-w-[240px] leading-relaxed">
            No sections on page. Click <strong className="text-slate-800">&quot;+ Add&quot;</strong> in the left sidebar to add Hero, Booking, or Sliders.
          </p>
        </div>
      ) : (
        /* Render active widgets in their exact custom order */
        <div className="w-full flex-1 flex flex-col relative z-10">
          {activeWidgets.map(renderWidget)}
        </div>
      )}
    </div>
  );
};

