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
  Image as ImageIcon,
  Share2,
  Smartphone,
  CheckCircle,
  Menu,
} from 'lucide-react';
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
    case 'gallery':
      return { label: 'Fleet & Tour Gallery', icon: <ImageIcon className="w-3.5 h-3.5 text-purple-600" /> };
    case 'social-links':
      return { label: 'Social & Directory Links', icon: <Share2 className="w-3.5 h-3.5 text-rose-500" /> };
    case 'team-contacts':
      return { label: 'Team Directory', icon: <Phone className="w-3.5 h-3.5 text-emerald-600" /> };
    case 'pwa-install':
      return { label: 'Add to Home Screen Card', icon: <Smartphone className="w-3.5 h-3.5 text-slate-700" /> };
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
      className={`group flex items-center justify-between p-2.5 rounded-xl border text-xs cursor-pointer select-none transition-all shadow-2xs ${
        isSelected
          ? 'bg-slate-50 border-slate-900 ring-1 ring-slate-900/10'
          : 'bg-white border-slate-200/90 hover:border-slate-300 hover:bg-slate-50/60'
      } ${!widget.enabled ? 'opacity-40' : ''}`}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-slate-400 hover:text-slate-700 p-0.5"
          onClick={(e) => e.stopPropagation()}
        >
          <GripVertical className="w-3.5 h-3.5" />
        </button>
        <div className="p-1 rounded-lg bg-slate-100 border border-slate-200/80">{meta.icon}</div>
        <span className="font-semibold text-slate-800 truncate">{meta.label}</span>
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggle();
          }}
          className="p-1 text-slate-400 hover:text-slate-700 rounded hover:bg-slate-100"
          title={widget.enabled ? 'Hide Section' : 'Show Section'}
        >
          {widget.enabled ? <Eye className="w-3.5 h-3.5 text-slate-600" /> : <EyeOff className="w-3.5 h-3.5 text-slate-400" />}
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="p-1 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50 opacity-0 group-hover:opacity-100 transition-opacity"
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
    <aside className="w-80 sm:w-88 bg-white border-r border-slate-200/90 flex flex-col h-full select-none z-20 shrink-0 shadow-[1px_0_4px_rgba(0,0,0,0.01)]">
      {/* Sidebar Navigation Tabs */}
      <div className="grid grid-cols-4 p-2 gap-1 border-b border-slate-200 text-[11px] font-semibold bg-slate-50/70">
        <button
          onClick={() => setActiveTab('sections')}
          className={`py-2 rounded-lg flex flex-col items-center gap-1 transition-all ${
            activeTab === 'sections'
              ? 'bg-white text-slate-900 shadow-xs border border-slate-200 font-bold'
              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Sections</span>
        </button>

        <button
          onClick={() => setActiveTab('theme')}
          className={`py-2 rounded-lg flex flex-col items-center gap-1 transition-all ${
            activeTab === 'theme'
              ? 'bg-white text-slate-900 shadow-xs border border-slate-200 font-bold'
              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Palette className="w-3.5 h-3.5" />
          <span>Theme</span>
        </button>

        <button
          onClick={() => setActiveTab('brand')}
          className={`py-2 rounded-lg flex flex-col items-center gap-1 transition-all ${
            activeTab === 'brand'
              ? 'bg-white text-slate-900 shadow-xs border border-slate-200 font-bold'
              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>Brand</span>
        </button>

        <button
          onClick={() => setActiveTab('contact')}
          className={`py-2 rounded-lg flex flex-col items-center gap-1 transition-all ${
            activeTab === 'contact'
              ? 'bg-white text-slate-900 shadow-xs border border-slate-200 font-bold'
              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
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
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Page Stack</h3>
                <p className="text-[10px] text-slate-500">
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
                    className="flex items-center gap-1 px-2 py-1 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 text-[11px] font-medium border border-slate-200 transition-all active:scale-95"
                    title="Clear all sections (Blank canvas)"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear</span>
                  </button>
                )}
                <button
                  onClick={() => setShowAddModal(true)}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 text-white font-semibold text-[11px] shadow-xs hover:bg-slate-800 transition-all active:scale-95"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>

            {config.activeWidgets.length === 0 ? (
              <div className="p-6 text-center border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/60 my-2">
                <Layers className="w-8 h-8 mx-auto text-slate-300 mb-2" />
                <h4 className="text-xs font-bold text-slate-800 mb-1">Canvas is Empty</h4>
                <p className="text-[11px] text-slate-500 mb-4 leading-relaxed">
                  Start fresh! Add modular sections or load the default template.
                </p>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => setShowAddModal(true)}
                    className="w-full py-1.5 px-3 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-all shadow-xs"
                  >
                    + Add Section
                  </button>
                  <button
                    onClick={() => loadPreset()}
                    className="w-full py-1.5 px-3 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-all shadow-2xs"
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
          <div className="space-y-4 text-xs">
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">Color Palette</h3>
              <p className="text-[10px] text-slate-500 mb-3">Live real-time CSS variable styling</p>
            </div>

            <div className="space-y-3 bg-slate-50/70 p-3 rounded-xl border border-slate-200">
              <div className="flex items-center justify-between">
                <span className="text-slate-700 font-medium">Primary Accent</span>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={config.brand.theme.primary}
                    onChange={(e) => updateTheme({ primary: e.target.value })}
                    className="w-7 h-7 rounded border border-slate-300 cursor-pointer bg-transparent"
                  />
                  <span className="font-mono text-[11px] text-slate-600">{config.brand.theme.primary}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-700 font-medium">Page Background</span>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={config.brand.theme.background}
                    onChange={(e) => updateTheme({ background: e.target.value })}
                    className="w-7 h-7 rounded border border-slate-300 cursor-pointer bg-transparent"
                  />
                  <span className="font-mono text-[11px] text-slate-600">{config.brand.theme.background}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-700 font-medium">Text Color</span>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={config.brand.theme.text}
                    onChange={(e) => updateTheme({ text: e.target.value })}
                    className="w-7 h-7 rounded border border-slate-300 cursor-pointer bg-transparent"
                  />
                  <span className="font-mono text-[11px] text-slate-600">{config.brand.theme.text}</span>
                </div>
              </div>
            </div>

            {/* Geometry Radii */}
            <div className="space-y-3 bg-slate-50/70 p-3 rounded-xl border border-slate-200">
              <span className="text-xs font-bold text-slate-900 block">Geometry & Radius</span>

              <div>
                <div className="flex justify-between text-slate-700 mb-1">
                  <span>Card Corner Radius</span>
                  <span className="font-mono text-slate-900 font-semibold">{config.brand.theme.cardRadius}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="36"
                  value={parseInt(config.brand.theme.cardRadius) || 20}
                  onChange={(e) => updateTheme({ cardRadius: `${e.target.value}px` })}
                  className="w-full accent-slate-900 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-700 mb-1">
                  <span>Button Corner Radius</span>
                  <span className="font-mono text-slate-900 font-semibold">{config.brand.theme.buttonRadius}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="36"
                  value={parseInt(config.brand.theme.buttonRadius) || 12}
                  onChange={(e) => updateTheme({ buttonRadius: `${e.target.value}px` })}
                  className="w-full accent-slate-900 cursor-pointer"
                />
              </div>

              {/* Logo Glow */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-slate-700">Logo Glow Effect</span>
                <input
                  type="checkbox"
                  checked={config.brand.logoGlow}
                  onChange={(e) => updateBrand({ logoGlow: e.target.checked })}
                  className="w-4 h-4 accent-slate-900 cursor-pointer rounded"
                />
              </div>
            </div>
          </div>
        )}

        {/* BRAND TAB */}
        {activeTab === 'brand' && (
          <div className="space-y-3 text-xs">
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">Brand Identity</h3>
              <p className="text-[10px] text-slate-500 mb-3">Company profile and titles</p>
            </div>

            <div className="space-y-3 bg-slate-50/70 p-3 rounded-xl border border-slate-200">
              <div>
                <label className="text-slate-700 font-medium block mb-1">Company / Brand Name</label>
                <input
                  type="text"
                  value={config.brand.name}
                  onChange={(e) => updateBrand({ name: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900 focus:outline-none focus:border-slate-400"
                />
              </div>

              <div>
                <label className="text-slate-700 font-medium block mb-1">Tagline</label>
                <textarea
                  rows={2}
                  value={config.brand.tagline}
                  onChange={(e) => updateBrand({ tagline: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900 focus:outline-none focus:border-slate-400"
                />
              </div>

              <div>
                <label className="text-slate-700 font-medium block mb-1">Location City</label>
                <input
                  type="text"
                  value={config.brand.locationText}
                  onChange={(e) => updateBrand({ locationText: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900 focus:outline-none focus:border-slate-400"
                />
              </div>

              <div>
                <label className="text-slate-700 font-medium block mb-1">Verified Partner Badge</label>
                <input
                  type="text"
                  value={config.brand.badge}
                  onChange={(e) => updateBrand({ badge: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900 focus:outline-none focus:border-slate-400"
                />
              </div>

              <div>
                <label className="text-slate-700 font-medium block mb-1">Logo Image URL</label>
                <input
                  type="text"
                  value={config.brand.logoUrl}
                  onChange={(e) => updateBrand({ logoUrl: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900 text-[11px] focus:outline-none focus:border-slate-400"
                />
              </div>
            </div>
          </div>
        )}

        {/* CONTACT TAB */}
        {activeTab === 'contact' && (
          <div className="space-y-3 text-xs">
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">Contact Helplines</h3>
              <p className="text-[10px] text-slate-500 mb-3">Phone, WhatsApp and office details</p>
            </div>

            <div className="space-y-3 bg-slate-50/70 p-3 rounded-xl border border-slate-200">
              <div>
                <label className="text-slate-700 font-medium block mb-1">Primary Call Phone</label>
                <input
                  type="text"
                  value={config.contact.primaryPhone}
                  onChange={(e) => updateContact({ primaryPhone: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900 focus:outline-none focus:border-slate-400"
                />
              </div>

              <div>
                <label className="text-slate-700 font-medium block mb-1">WhatsApp Number (with country code)</label>
                <input
                  type="text"
                  value={config.contact.whatsappPhone}
                  onChange={(e) => updateContact({ whatsappPhone: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900 focus:outline-none focus:border-slate-400"
                />
              </div>

              <div>
                <label className="text-slate-700 font-medium block mb-1">Secondary Helpline Phone</label>
                <input
                  type="text"
                  value={config.contact.secondaryPhone}
                  onChange={(e) => updateContact({ secondaryPhone: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900 focus:outline-none focus:border-slate-400"
                />
              </div>

              <div>
                <label className="text-slate-700 font-medium block mb-1">Google Maps / Directions URL</label>
                <input
                  type="text"
                  value={config.contact.googleMapsUrl}
                  onChange={(e) => updateContact({ googleMapsUrl: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900 text-[11px] focus:outline-none focus:border-slate-400"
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
