import { create } from 'zustand';
import { AppConfig, DeviceMode, WidgetInstance, WidgetType, BrandConfig, ThemeConfig, ContactConfig, SocialLink } from '../types/config';
import { DEFAULT_CONFIG, PRESET_TAXI_WIDGETS } from '../lib/defaultConfig';

interface BuilderState {
  config: AppConfig;
  deviceMode: DeviceMode;
  activeTab: 'widgets' | 'design' | 'settings';
  selectedWidgetId: string | null;
  zoom: number;

  // Navigation & View Actions
  setDeviceMode: (mode: DeviceMode) => void;
  setActiveTab: (tab: 'widgets' | 'design' | 'settings') => void;
  setSelectedWidgetId: (id: string | null) => void;
  setZoom: (zoom: number) => void;

  // Widget Actions
  toggleWidget: (id: string) => void;
  reorderWidgets: (newWidgets: WidgetInstance[]) => void;
  addWidget: (type: WidgetType) => void;
  removeWidget: (id: string) => void;
  clearAllWidgets: () => void;
  loadPreset: () => void;
  updateWidgetSettings: (id: string, settings: Record<string, any>) => void;

  // Config Actions
  updateBrand: (brand: Partial<BrandConfig>) => void;
  updateTheme: (theme: Partial<ThemeConfig>) => void;
  updateContact: (contact: Partial<ContactConfig>) => void;
  updateSocialLinks: (socialLinks: SocialLink[]) => void;
  setFullConfig: (config: AppConfig) => void;
  resetToDefault: () => void;
}

export const useBuilderStore = create<BuilderState>((set) => ({
  config: DEFAULT_CONFIG,
  deviceMode: 'phone',
  activeTab: 'widgets',
  selectedWidgetId: null,
  zoom: 100,

  setDeviceMode: (deviceMode) => set({ deviceMode }),
  setActiveTab: (activeTab) => set({ activeTab }),
  setSelectedWidgetId: (selectedWidgetId) => set({ selectedWidgetId }),
  setZoom: (zoom) => set({ zoom }),

  toggleWidget: (id) =>
    set((state) => ({
      config: {
        ...state.config,
        activeWidgets: state.config.activeWidgets.map((w) =>
          w.id === id ? { ...w, enabled: !w.enabled } : w
        ),
      },
    })),

  reorderWidgets: (newWidgets) =>
    set((state) => ({
      config: {
        ...state.config,
        activeWidgets: newWidgets,
      },
    })),

  addWidget: (type) =>
    set((state) => {
      const newId = `w-${type}-${Date.now().toString().slice(-4)}`;
      const newWidget: WidgetInstance = { id: newId, type, enabled: true };
      return {
        config: {
          ...state.config,
          activeWidgets: [...state.config.activeWidgets, newWidget],
        },
        selectedWidgetId: newId,
      };
    }),

  removeWidget: (id) =>
    set((state) => ({
      config: {
        ...state.config,
        activeWidgets: state.config.activeWidgets.filter((w) => w.id !== id),
      },
      selectedWidgetId: state.selectedWidgetId === id ? null : state.selectedWidgetId,
    })),

  clearAllWidgets: () =>
    set((state) => ({
      config: {
        ...state.config,
        activeWidgets: [],
      },
      selectedWidgetId: null,
    })),

  loadPreset: () =>
    set((state) => ({
      config: {
        ...state.config,
        activeWidgets: PRESET_TAXI_WIDGETS,
      },
      selectedWidgetId: PRESET_TAXI_WIDGETS[0]?.id || null,
    })),

  updateWidgetSettings: (id, settings) =>
    set((state) => ({
      config: {
        ...state.config,
        activeWidgets: state.config.activeWidgets.map((w) =>
          w.id === id ? { ...w, settings: { ...w.settings, ...settings } } : w
        ),
      },
    })),

  updateBrand: (brandUpdate) =>
    set((state) => ({
      config: {
        ...state.config,
        brand: { ...state.config.brand, ...brandUpdate },
      },
    })),

  updateTheme: (themeUpdate) =>
    set((state) => ({
      config: {
        ...state.config,
        brand: {
          ...state.config.brand,
          theme: { ...state.config.brand.theme, ...themeUpdate },
        },
      },
    })),

  updateContact: (contactUpdate) =>
    set((state) => ({
      config: {
        ...state.config,
        contact: { ...state.config.contact, ...contactUpdate },
      },
    })),

  updateSocialLinks: (socialLinks) =>
    set((state) => ({
      config: {
        ...state.config,
        socialLinks,
      },
    })),

  setFullConfig: (config) => set({ config }),
  resetToDefault: () => set({ config: DEFAULT_CONFIG }),
}));
