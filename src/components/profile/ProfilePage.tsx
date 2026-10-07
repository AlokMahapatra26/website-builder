import React, { useState, useEffect } from 'react';
import { useAuthStore, SavedSiteSummary } from '../../store/useAuthStore';
import { useBuilderStore } from '../../store/useBuilderStore';
import {
  Layers,
  ArrowRight,
  ExternalLink,
  LogOut,
  ArrowLeft,
  Check,
  Copy,
  Trash2,
  Globe,
  Lock,
  User,
} from 'lucide-react';

interface ProfilePageProps {
  onNavigateEditor: () => void;
  onNavigateHome: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  onNavigateEditor,
  onNavigateHome,
}) => {
  const { user, logout, fetchSites, deleteSite, updateProfile, publishSite, setCurrentSiteId } = useAuthStore();
  const { setFullConfig, resetToDefault } = useBuilderStore();

  const [activeTab, setActiveTab] = useState<'sites' | 'settings'>('sites');
  const [sites, setSites] = useState<SavedSiteSummary[]>([]);
  const [isLoadingSites, setIsLoadingSites] = useState(true);
  const [copiedSiteId, setCopiedSiteId] = useState<string | null>(null);

  // Settings form states
  const [name, setName] = useState(user?.name || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateMsg, setUpdateMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    let isMounted = true;
    setIsLoadingSites(true);
    fetchSites().then((data) => {
      if (isMounted) {
        setSites(data);
        setIsLoadingSites(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [fetchSites]);

  useEffect(() => {
    if (user?.name) {
      setName(user.name);
    }
  }, [user]);

  const handleOpenSiteInStudio = (site: SavedSiteSummary) => {
    if (site.config) {
      setFullConfig(site.config);
    }
    setCurrentSiteId(site.id);
    onNavigateEditor();
  };

  const handleCreateNewSite = () => {
    setCurrentSiteId(null);
    resetToDefault();
    onNavigateEditor();
  };

  const handleDeleteSite = async (siteId: string, siteName: string) => {
    if (confirm(`Delete "${siteName}"? This cannot be undone.`)) {
      const ok = await deleteSite(siteId);
      if (ok) {
        setSites((prev) => prev.filter((s) => s.id !== siteId));
      }
    }
  };

  const handleCopyLink = (siteId: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedSiteId(siteId);
    setTimeout(() => setCopiedSiteId(null), 2000);
  };

  const handleTogglePublish = async (siteId: string, currentStatus: boolean) => {
    const nextStatus = !currentStatus;
    const ok = await publishSite(siteId, nextStatus);
    if (ok) {
      setSites((prev) =>
        prev.map((s) => (s.id === siteId ? { ...s, isPublished: nextStatus } : s))
      );
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdateMsg(null);

    if (newPassword && newPassword !== confirmPassword) {
      setUpdateMsg({ type: 'error', text: 'New passwords do not match' });
      return;
    }

    if (newPassword && !currentPassword) {
      setUpdateMsg({ type: 'error', text: 'Current password is required to change password' });
      return;
    }

    setIsUpdating(true);
    const result = await updateProfile({
      name: name.trim() !== user?.name ? name.trim() : undefined,
      currentPassword: currentPassword || undefined,
      newPassword: newPassword || undefined,
    });
    setIsUpdating(false);

    if (result.success) {
      setUpdateMsg({ type: 'success', text: 'Settings saved' });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => setUpdateMsg(null), 3000);
    } else {
      setUpdateMsg({ type: 'error', text: result.error || 'Failed to update' });
    }
  };

  const formatRelativeTime = (isoString?: string) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    const now = new Date();
    const diffSec = Math.floor((now.getTime() - date.getTime()) / 1000);
    if (diffSec < 60) return 'Just now';
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-white text-[#080808] font-sans selection:bg-[#080808] selection:text-white">
      {/* 1. Webflow Top Bar */}
      <header className="border-b border-[#d8d8d8] sticky top-0 bg-white/95 backdrop-blur-xs z-30">
        <div className="max-w-4xl mx-auto px-6 h-13 flex items-center justify-between">
          <div
            onClick={onNavigateEditor}
            className="flex items-center gap-2.5 cursor-pointer group select-none"
          >
            <div className="w-6.5 h-6.5 rounded-[4px] bg-[#080808] flex items-center justify-center text-white">
              <Layers className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-xs font-semibold tracking-tight text-[#080808]">
              Website Builder
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onNavigateEditor}
              className="text-xs font-medium text-[#5a5a5a] hover:text-[#080808] transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3 h-3 text-[#898989]" />
              <span>Studio</span>
            </button>
            <div className="h-3 w-px bg-[#d8d8d8]" />
            <button
              type="button"
              onClick={async () => {
                await logout();
                onNavigateHome();
              }}
              className="p-1 text-[#898989] hover:text-[#080808] transition-colors cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* 2. Main Container */}
      <main className="max-w-4xl mx-auto px-6 py-10">
        {/* User Profile Header */}
        <div className="flex items-center justify-between gap-4 pb-8 border-b border-[#d8d8d8]">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-[4px] bg-[#f5f5f5] border border-[#d8d8d8] text-[#080808] font-medium text-sm flex items-center justify-center shrink-0 select-none">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div>
              <h1 className="text-base font-semibold text-[#080808] tracking-tight leading-tight">
                {user?.name || 'Account'}
              </h1>
              <p className="text-xs text-[#5a5a5a] font-normal mt-0.5">
                {user?.email}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCreateNewSite}
            className="px-3 py-1.5 rounded-[4px] text-xs font-medium bg-[#080808] text-white hover:bg-[#222222] transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer active:scale-98"
          >
            <span>+ New Site</span>
          </button>
        </div>

        {/* 3. Webflow Understated Clean Tabs */}
        <div className="flex items-center gap-6 mt-6 mb-8 text-xs font-medium border-b border-[#d8d8d8]">
          <button
            type="button"
            onClick={() => setActiveTab('sites')}
            className={`pb-3 transition-colors cursor-pointer relative ${
              activeTab === 'sites'
                ? 'text-[#080808] font-semibold'
                : 'text-[#898989] hover:text-[#080808]'
            }`}
          >
            <span>Websites</span>
            {sites.length > 0 && (
              <span className="ml-1.5 text-[11px] font-normal text-[#898989]">
                {sites.length}
              </span>
            )}
            {activeTab === 'sites' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#080808]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className={`pb-3 transition-colors cursor-pointer relative ${
              activeTab === 'settings'
                ? 'text-[#080808] font-semibold'
                : 'text-[#898989] hover:text-[#080808]'
            }`}
          >
            <span>Settings</span>
            {activeTab === 'settings' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#080808]" />
            )}
          </button>
        </div>

        {/* 4. Tab: Websites */}
        {activeTab === 'sites' && (
          <div>
            {isLoadingSites ? (
              <div className="py-20 text-center">
                <div className="w-5 h-5 border-2 border-[#d8d8d8] border-t-[#080808] rounded-full animate-spin mx-auto mb-2.5" />
                <span className="text-xs text-[#898989] font-normal">Loading sites...</span>
              </div>
            ) : sites.length === 0 ? (
              <div className="rounded-[8px] border border-dashed border-[#d8d8d8] py-16 px-6 text-center">
                <Globe className="w-5 h-5 text-[#898989] mx-auto mb-2" />
                <h3 className="text-xs font-medium text-[#080808] mb-1">
                  No websites yet
                </h3>
                <p className="text-xs text-[#5a5a5a] mb-4">
                  Open the studio to design and publish your first site.
                </p>
                <button
                  type="button"
                  onClick={handleCreateNewSite}
                  className="text-xs font-medium text-[#080808] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Launch studio</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {sites.map((site) => {
                  const isPublished = site.isPublished !== false;
                  const siteSlug = (site.slug || site.id)
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, '-')
                    .replace(/(^-|-$)/g, '');
                  const publicUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/site/${siteSlug}`;

                  return (
                    <div
                      key={site.id}
                      className="group bg-white rounded-[8px] border border-[#d8d8d8] hover:border-[#898989] transition-all p-5 flex flex-col justify-between shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
                    >
                      <div>
                        {/* Title & Live Status */}
                        <div className="flex items-start justify-between gap-3 mb-1">
                          <h3 className="text-sm font-semibold text-[#080808] tracking-tight">
                            {site.name}
                          </h3>
                          <div className="flex items-center gap-1.5 shrink-0 mt-0.5">
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                isPublished ? 'bg-[#00d722]' : 'bg-[#ababab]'
                              }`}
                            />
                            <span className="text-[11px] font-medium text-[#5a5a5a]">
                              {isPublished ? 'Live' : 'Draft'}
                            </span>
                          </div>
                        </div>

                        {/* Public Link */}
                        <a
                          href={`/site/${siteSlug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-mono text-[#5a5a5a] hover:text-[#080808] transition-colors"
                        >
                          <span>/site/{siteSlug}</span>
                          <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                        </a>

                        {/* Metadata row */}
                        <div className="flex items-center gap-2 text-[11px] text-[#898989] mt-4 pt-3 border-t border-[#d8d8d8]/60">
                          <span>Updated {formatRelativeTime(site.updatedAt)}</span>
                          {site.config?.activeWidgets && (
                            <>
                              <span>•</span>
                              <span>
                                {site.config.activeWidgets.filter((w: any) => w.enabled).length} sections
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Bottom action controls */}
                      <div className="mt-4 pt-3 border-t border-[#d8d8d8]/60 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => handleOpenSiteInStudio(site)}
                          className="flex-1 py-1.5 px-3 rounded-[4px] text-xs font-medium bg-[#080808] text-white hover:bg-[#222222] transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
                        >
                          <span>Open in Studio</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleCopyLink(site.id, publicUrl)}
                            className="p-1.5 text-[#5a5a5a] hover:text-[#080808] hover:bg-[#f5f5f5] rounded-[4px] border border-[#d8d8d8] transition-colors cursor-pointer"
                            title="Copy link"
                          >
                            {copiedSiteId === site.id ? (
                              <Check className="w-3.5 h-3.5 text-[#00d722]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleTogglePublish(site.id, isPublished)}
                            className="px-2 py-1 text-[11px] font-medium text-[#5a5a5a] hover:text-[#080808] hover:bg-[#f5f5f5] rounded-[4px] border border-[#d8d8d8] transition-colors cursor-pointer"
                            title={isPublished ? 'Unpublish website' : 'Publish website live'}
                          >
                            {isPublished ? 'Unpublish' : 'Publish'}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteSite(site.id, site.name)}
                            className="p-1.5 text-[#898989] hover:text-[#ee1d36] hover:bg-[#fff1f2] rounded-[4px] border border-[#d8d8d8] transition-colors cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* 5. Tab: Settings */}
        {activeTab === 'settings' && (
          <div className="max-w-md">
            {updateMsg && (
              <div
                className={`p-2.5 rounded-[4px] text-xs font-medium mb-5 flex items-center gap-2 ${
                  updateMsg.type === 'success'
                    ? 'bg-[#f0fdf4] text-[#15803d] border border-[#bbf7d0]'
                    : 'bg-[#fff1f2] text-[#be123c] border border-[#fecdd3]'
                }`}
              >
                {updateMsg.type === 'success' ? (
                  <Check className="w-3.5 h-3.5 text-[#15803d] shrink-0" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e11d48] shrink-0" />
                )}
                <span>{updateMsg.text}</span>
              </div>
            )}

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#363636] mb-1">
                  Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-3 py-1.5 text-xs bg-white border border-[#d8d8d8] rounded-[4px] text-[#080808] focus:outline-none focus:border-[#080808] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#363636] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={user?.email || ''}
                  disabled
                  className="w-full px-3 py-1.5 text-xs bg-[#f5f5f5] border border-[#d8d8d8] rounded-[4px] text-[#898989] cursor-not-allowed font-mono"
                />
              </div>

              <div className="pt-4 border-t border-[#d8d8d8]/60">
                <span className="text-xs font-medium text-[#080808] block mb-3">
                  Password
                </span>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] text-[#5a5a5a] mb-1">
                      Current Password
                    </label>
                    <input
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3 py-1.5 text-xs bg-white border border-[#d8d8d8] rounded-[4px] text-[#080808] focus:outline-none focus:border-[#080808] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-[#5a5a5a] mb-1">
                      New Password
                    </label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3 py-1.5 text-xs bg-white border border-[#d8d8d8] rounded-[4px] text-[#080808] focus:outline-none focus:border-[#080808] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-[#5a5a5a] mb-1">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3 py-1.5 text-xs bg-white border border-[#d8d8d8] rounded-[4px] text-[#080808] focus:outline-none focus:border-[#080808] transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="w-full py-2 px-4 rounded-[4px] text-xs font-medium bg-[#080808] text-white hover:bg-[#222222] transition-colors cursor-pointer disabled:opacity-50"
                >
                  {isUpdating ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
};
