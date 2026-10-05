import React from 'react';
import { ThemeConfig } from '../../types/config';
import { Star, MessageSquarePlus } from 'lucide-react';

interface GoogleReviewsProps {
  theme: ThemeConfig;
  reviewUrl?: string;
}

export const GoogleReviews: React.FC<GoogleReviewsProps> = ({ theme, reviewUrl }) => {
  return (
    <div className="w-full px-4 py-3">
      <div
        className="w-full bg-white border border-slate-200/90 p-4 shadow-sm text-slate-800 flex flex-col items-center text-center relative overflow-hidden"
        style={{ borderRadius: theme.cardRadius }}
      >
        {/* Rating and Stars */}
        <div className="flex items-center gap-1.5 mb-2">
          <div className="flex items-center text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="text-xs font-bold text-slate-900 ml-1">5.0 / 5.0</span>
        </div>

        <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-1">
          Verified Customer Ratings
        </h4>
        <p className="text-[11px] text-slate-600 max-w-xs mb-3 italic">
          &quot;On-time pickup, immaculate clean cabs, and professional chauffeur. Best travel experience!&quot;
        </p>

        <a
          href={reviewUrl || 'https://google.com'}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 transition-all active:scale-95 shadow-2xs"
          style={{ borderRadius: theme.buttonRadius }}
        >
          <MessageSquarePlus className="w-3.5 h-3.5 text-amber-500" />
          <span>Write a Google Review</span>
        </a>
      </div>
    </div>
  );
};
