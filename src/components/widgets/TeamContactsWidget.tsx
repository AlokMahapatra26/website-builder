import React from 'react';
import { TeamMember, ThemeConfig } from '../../types/config';
import { Phone, MessageSquare, User } from 'lucide-react';

interface TeamContactsWidgetProps {
  team?: {
    title: string;
    subtitle: string;
    members: TeamMember[];
  };
  theme: ThemeConfig;
}

export const TeamContactsWidget: React.FC<TeamContactsWidgetProps> = ({ team, theme }) => {
  if (!team || !team.members || team.members.length === 0) return null;

  return (
    <div className="w-full px-4 py-3">
      <div className="mb-2.5 px-1">
        <h3 className="text-sm font-bold text-slate-900 tracking-tight">{team.title || 'Contact Directory'}</h3>
        {team.subtitle && <p className="text-[11px] text-slate-500 font-medium">{team.subtitle}</p>}
      </div>

      <div className="space-y-2">
        {team.members.map((member) => (
          <div
            key={member.id}
            className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200/90 shadow-2xs"
            style={{ borderRadius: theme.cardRadius }}
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600">
                <User className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">{member.name}</span>
                <span className="text-[10px] text-slate-500 block">{member.role}</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <a
                href={`tel:${member.phone}`}
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-colors"
                title="Call"
              >
                <Phone className="w-3.5 h-3.5" />
              </a>
              {member.whatsapp && (
                <a
                  href={`https://wa.me/${member.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-600 flex items-center justify-center transition-colors"
                  title="WhatsApp"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
