import { ThemeConfig } from '../types/config';

// Utility to determine if a hex color is light or dark
export function isColorDark(hexColor: string): boolean {
  if (!hexColor) return false;
  let hex = hexColor.replace('#', '');
  if (hex.length === 3) {
    hex = hex.split('').map((c) => c + c).join('');
  }
  if (hex.length !== 6) return false;

  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  // YIQ formula
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq < 128;
}

export function getContrastColor(hexColor: string): '#ffffff' | '#0f172a' {
  return isColorDark(hexColor) ? '#ffffff' : '#0f172a';
}

export interface ComputedTheme {
  primary: string;
  primaryHover: string;
  primaryContrast: string;
  background: string;
  cardBg: string;
  text: string;
  muted: string;
  border: string;
  inputBg: string;
  accent: string;
  cardRadius: string;
  buttonRadius: string;
  bgImageUrl?: string;
  bgImageOpacity: number;
  isDark: boolean;
  fontFamily: string;
}

export interface FontOption {
  id: string;
  name: string;
  category: 'Modern Sans' | 'Editorial & Luxury' | 'Classic Serif' | 'Geometric';
  fontFamily: string;
  sample: string;
  description: string;
}

export const CURATED_FONTS: FontOption[] = [
  {
    id: 'plus-jakarta',
    name: 'Plus Jakarta Sans',
    category: 'Modern Sans',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    sample: 'Modern & High-End',
    description: 'Clean, punchy, modern tech & premium mobility',
  },
  {
    id: 'inter',
    name: 'Inter',
    category: 'Modern Sans',
    fontFamily: "'Inter', sans-serif",
    sample: 'Precision & Clarity',
    description: 'Timeless Swiss minimalist clarity and precision',
  },
  {
    id: 'outfit',
    name: 'Outfit',
    category: 'Geometric',
    fontFamily: "'Outfit', sans-serif",
    sample: 'Airy & Contemporary',
    description: 'Contemporary, airy, high-end lifestyle & travel',
  },
  {
    id: 'dm-sans',
    name: 'DM Sans',
    category: 'Geometric',
    fontFamily: "'DM Sans', sans-serif",
    sample: 'Effortless Legibility',
    description: 'Humanist geometric warmth and effortless legibility',
  },
  {
    id: 'poppins',
    name: 'Poppins',
    category: 'Geometric',
    fontFamily: "'Poppins', sans-serif",
    sample: 'Friendly & Rounded',
    description: 'Friendly rounded geometry with high conversion appeal',
  },
  {
    id: 'manrope',
    name: 'Manrope',
    category: 'Modern Sans',
    fontFamily: "'Manrope', sans-serif",
    sample: 'Corporate Precision',
    description: 'Ultra-clean corporate poise and elite clarity',
  },
  {
    id: 'space-grotesk',
    name: 'Space Grotesk',
    category: 'Modern Sans',
    fontFamily: "'Space Grotesk', sans-serif",
    sample: 'Bold & Futuristic',
    description: 'Modernist monospace-infused designer character',
  },
  {
    id: 'syne',
    name: 'Syne',
    category: 'Editorial & Luxury',
    fontFamily: "'Syne', sans-serif",
    sample: 'Avant-Garde Luxury',
    description: 'Avant-garde, fashion-forward, bold luxury presence',
  },
  {
    id: 'playfair',
    name: 'Playfair Display',
    category: 'Classic Serif',
    fontFamily: "'Playfair Display', serif",
    sample: 'Royal Heritage Serif',
    description: 'Royal heritage, executive limousine & regal tours',
  },
  {
    id: 'cinzel',
    name: 'Cinzel',
    category: 'Classic Serif',
    fontFamily: "'Cinzel', serif",
    sample: 'Presidential Elegance',
    description: 'Classical Roman luxury elegance and presidential prestige',
  },
];

export function getComputedTheme(theme: Partial<ThemeConfig> = {}): ComputedTheme {
  const primary = theme.primary || '#2563eb';
  const background = theme.background || '#f8fafc';
  const isDark = isColorDark(background);

  const cardBg = theme.cardBg || (isDark ? '#111827' : '#ffffff');
  const text = theme.text || (isDark ? '#f8fafc' : '#0f172a');
  const muted = theme.muted || (isDark ? '#94a3b8' : '#64748b');
  const border = theme.border || (isDark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.08)');
  const inputBg = isDark ? 'rgba(255,255,255,0.06)' : '#f8fafc';
  const primaryContrast = theme.primaryContrast || getContrastColor(primary);
  const fontFamily = theme.fontFamily || "'Plus Jakarta Sans', sans-serif";

  return {
    primary,
    primaryHover: theme.primaryHover || primary,
    primaryContrast,
    background,
    cardBg,
    text,
    muted,
    border,
    inputBg,
    accent: theme.accent || primary,
    cardRadius: theme.cardRadius || '20px',
    buttonRadius: theme.buttonRadius || '12px',
    bgImageUrl: theme.bgImageUrl,
    bgImageOpacity: theme.bgImageOpacity ?? 25,
    isDark,
    fontFamily,
  };
}

