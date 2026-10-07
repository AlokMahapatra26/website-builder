import React, { useState } from 'react';
import { useBuilderStore } from '../../store/useBuilderStore';
import { useAuthStore } from '../../store/useAuthStore';
import {
  Smartphone,
  Tablet,
  Laptop,
  RotateCcw,
  Download,
  Cloud,
  ZoomIn,
  ZoomOut,
  Sparkles,
  Trash2,
  Check,
  LogOut,
  User,
  Globe,
  ExternalLink,
  Copy,
  X,
  Layers,
} from 'lucide-react';
import { DeviceMode } from '../../types/config';

interface TopNavbarProps {
  onExport: () => void;
  onNavigateHome?: () => void;
  onNavigateProfile?: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  onExport,
  onNavigateHome,
  onNavigateProfile,
}) => {
  const { config, deviceMode, setDeviceMode, zoom, setZoom, resetToDefault, clearAllWidgets } = useBuilderStore();
  const { user, isAuthenticated, logout, saveSiteToCloud, isSaving, lastSavedAt } = useAuthStore();

  const [publishedUrl, setPublishedUrl] = useState<string | null>(null);
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [copiedPublished, setCopiedPublished] = useState(false);

  const handlePublish = async () => {
    setIsPublishing(true);
    const res = await saveSiteToCloud(config, true);
    setIsPublishing(false);
    if (res.success) {
      const rawSlug = config.brand.shortName || config.brand.name || 'site';
      const slug = rawSlug
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') || 'site';
      const url = `${window.location.origin}/site/${slug}`;
      setPublishedUrl(url);
      setIsPublishModalOpen(true);
    }
  };

  const devices: { mode: DeviceMode; label: string; icon: React.ReactNode }[] = [
    { mode: 'phone', label: 'Phone', icon: <Smartphone className="w-3.5 h-3.5" /> },
    { mode: 'tablet', label: 'Tablet', icon: <Tablet className="w-3.5 h-3.5" /> },
    { mode: 'desktop', label: 'Desktop', icon: <Laptop className="w-3.5 h-3.5" /> },
  ];

  const activeIndex = Math.max(0, devices.findIndex((d) => d.mode === deviceMode));

  return (
    <header className="h-13 bg-white border-b border-[#d8d8d8] px-4 flex items-center justify-between z-30 select-none shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      {/* Brand / Logo */}
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-[4px] bg-[#080808] flex items-center justify-center text-white shadow-xs">
          <Layers className="w-4 h-4 text-white" />
        </div>
        <div>
          <h1 className="text-[13px] font-semibold tracking-[-0.015em] text-[#080808] leading-tight">
            Website Builder
          </h1>
          <p className="text-[10px] text-[#5a5a5a] font-medium leading-none mt-0.5 uppercase tracking-[0.06em]">Studio</p>
        </div>
      </div>

      {/* Middle: Device Viewport Switcher - Webflow Tight Rectangular Geometry */}
      <div className="relative flex items-center bg-[#f5f5f5] p-[2px] rounded-[4px] border border-[#d8d8d8] select-none w-52 sm:w-56">
        {/* Sliding active indicator */}
        <div
          className="absolute top-[2px] bottom-[2px] rounded-[3px] bg-white shadow-2xs border border-[#d8d8d8] transition-transform duration-200 ease-out pointer-events-none"
          style={{
            width: 'calc((100% - 4px) / 3)',
            left: '2px',
            transform: `translateX(${activeIndex * 100}%)`,
          }}
        />

        {devices.map((d) => {
          const isActive = deviceMode === d.mode;
          return (
            <button
              key={d.mode}
              type="button"
              onClick={() => setDeviceMode(d.mode)}
              className={`relative z-10 flex-1 flex items-center justify-center gap-1.5 py-1 rounded-[3px] text-[11px] font-medium transition-colors duration-150 outline-none focus:outline-none ${
                isActive
                  ? 'text-[#080808] font-semibold'
                  : 'text-[#5a5a5a] hover:text-[#080808]'
              }`}
            >
              {d.icon}
              <span className="hidden sm:inline">{d.label}</span>
            </button>
          );
        })}
      </div>

      {/* Right Actions: Zoom, Reset, Export, Deploy */}
      <div className="flex items-center gap-1.5">
        {/* Zoom */}
        <div className="hidden lg:flex items-center gap-1 bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-[#363636] text-xs">
          <button
            onClick={() => setZoom(Math.max(50, zoom - 10))}
            className="hover:text-[#080808] p-0.5"
            title="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="w-9 text-center font-mono font-medium text-[11px]">{zoom}%</span>
          <button
            onClick={() => setZoom(Math.min(150, zoom + 10))}
            className="hover:text-[#080808] p-0.5"
            title="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Clear Canvas */}
        <button
          onClick={() => {
            if (confirm('Clear all sections? This will give you a blank canvas to design from scratch.')) {
              clearAllWidgets();
            }
          }}
          className="p-1.5 rounded-[4px] text-[#5a5a5a] hover:text-[#ee1d36] hover:bg-[#fff1f2] border border-transparent hover:border-[#fecdd3] transition-colors"
          title="Clear Canvas (Start from Scratch)"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>

        {/* Reset Default */}
        <button
          onClick={() => {
            if (confirm('Reset canvas to default configuration?')) {
              resetToDefault();
            }
          }}
          className="p-1.5 rounded-[4px] text-[#5a5a5a] hover:text-[#080808] hover:bg-[#f5f5f5] border border-transparent hover:border-[#d8d8d8] transition-colors"
          title="Reset to Default Preset"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>

        {/* Save to Cloudflare Cloud */}
        <button
          type="button"
          onClick={() => saveSiteToCloud(config)}
          disabled={isSaving}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-[4px] text-xs font-medium border transition-all cursor-pointer ${
            lastSavedAt
              ? 'bg-[#f0fdf4] text-[#15803d] border-[#bbf7d0]'
              : 'bg-white text-[#363636] hover:bg-[#f5f5f5] hover:text-[#080808] border-[#d8d8d8]'
          }`}
          title="Save site configuration to Cloudflare KV"
        >
          {isSaving ? (
            <div className="w-3.5 h-3.5 border-2 border-[#5a5a5a]/30 border-t-[#080808] rounded-full animate-spin" />
          ) : lastSavedAt ? (
            <Check className="w-3.5 h-3.5 text-[#15803d]" />
          ) : (
            <Cloud className="w-3.5 h-3.5 text-[#5a5a5a]" />
          )}
          <span className="hidden sm:inline">
            {isSaving ? 'Saving...' : lastSavedAt ? `Saved (${lastSavedAt})` : 'Save to Cloud'}
          </span>
        </button>

        {/* Publish Live Website (Webflow Primary CTA: #080808, 4px radius) */}
        <button
          type="button"
          onClick={handlePublish}
          disabled={isPublishing}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-medium bg-[#080808] text-white hover:bg-[#222222] transition-colors shadow-xs active:scale-98 cursor-pointer disabled:opacity-50"
          title="Publish live to public URL"
        >
          {isPublishing ? (
            <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Globe className="w-3.5 h-3.5 text-[#00d722]" />
          )}
          <span className="hidden sm:inline">Publish</span>
        </button>

        {/* Export HTML (Webflow Secondary CTA: #ffffff, 4px radius, hairline border) */}
        <button
          onClick={onExport}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[4px] text-xs font-medium bg-white text-[#080808] hover:bg-[#f5f5f5] border border-[#d8d8d8] transition-colors cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-[#5a5a5a]" />
          <span className="hidden sm:inline">Export</span>
        </button>

        {/* User Account / Logout */}
        {isAuthenticated && user ? (
          <div className="flex items-center gap-1 pl-1.5 border-l border-[#d8d8d8]">
            <button
              type="button"
              onClick={onNavigateProfile}
              className="w-6.5 h-6.5 rounded-[4px] bg-[#080808] text-white font-medium text-[11px] flex items-center justify-center shrink-0 border border-[#080808] hover:bg-[#222222] transition-colors cursor-pointer"
              title={`View Profile: ${user.name} (${user.email})`}
            >
              {user.name.charAt(0).toUpperCase()}
            </button>
            <button
              type="button"
              onClick={async () => {
                await logout();
                onNavigateHome?.();
              }}
              className="p-1 rounded-[4px] text-[#5a5a5a] hover:text-[#080808] hover:bg-[#f5f5f5] transition-colors cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-medium bg-[#080808] text-white hover:bg-[#222222] transition-colors cursor-pointer"
          >
            <User className="w-3.5 h-3.5 text-white/80" />
            <span>Sign In</span>
          </button>
        )}
      </div>

      {/* Published Live Modal Dialog - Webflow modal card (rounded-md 8px, hairline border) */}
      {isPublishModalOpen && publishedUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080808]/40 backdrop-blur-xs select-none">
          <div className="relative w-full max-w-md bg-white rounded-[8px] border border-[#d8d8d8] p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setIsPublishModalOpen(false)}
              className="absolute right-3.5 top-3.5 p-1 rounded-[4px] text-[#5a5a5a] hover:text-[#080808] hover:bg-[#f5f5f5] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center mb-5">
              <div className="w-10 h-10 rounded-[4px] bg-[#080808] text-white flex items-center justify-center mx-auto mb-3 shadow-xs">
                <Globe className="w-5 h-5 text-[#00d722]" />
              </div>
              <h3 className="text-base font-semibold tracking-tight text-[#080808]">
                Your Website is Published
              </h3>
              <p className="text-xs text-[#5a5a5a] mt-1 leading-relaxed">
                Your site is live on the Cloudflare global edge. Anyone with the URL can view your published site.
              </p>
            </div>

            {/* Public Link Box */}
            <div className="p-2.5 bg-[#f5f5f5] rounded-[4px] border border-[#d8d8d8] flex items-center justify-between gap-2 mb-4">
              <span className="font-mono text-xs text-[#080808] truncate select-all">
                {publishedUrl}
              </span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(publishedUrl);
                  setCopiedPublished(true);
                  setTimeout(() => setCopiedPublished(false), 2000);
                }}
                className="px-2.5 py-1 text-xs font-medium rounded-[4px] bg-white border border-[#d8d8d8] text-[#080808] hover:bg-[#f5f5f5] transition-colors shrink-0 flex items-center gap-1 cursor-pointer"
              >
                {copiedPublished ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#15803d]" />
                    <span className="text-[#15803d] font-semibold">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#5a5a5a]" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={publishedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 px-3 rounded-[4px] text-xs font-medium bg-[#080808] text-white hover:bg-[#222222] transition-colors flex items-center justify-center gap-1.5 shadow-xs cursor-pointer text-center"
              >
                <span>Visit Live Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setIsPublishModalOpen(false)}
                className="py-2 px-3 rounded-[4px] text-xs font-medium bg-white border border-[#d8d8d8] text-[#080808] hover:bg-[#f5f5f5] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
