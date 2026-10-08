import React, { useState } from 'react';
import { useBuilderStore } from '../../store/useBuilderStore';
import { WidgetType, WidgetInstance } from '../../types/config';
import { ComponentLibraryModal } from './ComponentLibraryModal';
import {
  Layers,
  Palette,
  Building2,
  Phone,
  Plus,
  Eye,
  EyeOff,
  GripVertical,
  Trash2,
  Sparkles,
  Car,
  Compass,
  Star,
  Quote,
  HelpCircle,
  Image as ImageIcon,
  Share2,
  Smartphone,
  Mail,
  CheckCircle,
  Menu,
  Sun,
  Moon,
  Wand2,
  Check,
  SlidersHorizontal,
  Upload,
  Type,
  ChevronDown,
  X,
  Briefcase,
  Video,
  MapPin,
  TrendingUp,
  ListOrdered,
  Megaphone,
} from 'lucide-react';
import { THEME_PRESETS, isColorDark, getContrastColor, CURATED_FONTS } from '../../lib/themeUtils';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface SortableWidgetProps {
  widget: WidgetInstance;
  isSelected: boolean;
  onSelect: () => void;
  onToggle: () => void;
  onRemove: () => void;
}

const getWidgetMeta = (type: WidgetType) => {
  switch (type) {
    case 'navbar':
      return { label: 'Navigation Bar', icon: <Menu className="w-3.5 h-3.5 text-slate-800" /> };
    case 'hero-header':
      return { label: 'Brand Hero Header', icon: <Sparkles className="w-3.5 h-3.5 text-slate-700" /> };
    case 'quick-actions':
      return { label: 'Quick Contact Buttons', icon: <Phone className="w-3.5 h-3.5 text-emerald-600" /> };
    case 'hero-slider':
      return { label: 'Hero Image Slider', icon: <Sparkles className="w-3.5 h-3.5 text-blue-600" /> };
    case 'taxi-booking':
      return { label: 'Taxi Ride Booking', icon: <Car className="w-3.5 h-3.5 text-slate-800" /> };
    case 'travel-booking':
      return { label: 'Tour Packages Enquiry', icon: <Compass className="w-3.5 h-3.5 text-indigo-600" /> };
    case 'google-reviews':
      return { label: 'Google 5-Star Reviews', icon: <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> };
    case 'testimonials-slider':
      return { label: 'Customer Testimonials', icon: <Quote className="w-3.5 h-3.5 text-indigo-600" /> };
    case 'gallery':
      return { label: 'Fleet & Tour Gallery', icon: <ImageIcon className="w-3.5 h-3.5 text-purple-600" /> };
    case 'social-links':
      return { label: 'Social & Directory Links', icon: <Share2 className="w-3.5 h-3.5 text-rose-500" /> };
    case 'team-contacts':
      return { label: 'Team Directory', icon: <Phone className="w-3.5 h-3.5 text-emerald-600" /> };
    case 'pwa-install':
      return { label: 'Add to Home Screen Card', icon: <Smartphone className="w-3.5 h-3.5 text-slate-700" /> };
    case 'faq':
      return { label: 'FAQ & Help Center', icon: <HelpCircle className="w-3.5 h-3.5 text-blue-600" /> };
    case 'contact-form':
      return { label: 'Contact & Enquiry Form', icon: <Mail className="w-3.5 h-3.5 text-rose-600" /> };
    case 'clients':
      return { label: 'Client & Partner Logos', icon: <Briefcase className="w-3.5 h-3.5 text-blue-600" /> };
    case 'video-showcase':
      return { label: 'Video Showcase / Reel', icon: <Video className="w-3.5 h-3.5 text-rose-600" /> };
    case 'location-map':
      return { label: 'Google Map & Location', icon: <MapPin className="w-3.5 h-3.5 text-emerald-600" /> };
    case 'stats-counter':
      return { label: 'Stats & Numbers Counter', icon: <TrendingUp className="w-3.5 h-3.5 text-indigo-600" /> };
    case 'how-it-works':
      return { label: 'How It Works (Steps)', icon: <ListOrdered className="w-3.5 h-3.5 text-amber-600" /> };
    case 'cta-banner':
      return { label: 'Promo & Offer CTA Banner', icon: <Megaphone className="w-3.5 h-3.5 text-rose-600" /> };
    case 'footer':
      return { label: 'Footer & Attribution', icon: <Building2 className="w-3.5 h-3.5 text-slate-500" /> };
    default:
      return { label: type, icon: <Layers className="w-3.5 h-3.5 text-slate-500" /> };
  }
};

