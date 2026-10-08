import React, { useState, useRef, useEffect } from 'react';
import { VideoShowcaseConfig, ThemeConfig } from '../../types/config';
import { getComputedTheme } from '../../lib/themeUtils';
import { useBuilderStore } from '../../store/useBuilderStore';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Sparkles, ExternalLink, ArrowRight } from 'lucide-react';

interface VideoShowcaseProps {
  config?: VideoShowcaseConfig;
  theme: ThemeConfig;
}

// Helper to convert any standard YouTube / Vimeo / direct video URL into embeddable format
function parseVideoSource(url: string, autoplay = true, loop = false, muted = false) {
  if (!url) return { type: 'unknown', embedUrl: '' };

  const trimmed = url.trim();

  // YouTube matchers: youtu.be/ID, youtube.com/watch?v=ID, youtube.com/embed/ID, youtube.com/shorts/ID
  const ytMatch = trimmed.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([\w-]{11})/i
  );
  if (ytMatch && ytMatch[1]) {
    const id = ytMatch[1];
    const params = new URLSearchParams({
      autoplay: autoplay ? '1' : '0',
      rel: '0',
      modestbranding: '1',
      playsinline: '1',
    });
    if (loop) {
      params.set('loop', '1');
      params.set('playlist', id);
    }
    if (muted) {
      params.set('mute', '1');
    }
    return {
      type: 'youtube',
      id,
      embedUrl: `https://www.youtube.com/embed/${id}?${params.toString()}`,
    };
  }

  // Vimeo matchers: vimeo.com/ID
  const vimeoMatch = trimmed.match(/(?:vimeo\.com\/(?:video\/)?|player\.vimeo\.com\/video\/)(\d+)/i);
  if (vimeoMatch && vimeoMatch[1]) {
    const id = vimeoMatch[1];
    const params = new URLSearchParams({
      autoplay: autoplay ? '1' : '0',
      loop: loop ? '1' : '0',
      muted: muted ? '1' : '0',
    });
    return {
      type: 'vimeo',
      id,
      embedUrl: `https://player.vimeo.com/video/${id}?${params.toString()}`,
    };
  }

  // Direct MP4 / WebM video files
  if (trimmed.match(/\.(mp4|webm|ogg)(\?.*)?$/i) || trimmed.startsWith('blob:')) {
    return {
      type: 'html5',
      embedUrl: trimmed,
    };
  }

  return {
    type: 'custom',
    embedUrl: trimmed,
  };
}

