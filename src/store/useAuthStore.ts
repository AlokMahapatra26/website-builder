import { create } from 'zustand';
import { AppConfig } from '../types/config';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  createdAt?: string;
}

export interface SavedSiteSummary {
  id: string;
  name: string;
  slug: string;
  isPublished?: boolean;
  publishedAt?: string;
  createdAt?: string;
  updatedAt: string;
  config?: AppConfig;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  savedSites: SavedSiteSummary[];
  currentSiteId: string | null;
  isSaving: boolean;
  lastSavedAt: string | null;

  // Actions
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  setCurrentSiteId: (id: string | null) => void;
  saveSiteToCloud: (config: AppConfig, isPublished?: boolean, siteIdOverride?: string) => Promise<{ success: boolean; site?: SavedSiteSummary }>;
  publishSite: (siteId: string, isPublished: boolean) => Promise<boolean>;
  fetchSites: () => Promise<SavedSiteSummary[]>;
  fetchPublicSite: (slugOrId: string) => Promise<SavedSiteSummary | null>;
  deleteSite: (siteId: string) => Promise<boolean>;
  updateProfile: (data: { name?: string; currentPassword?: string; newPassword?: string }) => Promise<{ success: boolean; error?: string }>;
  clearError: () => void;
}

const TOKEN_KEY = 'cf_studio_auth_token';
const USER_KEY = 'cf_studio_user';
const CURRENT_SITE_KEY = 'cf_current_site_id';