const SortableWidgetItem: React.FC<SortableWidgetProps> = ({
  widget,
  isSelected,
  onSelect,
  onToggle,
  onRemove,
}) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: widget.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 1,
  };

  const meta = getWidgetMeta(widget.type);

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={onSelect}
      className={`group flex items-center justify-between p-2 rounded-[4px] border text-xs cursor-pointer select-none transition-all ${
        isSelected
          ? 'bg-[#fafafa] border-[#080808] ring-1 ring-[#080808]'
          : 'bg-white border-[#d8d8d8] hover:border-[#898989]'
      } ${!widget.enabled ? 'opacity-40' : ''}`}
    >
      <div className="flex items-center gap-2 min-w-0">
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-[#898989] hover:text-[#080808] p-0.5"
          onClick={(e) => e.stopPropagation()}
        >
          <GripVertical className="w-3.5 h-3.5" />
        </button>
        <div className="p-1 rounded-[3px] bg-[#f5f5f5] border border-[#d8d8d8]">{meta.icon}</div>
        <span className="font-medium text-[#080808] truncate text-[12px]">{meta.label}</span>
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggle();
          }}
          className="p-1 text-[#898989] hover:text-[#080808] rounded-[3px] hover:bg-[#f5f5f5]"
          title={widget.enabled ? 'Hide Section' : 'Show Section'}
        >
          {widget.enabled ? <Eye className="w-3.5 h-3.5 text-[#363636]" /> : <EyeOff className="w-3.5 h-3.5 text-[#ababab]" />}
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="p-1 text-[#898989] hover:text-[#ee1d36] rounded-[3px] hover:bg-[#fff1f2] opacity-0 group-hover:opacity-100 transition-opacity"
          title="Delete Section"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export const LeftSidebar: React.FC = () => {
  const {
    config,
    selectedWidgetId,
    setSelectedWidgetId,
    toggleWidget,
    reorderWidgets,
    addWidget,
    removeWidget,
    clearAllWidgets,
    loadPreset,
    resetToDefault,
    updateTheme,
    updateBrand,
    updateContact,
  } = useBuilderStore();

  const [activeTab, setActiveTab] = useState<'sections' | 'theme' | 'brand' | 'contact'>('sections');
  const [showAddModal, setShowAddModal] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = config.activeWidgets.findIndex((w) => w.id === active.id);
      const newIndex = config.activeWidgets.findIndex((w) => w.id === over.id);
      reorderWidgets(arrayMove(config.activeWidgets, oldIndex, newIndex));
    }
  };

  return (
    <aside className="w-80 sm:w-84 bg-white border-r border-[#d8d8d8] flex flex-col h-full select-none z-20 shrink-0 shadow-[1px_0_2px_rgba(0,0,0,0.02)]">
      {/* Sidebar Navigation Tabs - Webflow 4px dock */}
      <div className="grid grid-cols-4 p-1.5 gap-1 border-b border-[#d8d8d8] text-[11px] font-medium bg-[#f5f5f5]">
        <button
          onClick={() => setActiveTab('sections')}
          className={`py-1.5 rounded-[4px] flex flex-col items-center gap-1 transition-all ${
            activeTab === 'sections'
              ? 'bg-white text-[#080808] border border-[#d8d8d8] shadow-2xs font-semibold'
              : 'text-[#5a5a5a] hover:text-[#080808] hover:bg-white/60'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Sections</span>
        </button>

        <button
          onClick={() => setActiveTab('theme')}
          className={`py-1.5 rounded-[4px] flex flex-col items-center gap-1 transition-all ${
            activeTab === 'theme'
              ? 'bg-white text-[#080808] border border-[#d8d8d8] shadow-2xs font-semibold'
              : 'text-[#5a5a5a] hover:text-[#080808] hover:bg-white/60'
          }`}
        >
          <Palette className="w-3.5 h-3.5" />
          <span>Theme</span>
        </button>

        <button
          onClick={() => setActiveTab('brand')}
          className={`py-1.5 rounded-[4px] flex flex-col items-center gap-1 transition-all ${
            activeTab === 'brand'
              ? 'bg-white text-[#080808] border border-[#d8d8d8] shadow-2xs font-semibold'
              : 'text-[#5a5a5a] hover:text-[#080808] hover:bg-white/60'
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>Brand</span>
        </button>

        <button
          onClick={() => setActiveTab('contact')}
          className={`py-1.5 rounded-[4px] flex flex-col items-center gap-1 transition-all ${
            activeTab === 'contact'
              ? 'bg-white text-[#080808] border border-[#d8d8d8] shadow-2xs font-semibold'
              : 'text-[#5a5a5a] hover:text-[#080808] hover:bg-white/60'
          }`}
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Contact</span>
        </button>
      </div>

      {/* Tab Contents */}
      <div className="flex-1 overflow-y-auto p-3.5 scrollbar-thin">
        {/* SECTIONS TAB */}
        {activeTab === 'sections' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-[11px] font-medium text-[#5a5a5a] uppercase tracking-[0.06em]">Page Stack</h3>
                <p className="text-[10px] text-[#898989]">
                  {config.activeWidgets.length} section{config.activeWidgets.length === 1 ? '' : 's'} on page
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {config.activeWidgets.length > 0 && (
                  <button
                    onClick={() => {
                      if (confirm('Clear all sections from page? You can start with a fresh blank canvas.')) {
                        clearAllWidgets();
                      }
                    }}
                    className="flex items-center gap-1 px-2 py-1 rounded-[4px] text-[#5a5a5a] hover:text-[#ee1d36] hover:bg-[#fff1f2] text-[11px] font-medium border border-[#d8d8d8] transition-all cursor-pointer"
                    title="Clear all sections (Blank canvas)"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear</span>
                  </button>
                )}
                <button
                  onClick={() => setShowAddModal(true)}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-[#080808] text-white font-medium text-[11px] hover:bg-[#222222] transition-colors cursor-pointer shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>

            {config.activeWidgets.length === 0 ? (
              <div className="p-6 text-center border border-dashed border-[#d8d8d8] rounded-[8px] bg-[#fafafa] my-2">
                <Layers className="w-7 h-7 mx-auto text-[#ababab] mb-2" />
                <h4 className="text-xs font-semibold text-[#080808] mb-1">Canvas is Empty</h4>
                <p className="text-[11px] text-[#5a5a5a] mb-4 leading-relaxed">
                  Start fresh! Add modular sections or load the default template.
                </p>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => setShowAddModal(true)}
                    className="w-full py-1.5 px-3 rounded-[4px] bg-[#080808] text-white text-xs font-medium hover:bg-[#222222] transition-colors shadow-xs cursor-pointer"
                  >
                    + Add Section
                  </button>
                  <button
                    onClick={() => loadPreset()}
                    className="w-full py-1.5 px-3 rounded-[4px] bg-white border border-[#d8d8d8] text-[#080808] text-xs font-medium hover:bg-[#f5f5f5] transition-colors cursor-pointer"
                  >
                    Load Default Preset
                  </button>
                </div>
              </div>
            ) : (
              /* Dnd Sortable Stack */
              <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext
                  items={config.activeWidgets.map((w) => w.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="space-y-1.5">
                    {config.activeWidgets.map((widget) => (
                      <SortableWidgetItem
                        key={widget.id}
                        widget={widget}
                        isSelected={selectedWidgetId === widget.id}
                        onSelect={() => setSelectedWidgetId(widget.id)}
                        onToggle={() => toggleWidget(widget.id)}
                        onRemove={() => removeWidget(widget.id)}
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
            )}
          </div>
        )}

        {/* THEME TAB */}
        {activeTab === 'theme' && (
          <div className="space-y-4 text-xs pb-4">
            {/* Header & Quick Mode Switch */}
            <div className="flex items-center justify-between pb-1 border-b border-[#d8d8d8]">
              <div>
                <h3 className="text-[11px] font-medium text-[#5a5a5a] uppercase tracking-[0.06em]">Styling & Theme</h3>
                <p className="text-[10px] text-[#898989]">Design tokens and visual appearance</p>
              </div>
              <div className="flex items-center gap-1 bg-[#f5f5f5] p-0.5 rounded-[4px] border border-[#d8d8d8]">
                <button
                  type="button"
                  title="Switch to Light Theme"
                  onClick={() => {
                    updateTheme({
                      background: '#ffffff',
                      cardBg: '#ffffff',
                      text: '#080808',
                      muted: '#5a5a5a',
                      border: '#d8d8d8',
                    });
                  }}
                  className={`px-2 py-1 rounded-[3px] text-[10px] font-medium transition-all flex items-center gap-1 cursor-pointer ${
                    !isColorDark(config.brand.theme.background)
                      ? 'bg-white text-[#080808] border border-[#d8d8d8] shadow-2xs font-semibold'
                      : 'text-[#5a5a5a] hover:text-[#080808]'
                  }`}
                >
                  <Sun className="w-3 h-3 text-[#ffae13]" />
                  <span>Light</span>
                </button>
                <button
                  type="button"
                  title="Switch to Dark Theme"
                  onClick={() => {
                    updateTheme({
                      background: '#080808',
                      cardBg: '#141414',
                      text: '#ffffff',
                      muted: '#898989',
                      border: 'rgba(255,255,255,0.12)',
                    });
                  }}
                  className={`px-2 py-1 rounded-[3px] text-[10px] font-medium transition-all flex items-center gap-1 cursor-pointer ${
                    isColorDark(config.brand.theme.background)
                      ? 'bg-[#080808] text-white border border-[#222222] shadow-2xs font-semibold'
                      : 'text-[#5a5a5a] hover:text-[#080808]'
                  }`}
                >
                  <Moon className="w-3 h-3 text-[#3b89ff]" />
                  <span>Dark</span>
                </button>
              </div>
            </div>

            {/* Global Typography / Font Family */}
            <div className="space-y-2 pt-1 border-t border-[#ececec]">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-[#5a5a5a] uppercase tracking-[0.06em] flex items-center gap-1.5">
                  <Type className="w-3.5 h-3.5 text-[#080808]" />
                  <span>Typography</span>
                </span>
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-[3px] bg-[#f5f5f5] text-[#5a5a5a] border border-[#d8d8d8]">
                  {CURATED_FONTS.find((f) => f.fontFamily === config.brand.theme.fontFamily)?.category || 'Modern Sans'}
                </span>
              </div>

              {/* Styled Font Select Dropdown */}
              <div className="relative">
                <select
                  value={config.brand.theme.fontFamily || "'Plus Jakarta Sans', sans-serif"}
                  onChange={(e) => updateTheme({ fontFamily: e.target.value })}
                  className="w-full bg-white border border-[#d8d8d8] hover:border-[#898989] rounded-[4px] px-2.5 py-1.5 text-xs text-[#080808] font-medium focus:outline-none focus:border-[#080808] shadow-2xs cursor-pointer appearance-none pr-8 transition-colors"
                >
                  {CURATED_FONTS.map((font) => (
                    <option key={font.id} value={font.fontFamily}>
                      {font.name} — {font.category}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#5a5a5a] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {/* Live Preview Strip */}
              <div
                className="px-2.5 py-1.5 rounded-[4px] border border-[#d8d8d8] bg-[#fafafa] flex items-center justify-between text-xs transition-all"
                style={{ fontFamily: config.brand.theme.fontFamily || "'Plus Jakarta Sans', sans-serif" }}
              >
                <span className="text-[#080808] font-semibold truncate text-[11px]">
                  {CURATED_FONTS.find((f) => f.fontFamily === config.brand.theme.fontFamily)?.name || 'Plus Jakarta Sans'}
                </span>
                <span className="text-[11px] text-[#5a5a5a] shrink-0 font-normal">
                  Aa Bb Gg 123
                </span>
              </div>
            </div>

            {/* Curated Pro Designer Presets */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-medium text-[#5a5a5a] uppercase tracking-[0.06em]">
                  Color Schemes
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const bg = config.brand.theme.background;
                    const isDark = isColorDark(bg);
                    if (isDark) {
                      updateTheme({
                        cardBg: '#141414',
                        text: '#ffffff',
                        muted: '#898989',
                        border: 'rgba(255,255,255,0.12)',
                        primaryContrast: getContrastColor(config.brand.theme.primary),
                      });
                    } else {
                      updateTheme({
                        cardBg: '#ffffff',
                        text: '#080808',
                        muted: '#5a5a5a',
                        border: '#d8d8d8',
                        primaryContrast: getContrastColor(config.brand.theme.primary),
                      });
                    }
                  }}
                  className="text-[10px] text-[#5a5a5a] hover:text-[#080808] font-medium flex items-center gap-1 hover:underline cursor-pointer"
                  title="Auto-calculate card and text colors from background"
                >
                  <Wand2 className="w-3 h-3 text-[#898989]" />
                  <span>Auto-Tune</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {THEME_PRESETS.map((preset) => {
                  const isActive =
                    config.brand.theme.primary.toLowerCase() === preset.theme.primary.toLowerCase() &&
                    config.brand.theme.background.toLowerCase() === preset.theme.background.toLowerCase();

                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => updateTheme(preset.theme)}
                      className={`p-2.5 rounded-[8px] border text-left transition-all relative group cursor-pointer ${
                        isActive
                          ? 'border-[#080808] bg-[#fafafa] ring-1 ring-[#080808]'
                          : 'border-[#d8d8d8] bg-white hover:border-[#898989]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-medium text-[#080808] tracking-tight">
                          {preset.name}
                        </span>
                        {isActive && <Check className="w-3.5 h-3.5 text-[#080808] shrink-0" />}
                      </div>

                      {/* Clean 3-Dot Swatch (Accent, Card, Bg) */}
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0"
                          style={{ backgroundColor: preset.theme.primary }}
                          title="Accent"
                        />
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0"
                          style={{ backgroundColor: preset.theme.cardBg }}
                          title="Card"
                        />
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0"
                          style={{ backgroundColor: preset.theme.background }}
                          title="Background"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Precision Color Pickers */}
            <div className="space-y-2 bg-[#fafafa] p-3 rounded-[8px] border border-[#d8d8d8]">
              <span className="text-[11px] font-medium text-[#5a5a5a] block mb-1 uppercase tracking-[0.06em]">
                Custom Palette
              </span>

              {/* 1. Primary Accent */}
              <div className="flex items-center justify-between py-1 border-b border-[#d8d8d8]/60">
                <div>
                  <span className="text-[#080808] font-medium block text-[11px]">Primary Accent</span>
                  <span className="text-[9px] text-[#898989] block">Buttons, active tabs, highlights</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={config.brand.theme.primary}
                    onChange={(e) =>
                      updateTheme({
                        primary: e.target.value,
                        primaryContrast: getContrastColor(e.target.value),
                      })
                    }
                    className="w-6 h-6 rounded-[3px] border border-[#d8d8d8] cursor-pointer bg-transparent p-0"
                  />
                  <input
                    type="text"
                    value={config.brand.theme.primary}
                    onChange={(e) =>
                      updateTheme({
                        primary: e.target.value,
                        primaryContrast: getContrastColor(e.target.value),
                      })
                    }
                    className="w-18 px-1.5 py-0.5 text-[11px] font-mono text-[#080808] bg-white border border-[#d8d8d8] rounded-[3px] uppercase"
                  />
                </div>
              </div>

              {/* 2. Card Background */}
              <div className="flex items-center justify-between py-1 border-b border-[#d8d8d8]/60">
                <div>
                  <span className="text-[#080808] font-medium block text-[11px]">Card Surface</span>
                  <span className="text-[9px] text-[#898989] block">Booking, reviews, panels</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={config.brand.theme.cardBg || (isColorDark(config.brand.theme.background) ? '#141414' : '#ffffff')}
                    onChange={(e) => updateTheme({ cardBg: e.target.value })}
                    className="w-6 h-6 rounded-[3px] border border-[#d8d8d8] cursor-pointer bg-transparent p-0"
                  />
                  <input
                    type="text"
                    value={config.brand.theme.cardBg || (isColorDark(config.brand.theme.background) ? '#141414' : '#ffffff')}
                    onChange={(e) => updateTheme({ cardBg: e.target.value })}
                    className="w-18 px-1.5 py-0.5 text-[11px] font-mono text-[#080808] bg-white border border-[#d8d8d8] rounded-[3px] uppercase"
                  />
                </div>
              </div>

              {/* 3. Page Background */}
              <div className="flex items-center justify-between py-1 border-b border-[#d8d8d8]/60">
                <div>
                  <span className="text-[#080808] font-medium block text-[11px]">Backdrop</span>
                  <span className="text-[9px] text-[#898989] block">Overall page canvas</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={config.brand.theme.background}
                    onChange={(e) => updateTheme({ background: e.target.value })}
                    className="w-6 h-6 rounded-[3px] border border-[#d8d8d8] cursor-pointer bg-transparent p-0"
                  />
                  <input
                    type="text"
                    value={config.brand.theme.background}
                    onChange={(e) => updateTheme({ background: e.target.value })}
                    className="w-18 px-1.5 py-0.5 text-[11px] font-mono text-[#080808] bg-white border border-[#d8d8d8] rounded-[3px] uppercase"
                  />
                </div>
              </div>

              {/* 4. Headings & Text Color */}
              <div className="flex items-center justify-between py-1 border-b border-[#d8d8d8]/60">
                <div>
                  <span className="text-[#080808] font-medium block text-[11px]">Main Text</span>
                  <span className="text-[9px] text-[#898989] block">Titles and headings</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={config.brand.theme.text || (isColorDark(config.brand.theme.background) ? '#ffffff' : '#080808')}
                    onChange={(e) => updateTheme({ text: e.target.value })}
                    className="w-6 h-6 rounded-[3px] border border-[#d8d8d8] cursor-pointer bg-transparent p-0"
                  />
                  <input
                    type="text"
                    value={config.brand.theme.text || (isColorDark(config.brand.theme.background) ? '#ffffff' : '#080808')}
                    onChange={(e) => updateTheme({ text: e.target.value })}
                    className="w-18 px-1.5 py-0.5 text-[11px] font-mono text-[#080808] bg-white border border-[#d8d8d8] rounded-[3px] uppercase"
                  />
                </div>
              </div>

              {/* 5. Muted Text Color */}
              <div className="flex items-center justify-between py-1 border-b border-[#d8d8d8]/60">
                <div>
                  <span className="text-[#080808] font-medium block text-[11px]">Muted Text</span>
                  <span className="text-[9px] text-[#898989] block">Subtitles and labels</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={config.brand.theme.muted || (isColorDark(config.brand.theme.background) ? '#898989' : '#5a5a5a')}
                    onChange={(e) => updateTheme({ muted: e.target.value })}
                    className="w-6 h-6 rounded-[3px] border border-[#d8d8d8] cursor-pointer bg-transparent p-0"
                  />
                  <input
                    type="text"
                    value={config.brand.theme.muted || (isColorDark(config.brand.theme.background) ? '#898989' : '#5a5a5a')}
                    onChange={(e) => updateTheme({ muted: e.target.value })}
                    className="w-18 px-1.5 py-0.5 text-[11px] font-mono text-[#080808] bg-white border border-[#d8d8d8] rounded-[3px] uppercase"
                  />
                </div>
              </div>

              {/* 6. Border / Outline Color */}
              <div className="flex items-center justify-between py-1">
                <div>
                  <span className="text-[#080808] font-medium block text-[11px]">Borders</span>
                  <span className="text-[9px] text-[#898989] block">Card and input outlines</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={config.brand.theme.border.startsWith('#') ? config.brand.theme.border : '#d8d8d8'}
                    onChange={(e) => updateTheme({ border: e.target.value })}
                    className="w-6 h-6 rounded-[3px] border border-[#d8d8d8] cursor-pointer bg-transparent p-0"
                  />
                  <span className="text-[10px] font-mono text-[#898989]">Tint</span>
                </div>
              </div>
            </div>

            {/* Custom Backdrop Image Section */}
            <div className="space-y-3 bg-[#fafafa] p-3 rounded-[8px] border border-[#d8d8d8]">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-[#5a5a5a] uppercase tracking-[0.06em]">
                  Backdrop Image
                </span>
                {config.brand.theme.bgImageUrl && (
                  <button
                    type="button"
                    onClick={() => updateTheme({ bgImageUrl: '' })}
                    className="text-[10px] text-[#ee1d36] hover:underline font-medium flex items-center gap-0.5 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                    <span>Remove</span>
                  </button>
                )}
              </div>

              {config.brand.theme.bgImageUrl ? (
                <div className="space-y-2.5">
                  <div className="relative h-20 rounded-[4px] overflow-hidden border border-[#d8d8d8] bg-[#f5f5f5] group">
                    <img
                      src={config.brand.theme.bgImageUrl}
                      alt="Backdrop preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <label className="px-2.5 py-1 bg-white text-[#080808] text-[10px] font-medium rounded-[4px] border border-[#d8d8d8] shadow-xs cursor-pointer hover:bg-[#f5f5f5]">
                        Change Image
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const reader = new FileReader();
                            reader.onload = (ev) => {
                              const res = ev.target?.result as string;
                              if (res) updateTheme({ bgImageUrl: res });
                            };
                            reader.readAsDataURL(file);
                          }}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Opacity Control */}
                  <div>
                    <div className="flex justify-between items-center text-[#363636] mb-1">
                      <span className="text-[11px] font-medium">Image Blend Opacity</span>
                      <span className="font-mono text-[10px] font-medium text-[#080808]">
                        {config.brand.theme.bgImageOpacity ?? 25}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="75"
                      value={config.brand.theme.bgImageOpacity ?? 25}
                      onChange={(e) => updateTheme({ bgImageOpacity: Number(e.target.value) })}
                      className="w-full accent-[#080808] cursor-pointer"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <label className="w-full py-3 px-3 rounded-[4px] border border-dashed border-[#d8d8d8] bg-white hover:bg-[#fafafa] flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors text-center group">
                    <Upload className="w-4 h-4 text-[#898989] group-hover:text-[#080808] transition-colors" />
                    <span className="text-[11px] font-medium text-[#080808]">Upload Custom Image</span>
                    <span className="text-[9px] text-[#898989]">JPG, PNG, WebP from your device</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = (ev) => {
                          const res = ev.target?.result as string;
                          if (res) updateTheme({ bgImageUrl: res, bgImageOpacity: 25 });
                        };
                        reader.readAsDataURL(file);
                      }}
                      className="hidden"
                    />
                  </label>

                  <div className="flex items-center gap-1.5">
                    <input
                      type="url"
                      placeholder="Or paste image URL..."
                      value={config.brand.theme.bgImageUrl || ''}
                      onChange={(e) => updateTheme({ bgImageUrl: e.target.value, bgImageOpacity: 25 })}
                      className="flex-1 bg-white border border-[#d8d8d8] rounded-[4px] px-2 py-1 text-[11px] text-[#080808] placeholder-[#ababab] focus:outline-none focus:border-[#080808]"
                    />
                  </div>

                  <div>
                    <span className="text-[10px] text-[#5a5a5a] font-medium block mb-1">Atmospheric Presets</span>
                    <div className="grid grid-cols-2 gap-1.5">
                      {[
                        { name: 'Night Highway', url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&auto=format&fit=crop&q=80' },
                        { name: 'City Lights', url: 'https://images.unsplash.com/photo-1508873696983-2df5293cb395?w=1200&auto=format&fit=crop&q=80' },
                        { name: 'Mountain Tour', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&auto=format&fit=crop&q=80' },
                        { name: 'Dark Gradient', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80' },
                      ].map((preset) => (
                        <button
                          key={preset.name}
                          type="button"
                          onClick={() => updateTheme({ bgImageUrl: preset.url, bgImageOpacity: 20 })}
                          className="py-1 px-2 rounded-[4px] bg-white border border-[#d8d8d8] text-[#363636] hover:border-[#898989] hover:text-[#080808] text-[10px] font-medium text-left truncate transition-colors cursor-pointer"
                        >
                          {preset.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Geometry & Corner Radii */}
            <div className="space-y-3 bg-[#fafafa] p-3 rounded-[8px] border border-[#d8d8d8]">
              <span className="text-[11px] font-medium text-[#5a5a5a] block uppercase tracking-[0.06em]">
                Geometry & Radii
              </span>

              {/* Card Corner Radius */}
              <div>
                <div className="flex justify-between items-center text-[#363636] mb-1.5">
                  <span className="font-medium text-[11px]">Card Corner Radius</span>
                  <span className="font-mono text-[#080808] font-medium px-1.5 py-0.5 bg-white border border-[#d8d8d8] rounded-[3px] text-[10px]">
                    {config.brand.theme.cardRadius}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mb-2">
                  {['0px', '4px', '8px', '16px'].map((rad) => (
                    <button
                      key={rad}
                      type="button"
                      onClick={() => updateTheme({ cardRadius: rad })}
                      className={`flex-1 py-1 rounded-[3px] text-[10px] font-medium border transition-all cursor-pointer ${
                        config.brand.theme.cardRadius === rad
                          ? 'bg-[#080808] text-white border-[#080808]'
                          : 'bg-white text-[#363636] border-[#d8d8d8] hover:border-[#898989]'
                      }`}
                    >
                      {rad}
                    </button>
                  ))}
                </div>
                <input
                  type="range"
                  min="0"
                  max="24"
                  value={parseInt(config.brand.theme.cardRadius) || 8}
                  onChange={(e) => updateTheme({ cardRadius: `${e.target.value}px` })}
                  className="w-full accent-[#080808] cursor-pointer"
                />
              </div>

              {/* Button Corner Radius - Webflow canonical is 4px */}
              <div>
                <div className="flex justify-between items-center text-[#363636] mb-1.5">
                  <span className="font-medium text-[11px]">Button Corner Radius</span>
                  <span className="font-mono text-[#080808] font-medium px-1.5 py-0.5 bg-white border border-[#d8d8d8] rounded-[3px] text-[10px]">
                    {config.brand.theme.buttonRadius}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mb-2">
                  {[
                    { label: '0px', val: '0px' },
                    { label: '4px (WF)', val: '4px' },
                    { label: '8px', val: '8px' },
                    { label: '12px', val: '12px' },
                  ].map((btnRad) => (
                    <button
                      key={btnRad.val}
                      type="button"
                      onClick={() => updateTheme({ buttonRadius: btnRad.val })}
                      className={`flex-1 py-1 rounded-[3px] text-[10px] font-medium border transition-all cursor-pointer ${
                        config.brand.theme.buttonRadius === btnRad.val
                          ? 'bg-[#080808] text-white border-[#080808]'
                          : 'bg-white text-[#363636] border-[#d8d8d8] hover:border-[#898989]'
                      }`}
                    >
                      {btnRad.label}
                    </button>
                  ))}
                </div>
                <input
                  type="range"
                  min="0"
                  max="24"
                  value={parseInt(config.brand.theme.buttonRadius) || 4}
                  onChange={(e) => updateTheme({ buttonRadius: `${e.target.value}px` })}
                  className="w-full accent-[#080808] cursor-pointer"
                />
              </div>

              {/* Logo Glow */}
              <div className="flex items-center justify-between pt-1 border-t border-[#d8d8d8]/60">
                <div>
                  <span className="text-[#080808] font-medium block text-[11px]">Accent Glow</span>
                  <span className="text-[9px] text-[#898989] block">Ambient radiant light behind logo</span>
                </div>
                <input
                  type="checkbox"
                  checked={config.brand.logoGlow}
                  onChange={(e) => updateBrand({ logoGlow: e.target.checked })}
                  className="w-4 h-4 accent-[#080808] cursor-pointer rounded-[3px]"
                />
              </div>
            </div>
          </div>
        )}

        {/* BRAND TAB */}
        {activeTab === 'brand' && (
          <div className="space-y-3 text-xs">
            <div>
              <h3 className="text-[11px] font-medium text-[#5a5a5a] uppercase tracking-[0.06em] mb-1">Brand Identity</h3>
              <p className="text-[10px] text-[#898989] mb-3">Company profile and titles</p>
            </div>

            <div className="space-y-3 bg-[#fafafa] p-3 rounded-[8px] border border-[#d8d8d8]">
              <div>
                <label className="text-[#363636] font-medium block mb-1">Company / Brand Name</label>
                <input
                  type="text"
                  value={config.brand.name}
                  onChange={(e) => updateBrand({ name: e.target.value })}
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-[#080808] focus:outline-none focus:border-[#080808]"
                />
              </div>

              <div>
                <label className="text-[#363636] font-medium block mb-1">Tagline</label>
                <textarea
                  rows={2}
                  value={config.brand.tagline}
                  onChange={(e) => updateBrand({ tagline: e.target.value })}
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-[#080808] focus:outline-none focus:border-[#080808]"
                />
              </div>

              <div>
                <label className="text-[#363636] font-medium block mb-1">Location City</label>
                <input
                  type="text"
                  value={config.brand.locationText}
                  onChange={(e) => updateBrand({ locationText: e.target.value })}
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-[#080808] focus:outline-none focus:border-[#080808]"
                />
              </div>

              <div>
                <label className="text-[#363636] font-medium block mb-1">Verified Partner Badge</label>
                <input
                  type="text"
                  value={config.brand.badge}
                  onChange={(e) => updateBrand({ badge: e.target.value })}
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-[#080808] focus:outline-none focus:border-[#080808]"
                />
              </div>

              <div>
                <label className="text-[#363636] font-medium block mb-1">Logo Image URL</label>
                <input
                  type="text"
                  value={config.brand.logoUrl}
                  onChange={(e) => updateBrand({ logoUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-[#080808] text-[11px] focus:outline-none focus:border-[#080808]"
                />
              </div>

              {/* Logo Shape & Geometry */}
              <div className="pt-2 border-t border-[#d8d8d8]/60 space-y-2.5">
                <div>
                  <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a] block mb-1">
                    Logo Shape
                  </label>
                  <div className="grid grid-cols-4 gap-1 p-0.5 bg-[#f5f5f5] rounded-[4px] border border-[#d8d8d8]">
                    {[
                      { id: 'circle', label: 'Circle', radius: '50%' },
                      { id: 'squircle', label: 'Squircle', radius: '28%' },
                      { id: 'rounded', label: 'Rounded', radius: '16px' },
                      { id: 'square', label: 'Square', radius: '0px' },
                    ].map((shape) => {
                      const isSelected =
                        config.brand.logoShape === shape.id ||
                        (shape.id === 'circle' && (!config.brand.logoShape || config.brand.logoShape === 'circle'));
                      return (
                        <button
                          key={shape.id}
                          type="button"
                          onClick={() =>
                            updateBrand({
                              logoShape: shape.id as any,
                              logoRadius: shape.radius,
                            })
                          }
                          className={`py-1 text-[10px] font-medium rounded-[3px] text-center transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-white text-[#080808] border border-[#d8d8d8] shadow-2xs font-semibold'
                              : 'text-[#5a5a5a] hover:text-[#080808]'
                          }`}
                        >
                          {shape.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Border Radius Slider */}
                <div>
                  <div className="flex items-center justify-between text-[#363636] mb-1">
                    <label className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#5a5a5a]">
                      Border Radius
                    </label>
                    <span className="font-mono text-[10px] font-medium px-1.5 py-0.5 bg-[#f5f5f5] border border-[#d8d8d8] rounded-[3px] text-[#080808]">
                      {config.brand.logoRadius || (config.brand.logoShape === 'square' ? '0px' : config.brand.logoShape === 'squircle' ? '28%' : config.brand.logoShape === 'rounded' ? '16px' : '50%')}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="48"
                    value={
                      config.brand.logoRadius?.endsWith('%')
                        ? 48
                        : parseInt(config.brand.logoRadius || (config.brand.logoShape === 'square' ? '0' : config.brand.logoShape === 'rounded' ? '16' : '48'), 10) || 0
                    }
                    onChange={(e) =>
                      updateBrand({
                        logoShape: Number(e.target.value) === 0 ? 'square' : Number(e.target.value) >= 44 ? 'circle' : 'custom',
                        logoRadius: Number(e.target.value) >= 44 ? '50%' : `${e.target.value}px`,
                      })
                    }
                    className="w-full accent-[#080808] cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CONTACT TAB */}
        {activeTab === 'contact' && (
          <div className="space-y-3 text-xs">
            <div>
              <h3 className="text-[11px] font-medium text-[#5a5a5a] uppercase tracking-[0.06em] mb-1">Contact Helplines</h3>
              <p className="text-[10px] text-[#898989] mb-3">Phone, WhatsApp and office details</p>
            </div>

            <div className="space-y-3 bg-[#fafafa] p-3 rounded-[8px] border border-[#d8d8d8]">
              <div>
                <label className="text-[#363636] font-medium block mb-1">Primary Call Phone</label>
                <input
                  type="text"
                  value={config.contact.primaryPhone}
                  onChange={(e) => updateContact({ primaryPhone: e.target.value })}
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-[#080808] focus:outline-none focus:border-[#080808]"
                />
              </div>

              <div>
                <label className="text-[#363636] font-medium block mb-1">WhatsApp Number (with country code)</label>
                <input
                  type="text"
                  value={config.contact.whatsappPhone}
                  onChange={(e) => updateContact({ whatsappPhone: e.target.value })}
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-[#080808] focus:outline-none focus:border-[#080808]"
                />
              </div>

              <div>
                <label className="text-[#363636] font-medium block mb-1">Secondary Helpline Phone</label>
                <input
                  type="text"
                  value={config.contact.secondaryPhone}
                  onChange={(e) => updateContact({ secondaryPhone: e.target.value })}
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-[#080808] focus:outline-none focus:border-[#080808]"
                />
              </div>

              <div>
                <label className="text-[#363636] font-medium block mb-1">Google Maps / Directions URL</label>
                <input
                  type="text"
                  value={config.contact.googleMapsUrl}
                  onChange={(e) => updateContact({ googleMapsUrl: e.target.value })}
                  className="w-full bg-white border border-[#d8d8d8] rounded-[4px] px-2.5 py-1.5 text-[#080808] text-[11px] focus:outline-none focus:border-[#080808]"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Big Component Library Modal */}
      <ComponentLibraryModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={(type) => addWidget(type)}
      />
    </aside>
  );
};