export const VideoShowcase: React.FC<VideoShowcaseProps> = ({ config, theme }) => {
  const t = getComputedTheme(theme);
  const { deviceMode } = useBuilderStore();
  const [isPlaying, setIsPlaying] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const [containerWidth, setContainerWidth] = useState<number | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const isPhone =
    containerWidth !== null ? containerWidth < 520 : deviceMode === 'phone';
  const isTablet =
    containerWidth !== null
      ? containerWidth >= 520 && containerWidth < 840
      : deviceMode === 'tablet';

  const title = config?.title || 'Experience The Journey in Motion';
  const subtitle =
    config?.subtitle ||
    'Take a 60-second virtual tour of our premium fleet, sanitized comfort, and VIP travel hospitality.';
  const badge = config?.badge || 'Watch in Action';
  const posterUrl =
    config?.posterUrl ||
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400&auto=format&fit=crop&q=80';
  const videoUrl = config?.videoUrl || 'https://www.youtube.com/watch?v=ysz5S6PUM-U';
  const aspectRatio = config?.aspectRatio || '16/9';
  const fontSize = config?.fontSize || 'medium';
  const ctaText = config?.ctaText;
  const ctaUrl = config?.ctaUrl || '#booking';

  const videoMeta = parseVideoSource(videoUrl, true, config?.loop ?? false, config?.muted ?? false);

  const titleSizeClass =
    fontSize === 'small'
      ? isPhone
        ? 'text-lg font-bold'
        : 'text-xl font-bold'
      : fontSize === 'large'
      ? isPhone
        ? 'text-2xl font-extrabold'
        : 'text-3xl sm:text-4xl font-extrabold'
      : isPhone
      ? 'text-xl font-bold'
      : 'text-2xl sm:text-3xl font-extrabold';

  const subtitleSizeClass =
    fontSize === 'small'
      ? 'text-xs'
      : fontSize === 'large'
      ? 'text-sm sm:text-base'
      : 'text-xs sm:text-sm';

  const aspectClass =
    aspectRatio === '9/16'
      ? 'aspect-[9/16] max-w-[360px] mx-auto'
      : aspectRatio === '4/3'
      ? 'aspect-[4/3] max-w-4xl mx-auto'
      : 'aspect-[16/9] max-w-5xl mx-auto';

  return (
    <section
      ref={containerRef}
      id="video-showcase"
      className={`w-full relative transition-all overflow-hidden ${
        isPhone ? 'px-4 py-8' : isTablet ? 'px-6 py-12' : 'px-8 py-16'
      }`}
    >
      {/* Subtle radial ambient backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10 select-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-64 rounded-full blur-3xl opacity-10 transition-all duration-700"
          style={{ backgroundColor: t.primary }}
        />
      </div>

      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* Header Block */}
        {(badge || title || subtitle) && (
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-9 select-none">
            {badge && (
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider mb-3 shadow-2xs border transition-all"
                style={{
                  backgroundColor: `${t.primary}12`,
                  color: t.primary,
                  borderColor: `${t.primary}25`,
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full animate-ping bg-rose-500 mr-0.5" />
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 absolute" />
                <span className="ml-2">{badge}</span>
              </div>
            )}

            {title && (
              <h2
                className={`${titleSizeClass} tracking-tight leading-tight mb-2.5`}
                style={{ color: t.text }}
              >
                {title}
              </h2>
            )}

            {subtitle && (
              <p
                className={`${subtitleSizeClass} font-normal leading-relaxed opacity-80 max-w-xl mx-auto`}
                style={{ color: t.muted }}
              >
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* Video Player Card */}
        <div className={`w-full ${aspectClass} relative rounded-[16px] sm:rounded-[22px] overflow-hidden shadow-2xl border border-white/10 group bg-black select-none`}>
          {isPlaying ? (
            <div className="w-full h-full relative bg-black">
              {videoMeta.type === 'html5' ? (
                <video
                  src={videoMeta.embedUrl}
                  controls
                  autoPlay
                  loop={config?.loop}
                  muted={config?.muted}
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <iframe
                  src={videoMeta.embedUrl}
                  title={title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              )}

              {/* Quick Close / Reset Button */}
              <button
                type="button"
                onClick={() => setIsPlaying(false)}
                className="absolute top-3 right-3 z-20 bg-black/60 hover:bg-black/85 text-white/90 hover:text-white px-2.5 py-1 rounded-full text-[11px] font-medium backdrop-blur-md border border-white/20 transition-all flex items-center gap-1 shadow-lg cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Close Player</span>
              </button>
            </div>
          ) : (
            /* Video Cover / Poster Frame with Pulsing Play Button */
            <div
              onClick={() => setIsPlaying(true)}
              className="w-full h-full relative cursor-pointer overflow-hidden group"
            >
              {/* Poster Image */}
              <img
                src={posterUrl}
                alt={title}
                className="w-full h-full object-cover transform transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />

              {/* Dark Cinematic Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/30 group-hover:via-black/25 transition-colors duration-300" />

              {/* Center Play Button with Soft Pulsing Halo */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="relative flex items-center justify-center">
                  {/* Outer pulse wave */}
                  <span
                    className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full opacity-35 animate-ping"
                    style={{ backgroundColor: t.primary }}
                  />
                  {/* Subtle blur backdrop */}
                  <span className="absolute w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/20 backdrop-blur-md" />

                  {/* Play Button Icon Disk */}
                  <div
                    className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110"
                    style={{
                      backgroundColor: t.primary,
                      color: t.primaryContrast || '#ffffff',
                    }}
                  >
                    <Play className="w-6 h-6 sm:w-7 sm:h-7 ml-0.5 fill-current" />
                  </div>
                </div>
              </div>

              {/* Bottom Card Bar */}
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 flex items-end justify-between gap-3 text-white">
                <div className="space-y-1 max-w-lg">
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-white/15 backdrop-blur-md border border-white/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    HD Quality Preview
                  </span>
                  <p className="text-sm sm:text-base font-semibold drop-shadow-md line-clamp-1">
                    {title}
                  </p>
                </div>

                <div className="shrink-0 hidden xs:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-xs font-semibold border border-white/30 transition-all">
                  <Play className="w-3 h-3 fill-current" />
                  <span>Click to Play</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Optional Call to Action Button Below Video */}
        {ctaText && (
          <div className="mt-6 text-center">
            <a
              href={ctaUrl}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-[10px] font-semibold text-xs sm:text-sm shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{
                backgroundColor: t.primary,
                color: t.primaryContrast || '#ffffff',
              }}
            >
              <span>{ctaText}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};
