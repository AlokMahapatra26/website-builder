import React, { useState } from 'react';
import { GalleryItem, ThemeConfig } from '../../types/config';
import { Image as ImageIcon } from 'lucide-react';

interface GalleryWidgetProps {
  gallery?: {
    title: string;
    subtitle: string;
    items: GalleryItem[];
  };
  theme: ThemeConfig;
}

export const GalleryWidget: React.FC<GalleryWidgetProps> = ({ gallery, theme }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'fleet' | 'destinations' | 'tours'>('all');

  if (!gallery || !gallery.items || gallery.items.length === 0) return null;

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'fleet', label: 'Our Fleet' },
    { id: 'destinations', label: 'Destinations' },
    { id: 'tours', label: 'Tours' },
  ];

  const filteredItems = gallery.items.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  return (
    <div className="w-full px-4 py-3">
      <div className="flex items-center justify-between mb-2 px-1">
        <div>
          <h3 className="text-sm font-bold text-slate-900 tracking-tight">{gallery.title || 'Photo Gallery'}</h3>
          {gallery.subtitle && <p className="text-[11px] text-slate-500 font-medium">{gallery.subtitle}</p>}
        </div>
        <ImageIcon className="w-4 h-4 text-slate-400" />
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-1.5 mb-2.5 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.id as any)}
            className={`px-2.5 py-1 text-[10px] font-semibold rounded-lg whitespace-nowrap transition-all ${
              activeCategory === cat.id
                ? 'bg-slate-900 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* 2-Column Photo Grid */}
      <div className="grid grid-cols-2 gap-2">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group relative h-28 sm:h-32 rounded-xl overflow-hidden bg-slate-100 border border-slate-200/90 shadow-2xs"
            style={{ borderRadius: theme.cardRadius }}
          >
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
            <span className="absolute bottom-1.5 left-2 right-2 text-[10px] font-semibold text-white truncate drop-shadow">
              {item.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
