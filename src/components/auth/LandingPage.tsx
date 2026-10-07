import React, { useState } from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import {
  ArrowRight,
  Sparkles,
  Smartphone,
  Palette,
  Download,
  CheckCircle2,
  X,
  Layers,
  Zap,
  Globe,
  Sliders,
  AlertCircle,
} from 'lucide-react';

interface LandingPageProps {
  onNavigateEditor: () => void;
  onNavigateProfile?: () => void;
  initialAuthOpen?: boolean;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigateEditor,
  onNavigateProfile,
  initialAuthOpen = false,
}) => {
  const { login, register, error, clearError, isAuthenticated, user } = useAuthStore();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(initialAuthOpen);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setIsLoading(true);

    let success = false;
    if (authMode === 'signup') {
      success = await register(name, email, password);
    } else {
      success = await login(email, password);
    }

    setIsLoading(false);
    if (success) {
      setIsAuthModalOpen(false);
      onNavigateEditor();
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#ffffff] text-[#080808] font-sans selection:bg-[#080808] selection:text-white">
      {/* 1. Top Navbar */}
      <header className="sticky top-0 z-40 w-full bg-[#ffffff]/90 backdrop-blur-md border-b border-[#d8d8d8]">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-[4px] bg-[#080808] flex items-center justify-center text-white shadow-2xs">
              <Layers className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-semibold text-xs tracking-tight text-[#080808] uppercase">
              Website Builder
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            {isAuthenticated && user ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onNavigateProfile}
                  className="flex items-center gap-1.5 text-xs font-medium text-[#363636] hover:text-[#080808] px-2.5 py-1.5 rounded-[4px] border border-[#d8d8d8] bg-white hover:bg-[#f5f5f5] transition-colors cursor-pointer"
                  title="View Profile & Saved Sites"
                >
                  <span className="w-4 h-4 rounded-[2px] bg-[#080808] text-white font-semibold text-[9px] flex items-center justify-center">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="hidden sm:inline">{user.name}</span>
                </button>
                <button
                  type="button"
                  onClick={onNavigateEditor}
                  className="text-xs font-medium px-3.5 py-1.5 rounded-[4px] bg-[#080808] text-white hover:bg-[#202020] transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Go to Studio</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('signin');
                    setIsAuthModalOpen(true);
                  }}
                  className="text-xs font-medium text-[#5a5a5a] hover:text-[#080808] px-2.5 py-1.5 rounded-[4px] transition-colors cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('signin');
                    setIsAuthModalOpen(true);
                  }}
                  className="text-xs font-medium px-3.5 py-1.5 rounded-[4px] bg-[#080808] text-white hover:bg-[#202020] transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Open Studio</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="pt-20 pb-16 px-6 text-center max-w-4xl mx-auto">

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.035em] text-[#080808] leading-[1.12] mb-5">
          Build, customize, and deploy websites in minutes.
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-[#5a5a5a] max-w-2xl mx-auto leading-relaxed mb-8">
          A fast visual studio built for speed. Reorder sections, customize design tokens in real time, and export 100% standalone production code with a single click.
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (isAuthenticated) {
                onNavigateEditor();
              } else {
                setAuthMode('signup');
                setIsAuthModalOpen(true);
              }
            }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-[4px] text-xs font-medium bg-[#080808] text-white hover:bg-[#202020] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
          >
            <span>Start Building Free</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMode('signup');
              setIsAuthModalOpen(true);
            }}
            className="w-full sm:w-auto px-4 py-2.5 rounded-[4px] text-xs font-medium text-[#363636] bg-white border border-[#d8d8d8] hover:bg-[#f5f5f5] transition-colors cursor-pointer"
          >
            Create Account
          </button>
        </div>
      </section>

      {/* 3. Interactive Studio Teaser Mockup */}
      <section id="preview" className="px-6 pb-24 max-w-6xl mx-auto">
        <div className="rounded-[8px] border border-[#d8d8d8] bg-[#fbfbfb] p-3 sm:p-5 wf-shadow-layered">
          {/* Mockup Window Header */}
          <div className="h-8 bg-white rounded-[4px] border border-[#d8d8d8] px-3.5 flex items-center justify-between mb-3 text-xs text-[#898989]">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-[1px] bg-[#d8d8d8]" />
              <span className="w-2 h-2 rounded-[1px] bg-[#d8d8d8]" />
              <span className="w-2 h-2 rounded-[1px] bg-[#d8d8d8]" />
            </div>
            <span className="font-mono text-[11px] text-[#898989]">
              studio.website-builder.local/editor
            </span>
            <div className="w-12" />
          </div>

          {/* Mockup 3-Column Preview representation */}
          <div className="bg-white rounded-[8px] border border-[#d8d8d8] p-4 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden">
            <div className="max-w-md text-left">
              <span className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#5a5a5a] block mb-1">
                Live Studio Canvas
              </span>
              <h3 className="text-xl font-semibold text-[#080808] mb-2">
                What you see is exactly what you get.
              </h3>
              <p className="text-xs text-[#5a5a5a] leading-relaxed mb-4">
                Customize colors, cards, radii, and backdrop images. Switch between phone, tablet, and desktop viewport frames in real time with 0ms latency.
              </p>
              <button
                type="button"
                onClick={() => {
                  if (isAuthenticated) {
                    onNavigateEditor();
                  } else {
                    setAuthMode('signin');
                    setIsAuthModalOpen(true);
                  }
                }}
                className="text-xs font-medium text-[#080808] flex items-center gap-1.5 hover:underline cursor-pointer"
              >
                <span>Launch live editor</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Visual device illustration */}
            <div className="w-full md:w-80 bg-[#fbfbfb] rounded-[8px] border border-[#d8d8d8] p-3 shadow-xs flex flex-col gap-2.5">
              <div className="h-8 rounded-[4px] bg-white border border-[#d8d8d8] flex items-center px-3 justify-between">
                <span className="font-semibold text-[10px] text-[#080808]">Your Company</span>
                <span className="text-[9px] font-medium text-[#898989]">Menu</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                <div className="p-2 rounded-[4px] bg-white border border-[#d8d8d8] text-center">
                  <span className="text-[10px] font-medium block text-[#080808]">Call</span>
                  <span className="text-[8px] text-[#898989] block">Direct</span>
                </div>
                <div className="p-2 rounded-[4px] bg-white border border-[#d8d8d8] text-center">
                  <span className="text-[10px] font-medium block text-[#00d722]">WhatsApp</span>
                  <span className="text-[8px] text-[#00d722]/80 block">Instant</span>
                </div>
                <div className="p-2 rounded-[4px] bg-white border border-[#d8d8d8] text-center">
                  <span className="text-[10px] font-medium block text-[#080808]">Location</span>
                  <span className="text-[8px] text-[#898989] block">Maps</span>
                </div>
              </div>
              <div className="p-3 rounded-[4px] bg-white border border-[#d8d8d8] text-left">
                <span className="text-[10px] font-medium block text-[#080808] mb-1.5">
                  Book Your Ride & Tours
                </span>
                <div className="h-6 rounded-[4px] bg-[#080808] text-white text-[9px] font-medium flex items-center justify-center">
                  Instant Quote via WhatsApp
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Features Grid */}
      <section id="features" className="py-20 bg-[#ffffff] border-t border-[#d8d8d8] px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#5a5a5a] block mb-2">
              Powerful Features
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-[#080808]">
              Everything you need to launch professional websites.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 - Chromatic Accent: Webflow Purple */}
            <div className="bg-white rounded-[8px] border border-[#d8d8d8] p-6 hover:border-[#898989] transition-colors text-left wf-card">
              <div className="w-9 h-9 rounded-[4px] bg-[#7a3dff]/10 text-[#7a3dff] border border-[#7a3dff]/20 flex items-center justify-center mb-4">
                <Smartphone className="w-4 h-4 text-[#7a3dff]" />
              </div>
              <h3 className="text-xs font-semibold text-[#080808] mb-1.5">
                Responsive Device Mockups
              </h3>
              <p className="text-xs text-[#5a5a5a] leading-relaxed">
                Test your designs instantly in phone, tablet, and desktop chassis modes. Zero latency, true WYSIWYG editing.
              </p>
            </div>

            {/* Feature 2 - Chromatic Accent: Webflow Blue */}
            <div className="bg-white rounded-[8px] border border-[#d8d8d8] p-6 hover:border-[#898989] transition-colors text-left wf-card">
              <div className="w-9 h-9 rounded-[4px] bg-[#3b89ff]/10 text-[#3b89ff] border border-[#3b89ff]/20 flex items-center justify-center mb-4">
                <Palette className="w-4 h-4 text-[#3b89ff]" />
              </div>
              <h3 className="text-xs font-semibold text-[#080808] mb-1.5">
                Curated Design System
              </h3>
              <p className="text-xs text-[#5a5a5a] leading-relaxed">
                Pick from pro color schemes or tune primary, card, and background tokens. Upload custom atmospheric backdrop images with opacity control.
              </p>
            </div>

            {/* Feature 3 - Chromatic Accent: Webflow Orange */}
            <div className="bg-white rounded-[8px] border border-[#d8d8d8] p-6 hover:border-[#898989] transition-colors text-left wf-card">
              <div className="w-9 h-9 rounded-[4px] bg-[#ff6b00]/10 text-[#ff6b00] border border-[#ff6b00]/20 flex items-center justify-center mb-4">
                <Download className="w-4 h-4 text-[#ff6b00]" />
              </div>
              <h3 className="text-xs font-semibold text-[#080808] mb-1.5">
                1-Click Static Export
              </h3>
              <p className="text-xs text-[#5a5a5a] leading-relaxed">
                Download a self-contained production <code className="text-[#080808] font-mono text-[11px] bg-[#f5f5f5] px-1 py-0.5 rounded-[2px] border border-[#d8d8d8]">index.html</code>. Zero build steps needed, host anywhere from Netlify Drop to Cloudflare.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bottom Call to Action */}
      <section className="py-20 px-6 text-center max-w-4xl mx-auto border-t border-[#d8d8d8]">
        <h2 className="text-3xl font-semibold tracking-tight text-[#080808] mb-3">
          Ready to design your website?
        </h2>
        <p className="text-xs text-[#5a5a5a] max-w-md mx-auto mb-6">
          Jump straight into the live canvas editor. No credit card, no setup, no friction.
        </p>
        <button
          type="button"
          onClick={() => {
            if (isAuthenticated) {
              onNavigateEditor();
            } else {
              setAuthMode('signup');
              setIsAuthModalOpen(true);
            }
          }}
          className="px-5 py-2.5 rounded-[4px] text-xs font-medium bg-[#080808] text-white hover:bg-[#202020] transition-colors flex items-center gap-2 mx-auto cursor-pointer"
        >
          <span>Open Studio Now</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </section>

      {/* 6. Minimal Footer */}
      <footer className="border-t border-[#d8d8d8] py-8 px-6 text-center text-xs text-[#898989]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>&copy; {new Date().getFullYear()} Website Builder. All rights reserved.</span>
          <div className="flex items-center gap-4 text-[#5a5a5a]">
            <button
              type="button"
              onClick={() => {
                if (isAuthenticated) {
                  onNavigateEditor();
                } else {
                  setAuthMode('signin');
                  setIsAuthModalOpen(true);
                }
              }}
              className="hover:text-[#080808] transition-colors cursor-pointer"
            >
              Studio Editor
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => {
                setAuthMode('signin');
                setIsAuthModalOpen(true);
              }}
              className="hover:text-[#080808] transition-colors cursor-pointer"
            >
              Sign In
            </button>
          </div>
        </div>
      </footer>

      {/* 7. Tasteful Solid-White Auth Modal (Sign In / Register) */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080808]/45 backdrop-blur-xs select-none animate-in fade-in duration-150">
          <div className="relative w-full max-w-sm bg-white rounded-[8px] border border-[#d8d8d8] p-6 sm:p-7 wf-shadow-modal">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsAuthModalOpen(false)}
              className="absolute right-3.5 top-3.5 p-1 rounded-[4px] text-[#898989] hover:text-[#080808] hover:bg-[#f5f5f5] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Title */}
            <div className="text-center mb-5">
              <div className="w-7 h-7 rounded-[4px] bg-[#080808] flex items-center justify-center text-white mx-auto mb-2.5 shadow-2xs">
                <Layers className="w-3.5 h-3.5 text-white" />
              </div>
              <h3 className="text-base font-semibold text-[#080808]">
                {authMode === 'signin' ? 'Sign In' : 'Create Account'}
              </h3>
              <p className="text-xs text-[#5a5a5a] mt-0.5">
                {authMode === 'signin'
                  ? 'Access your studio workspace'
                  : 'Start building websites for free'}
              </p>
            </div>

            {/* Segmented Switcher */}
            <div className="flex items-center p-0.5 bg-[#f5f5f5] rounded-[4px] border border-[#d8d8d8] mb-4">
              <button
                type="button"
                onClick={() => setAuthMode('signin')}
                className={`flex-1 py-1.5 text-xs font-medium rounded-[2px] transition-all cursor-pointer ${
                  authMode === 'signin'
                    ? 'bg-white text-[#080808] shadow-2xs font-semibold'
                    : 'text-[#5a5a5a] hover:text-[#080808]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('signup')}
                className={`flex-1 py-1.5 text-xs font-medium rounded-[2px] transition-all cursor-pointer ${
                  authMode === 'signup'
                    ? 'bg-white text-[#080808] shadow-2xs font-semibold'
                    : 'text-[#5a5a5a] hover:text-[#080808]'
                }`}
              >
                Register
              </button>
            </div>

            {/* Error message */}
            {error && (
              <div className="mb-3.5 p-2 rounded-[4px] bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Modal Form */}
            <form onSubmit={handleAuthSubmit} className="space-y-3">
              {authMode === 'signup' && (
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.06em] text-[#363636] mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3 py-2 text-xs bg-white border border-[#d8d8d8] rounded-[4px] text-[#080808] placeholder-[#898989] focus:outline-none focus:border-[#080808] transition-colors"
                  />
                </div>
              )}

              <div>
                <label className="block text-[11px] font-medium uppercase tracking-[0.06em] text-[#363636] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3 py-2 text-xs bg-white border border-[#d8d8d8] rounded-[4px] text-[#080808] placeholder-[#898989] focus:outline-none focus:border-[#080808] transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium uppercase tracking-[0.06em] text-[#363636] mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2 text-xs bg-white border border-[#d8d8d8] rounded-[4px] text-[#080808] placeholder-[#898989] focus:outline-none focus:border-[#080808] transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 px-4 mt-2 rounded-[4px] text-xs font-medium bg-[#080808] text-white hover:bg-[#202020] transition-colors flex items-center justify-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-60"
              >
                {isLoading ? (
                  <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>{authMode === 'signin' ? 'Sign In' : 'Create Account'}</span>
                    <ArrowRight className="w-3 h-3" />
                  </>
                )}
              </button>
            </form>

          </div>
        </div>
      )}
    </div>
  );
};
