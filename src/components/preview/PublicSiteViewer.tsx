import React, { useEffect, useState } from 'react';
import { useAuthStore, SavedSiteSummary } from '../../store/useAuthStore';
import { CustomerSite } from './CustomerSite';
import { Sparkles, Globe, ArrowLeft, ExternalLink } from 'lucide-react';

interface PublicSiteViewerProps {
  slug: string;
  onNavigateHome: () => void;
}

export const PublicSiteViewer: React.FC<PublicSiteViewerProps> = ({
  slug,
  onNavigateHome,
}) => {
  const { fetchPublicSite } = useAuthStore();
  const [site, setSite] = useState<SavedSiteSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    setError(null);

    fetchPublicSite(slug).then((data) => {
      if (!isMounted) return;
      if (data && data.config) {
        setSite(data);
        // Set dynamic document title for SEO & sharing
        if (data.config.brand?.name) {
          document.title = `${data.config.brand.name} | Live Site`;
        }
      } else {
        setError('Website not found or has been unpublished.');
      }
      setIsLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, [slug, fetchPublicSite]);

  if (isLoading) {
    return (
      <div className="min-h-screen w-full bg-slate-50 flex flex-col items-center justify-center p-6 select-none font-sans">
        <div className="w-9 h-9 border-3 border-slate-200 border-t-slate-900 rounded-full animate-spin mb-4" />
        <span className="text-xs font-semibold text-slate-500 tracking-wide uppercase">
          Loading Public Site...
        </span>
      </div>
    );
  }

  if (error || !site || !site.config) {
    return (
      <div className="min-h-screen w-full bg-white flex flex-col items-center justify-center p-6 text-center select-none font-sans">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-4 border border-slate-200/80">
          <Globe className="w-7 h-7 text-slate-400" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-2">
          Website Not Found
        </h1>
        <p className="text-xs text-slate-500 max-w-sm mb-6 leading-relaxed">
          The requested public site &quot;{slug}&quot; does not exist in Cloudflare KV or has not been published yet.
        </p>
        <button
          type="button"
          onClick={onNavigateHome}
          className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-all flex items-center gap-2 shadow-xs cursor-pointer active:scale-95"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Go to Home</span>
        </button>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full bg-white">
      {/* 1. Full-screen Live Public Customer Site */}
      <CustomerSite config={site.config} />

      {/* 2. Sleek Floating "Powered By" Pill in bottom right */}
      <div className="fixed bottom-4 right-4 z-50 select-none">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/90 text-white text-[11px] font-semibold backdrop-blur-md shadow-lg border border-white/10 hover:bg-slate-900 transition-all group"
        >
          <Sparkles className="w-3 h-3 text-amber-400" />
          <span>Built with Website Builder</span>
          <ExternalLink className="w-2.5 h-2.5 opacity-60 group-hover:opacity-100 transition-opacity" />
        </a>
      </div>
    </div>
  );
};