export interface ThemePreset {
  id: string;
  name: string;
  category: 'dark' | 'light';
  theme: ThemeConfig;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'sapphire',
    name: 'Sapphire',
    category: 'dark',
    theme: {
      primary: '#2563eb',
      primaryHover: '#1d4ed8',
      primaryContrast: '#ffffff',
      background: '#090d16',
      cardBg: '#111827',
      text: '#f8fafc',
      muted: '#94a3b8',
      border: 'rgba(255,255,255,0.09)',
      accent: '#38bdf8',
      cardRadius: '20px',
      buttonRadius: '12px',
    },
  },
  {
    id: 'amber',
    name: 'Amber Gold',
    category: 'dark',
    theme: {
      primary: '#f59e0b',
      primaryHover: '#d97706',
      primaryContrast: '#000000',
      background: '#0c0e14',
      cardBg: '#161a24',
      text: '#ffffff',
      muted: '#a1a1aa',
      border: 'rgba(245,158,11,0.18)',
      accent: '#22c55e',
      cardRadius: '22px',
      buttonRadius: '14px',
    },
  },
  {
    id: 'emerald',
    name: 'Emerald',
    category: 'dark',
    theme: {
      primary: '#10b981',
      primaryHover: '#059669',
      primaryContrast: '#ffffff',
      background: '#04140e',
      cardBg: '#0b261d',
      text: '#ecfdf5',
      muted: '#6ee7b7',
      border: 'rgba(16,185,129,0.18)',
      accent: '#34d399',
      cardRadius: '24px',
      buttonRadius: '12px',
    },
  },
  {
    id: 'violet',
    name: 'Violet',
    category: 'dark',
    theme: {
      primary: '#8b5cf6',
      primaryHover: '#7c3aed',
      primaryContrast: '#ffffff',
      background: '#090714',
      cardBg: '#15102a',
      text: '#f5f3ff',
      muted: '#c4b5fd',
      border: 'rgba(139,92,246,0.18)',
      accent: '#a78bfa',
      cardRadius: '20px',
      buttonRadius: '12px',
    },
  },
  {
    id: 'crimson',
    name: 'Crimson',
    category: 'dark',
    theme: {
      primary: '#f43f5e',
      primaryHover: '#e11d48',
      primaryContrast: '#ffffff',
      background: '#0f0a0c',
      cardBg: '#1c1216',
      text: '#fff1f2',
      muted: '#fda4af',
      border: 'rgba(244,63,94,0.18)',
      accent: '#fb7185',
      cardRadius: '18px',
      buttonRadius: '10px',
    },
  },
  {
    id: 'nordic',
    name: 'Nordic Light',
    category: 'light',
    theme: {
      primary: '#0f172a',
      primaryHover: '#1e293b',
      primaryContrast: '#ffffff',
      background: '#f8fafc',
      cardBg: '#ffffff',
      text: '#0f172a',
      muted: '#64748b',
      border: 'rgba(15,23,42,0.08)',
      accent: '#2563eb',
      cardRadius: '20px',
      buttonRadius: '12px',
    },
  },
  {
    id: 'sandstone',
    name: 'Sandstone',
    category: 'light',
    theme: {
      primary: '#d97706',
      primaryHover: '#b45309',
      primaryContrast: '#ffffff',
      background: '#faf7f2',
      cardBg: '#ffffff',
      text: '#1c1917',
      muted: '#78716c',
      border: 'rgba(28,25,23,0.08)',
      accent: '#f59e0b',
      cardRadius: '24px',
      buttonRadius: '16px',
    },
  },
  {
    id: 'cyan',
    name: 'Cyan Neon',
    category: 'dark',
    theme: {
      primary: '#06b6d4',
      primaryHover: '#0891b2',
      primaryContrast: '#000000',
      background: '#030712',
      cardBg: '#0b1324',
      text: '#ecfeff',
      muted: '#67e8f9',
      border: 'rgba(6,182,212,0.22)',
      accent: '#38bdf8',
      cardRadius: '16px',
      buttonRadius: '8px',
    },
  },
];