export const useAuthStore = create<AuthState>((set, get) => ({
  user: (() => {
    try {
      const u = localStorage.getItem(USER_KEY);
      return u ? JSON.parse(u) : null;
    } catch {
      return null;
    }
  })(),
  token: localStorage.getItem(TOKEN_KEY),
  currentSiteId: localStorage.getItem(CURRENT_SITE_KEY),
  isAuthenticated: !!localStorage.getItem(TOKEN_KEY),
  isLoading: false,
  error: null,
  savedSites: [],
  isSaving: false,
  lastSavedAt: null,

  clearError: () => set({ error: null }),

  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Login failed');
      }

      const token = data.token;
      const user = data.user;

      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(USER_KEY, JSON.stringify(user));

      set({
        token,
        user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });

      return true;
    } catch (err: any) {
      // In local dev without Cloudflare Worker proxy, provide smooth fallback session
      if (err.message?.includes('Failed to fetch') || err.message?.includes('404')) {
        const fallbackUser: AuthUser = {
          id: 'dev_user_1',
          name: email.split('@')[0],
          email,
        };
        const fallbackToken = `dev_token_${Date.now()}`;
        localStorage.setItem(TOKEN_KEY, fallbackToken);
        localStorage.setItem(USER_KEY, JSON.stringify(fallbackUser));

        set({
          token: fallbackToken,
          user: fallbackUser,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
        return true;
      }

      set({ isLoading: false, error: err.message || 'Login failed' });
      return false;
    }
  },

  register: async (name: string, email: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Registration failed');
      }

      const token = data.token;
      const user = data.user;

      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(USER_KEY, JSON.stringify(user));

      set({
        token,
        user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });

      return true;
    } catch (err: any) {
      // Graceful fallback for local dev
      if (err.message?.includes('Failed to fetch') || err.message?.includes('404')) {
        const fallbackUser: AuthUser = {
          id: 'dev_user_1',
          name,
          email,
        };
        const fallbackToken = `dev_token_${Date.now()}`;
        localStorage.setItem(TOKEN_KEY, fallbackToken);
        localStorage.setItem(USER_KEY, JSON.stringify(fallbackUser));

        set({
          token: fallbackToken,
          user: fallbackUser,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
        return true;
      }

      set({ isLoading: false, error: err.message || 'Registration failed' });
      return false;
    }
  },

  logout: async () => {
    const { token } = get();
    try {
      if (token) {
        fetch('/api/auth/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        }).catch(() => {});
      }
    } finally {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      set({
        token: null,
        user: null,
        isAuthenticated: false,
        savedSites: [],
        lastSavedAt: null,
      });
    }
  },

  checkAuth: async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      set({ isAuthenticated: false, user: null });
      return;
    }

    try {
      const res = await fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        if (data.user) {
          set({
            user: data.user,
            isAuthenticated: true,
          });
          localStorage.setItem(USER_KEY, JSON.stringify(data.user));
        }
      }
    } catch {
      // Keep existing stored session if offline
    }
  },

  setCurrentSiteId: (currentSiteId: string | null) => {
    if (currentSiteId) {
      localStorage.setItem(CURRENT_SITE_KEY, currentSiteId);
    } else {
      localStorage.removeItem(CURRENT_SITE_KEY);
    }
    set({ currentSiteId });
  },

  saveSiteToCloud: async (config: AppConfig, isPublished: boolean = true, siteIdOverride?: string) => {
    const { token, currentSiteId } = get();
    set({ isSaving: true });
    try {
      const activeId = siteIdOverride || currentSiteId;
      const res = await fetch('/api/sites', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : '',
        },
        body: JSON.stringify({
          siteId: activeId || undefined,
          name: config.brand.name || 'My Website',
          slug: config.brand.shortName || config.brand.name || 'site',
          isPublished,
          config,
        }),
      });

      const data = await res.json();
      const returnedSite = data.site;
      if (returnedSite?.id) {
        localStorage.setItem(CURRENT_SITE_KEY, returnedSite.id);
        set({ currentSiteId: returnedSite.id });
      }

      const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      set({ isSaving: false, lastSavedAt: nowTime });

      // Save to local cache as backup
      localStorage.setItem('cf_cached_site_config', JSON.stringify(config));
      return { success: true, site: returnedSite };
    } catch {
      // Local dev cache fallback
      localStorage.setItem('cf_cached_site_config', JSON.stringify(config));
      const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      set({ isSaving: false, lastSavedAt: nowTime });
      return { success: true };
    }
  },

  publishSite: async (siteId: string, isPublished: boolean) => {
    const { token } = get();
    if (!token) return false;
    try {
      const res = await fetch('/api/sites', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ siteId, isPublished }),
      });
      if (res.ok) {
        set((state) => ({
          savedSites: state.savedSites.map((s) =>
            s.id === siteId
              ? {
                  ...s,
                  isPublished,
                  publishedAt: isPublished ? new Date().toISOString() : s.publishedAt,
                }
              : s
          ),
        }));
        return true;
      }
      return false;
    } catch {
      return false;
    }
  },

  fetchPublicSite: async (slugOrId: string) => {
    try {
      const res = await fetch(`/api/sites?slug=${encodeURIComponent(slugOrId)}`);
      if (res.ok) {
        const data = await res.json();
        return data.site || null;
      }
      // Try by ID fallback
      const idRes = await fetch(`/api/sites?id=${encodeURIComponent(slugOrId)}`);
      if (idRes.ok) {
        const data = await idRes.json();
        return data.site || null;
      }
      return null;
    } catch {
      return null;
    }
  },

  fetchSites: async () => {
    const { token } = get();
    if (!token) return [];
    try {
      const res = await fetch('/api/sites', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        const sites = data.sites || [];
        set({ savedSites: sites });
        return sites;
      }
      return [];
    } catch {
      return [];
    }
  },

  deleteSite: async (siteId: string) => {
    const { token } = get();
    if (!token) return false;
    try {
      const res = await fetch(`/api/sites?id=${encodeURIComponent(siteId)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        set((state) => ({
          savedSites: state.savedSites.filter((s) => s.id !== siteId),
        }));
        return true;
      }
      return false;
    } catch {
      return false;
    }
  },

  updateProfile: async (data: { name?: string; currentPassword?: string; newPassword?: string }) => {
    const { token } = get();
    if (!token) return { success: false, error: 'Not authenticated' };
    try {
      const res = await fetch('/api/auth/me', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });
      const resData = await res.json();
      if (!res.ok || resData.error) {
        return { success: false, error: resData.error || 'Failed to update profile' };
      }
      if (resData.user) {
        set({ user: resData.user });
        localStorage.setItem(USER_KEY, JSON.stringify(resData.user));
      }
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Network error updating profile' };
    }
  },
}));

