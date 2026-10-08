import React, { useState, useRef, useEffect } from 'react';
import { TeamConfig, ThemeConfig } from '../../types/config';
import { getComputedTheme } from '../../lib/themeUtils';
import { useBuilderStore } from '../../store/useBuilderStore';
import { Phone, MessageSquare, User, Users, ShieldCheck } from 'lucide-react';

interface TeamContactsWidgetProps {
  team?: TeamConfig;
  theme: ThemeConfig;
}

export const TeamContactsWidget: React.FC<TeamContactsWidgetProps> = ({ team, theme }) => {
  const { deviceMode } = useBuilderStore();
  const t = getComputedTheme(theme);
  const sectionRef = useRef<HTMLElement>(null);
  const [containerWidth, setContainerWidth] = useState<number | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    ro.observe(sectionRef.current);
    return () => ro.disconnect();
  }, []);

  const isPhone =
    containerWidth !== null
      ? containerWidth < 520
      : deviceMode === 'phone';

  const isTablet =
    containerWidth !== null
      ? containerWidth >= 520 && containerWidth < 840
      : deviceMode === 'tablet';

  const isDesktop =
    containerWidth !== null
      ? containerWidth >= 840
      : deviceMode === 'desktop';

  if (!team || !team.members || team.members.length === 0) return null;

  const fontSize = team.fontSize || 'medium';
  const columns = team.columns || 2;

  // Typography scale classes
  const titleSizeClass =
    fontSize === 'small'
      ? (isPhone ? 'text-base font-bold' : 'text-lg md:text-xl font-bold')
      : fontSize === 'large'
      ? (isPhone ? 'text-xl font-extrabold' : 'text-2xl md:text-3xl font-extrabold')
      : (isPhone ? 'text-lg font-extrabold' : 'text-xl md:text-2xl font-extrabold');

  const subtitleSizeClass =
    fontSize === 'small'
      ? 'text-[11px]'
      : fontSize === 'large'
      ? 'text-xs md:text-sm'
      : 'text-[11px] md:text-xs';

  const nameSizeClass =
    fontSize === 'small'
      ? 'text-xs font-bold'
      : fontSize === 'large'
      ? 'text-sm font-bold'
      : 'text-xs sm:text-sm font-bold';

  const roleSizeClass =
    fontSize === 'small'
      ? 'text-[10px]'
      : fontSize === 'large'
      ? 'text-xs'
      : 'text-[10px] sm:text-[11px]';

  const gridColsClass = isPhone
    ? 'grid-cols-1'
    : isTablet
    ? 'grid-cols-2'
    : columns === 1
    ? 'grid-cols-1 max-w-xl mx-auto'
    : columns === 3
    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
    : 'grid-cols-1 sm:grid-cols-2';

  return (
    <section
      ref={sectionRef}
      id="team"
      className={`w-full relative transition-all ${
        isPhone ? 'px-3 py-3' : isTablet ? 'px-5 py-5' : 'px-6 py-6 sm:py-8'
      }`}
    >
      {/* Ambient Lighting Backdrop Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10 select-none">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 md:w-[600px] h-44 rounded-full blur-3xl opacity-15 dark:opacity-20 transition-all duration-700"
          style={{ backgroundColor: t.primary }}
        />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-3.5 sm:mb-5">
          <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
            {team.badge && (
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wide border shadow-2xs whitespace-nowrap"
                style={{
                  backgroundColor: `${t.primary}12`,
                  borderColor: `${t.primary}30`,
                  color: t.primary,
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0 inline-block" />
                <span>{team.badge}</span>
              </span>
            )}

            <span
              className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-md border whitespace-nowrap"
              style={{
                borderColor: t.border,
                backgroundColor: t.isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                color: t.muted,
              }}
            >
              <Users className="w-3 h-3 opacity-60 shrink-0" />
              <span>{team.members.length} Members</span>
            </span>
          </div>

          <h2 className={`${titleSizeClass} tracking-tight leading-tight`} style={{ color: t.text }}>
            {team.title || 'Contact Directory'}
          </h2>

          {team.subtitle && (
            <p className={`${subtitleSizeClass} mt-1 leading-relaxed max-w-2xl`} style={{ color: t.muted }}>
              {team.subtitle}
            </p>
          )}
        </div>

        {/* Members Grid */}
        <div className={`grid ${gridColsClass} gap-2.5 sm:gap-3`}>
          {team.members.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between p-3 sm:p-3.5 border shadow-2xs hover:shadow-xs transition-all duration-200 select-none group"
              style={{
                backgroundColor: t.cardBg,
                borderColor: t.border,
                borderRadius: t.cardRadius || '0.75rem',
              }}
            >
              <div className="flex items-center gap-3 min-w-0 pr-2">
                {/* Avatar with Status Dot */}
                <div className="relative shrink-0">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs border shadow-2xs"
                    style={{
                      backgroundColor: `${t.primary}14`,
                      color: t.primary,
                      borderColor: `${t.primary}25`,
                    }}
                  >
                    {member.avatar ? (
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-full h-full object-cover rounded-xl"
                      />
                    ) : (
                      member.name
                        .split(' ')
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join('')
                        .toUpperCase() || <User className="w-4 h-4" />
                    )}
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white dark:border-neutral-900" />
                </div>

                {/* Member Info */}
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className={`${nameSizeClass} truncate leading-tight`} style={{ color: t.text }}>
                      {member.name}
                    </h3>
                  </div>
                  <p className={`${roleSizeClass} truncate mt-0.5 font-medium`} style={{ color: t.muted }}>
                    {member.role}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1.5 shrink-0">
                {member.phone && (
                  <a
                    href={`tel:${member.phone}`}
                    className="w-8 h-8 rounded-lg border flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-2xs"
                    style={{
                      backgroundColor: t.isDark ? 'rgba(255,255,255,0.05)' : '#f8f8f8',
                      borderColor: t.border,
                      color: t.text,
                    }}
                    title={`Call ${member.name}`}
                  >
                    <Phone className="w-3.5 h-3.5" />
                  </a>
                )}

                {member.whatsapp && (
                  <a
                    href={`https://wa.me/${member.whatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-2xs text-white"
                    style={{
                      backgroundColor: '#25D366',
                    }}
                    title={`WhatsApp ${member.name}`}
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
