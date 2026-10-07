import React, { useState } from 'react';
import { useBuilderStore } from '../../store/useBuilderStore';
import { exportSiteHtml } from '../../lib/htmlExporter';
import {
  X,
  Download,
  Copy,
  Check,
  FileCode,
  FileJson,
  Layers,
  Globe,
  Sparkles,
  ExternalLink,
} from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose }) => {
  const { config } = useBuilderStore();
  const [copied, setCopied] = useState(false);
  const [tab, setTab] = useState<'options' | 'code'>('options');

  if (!isOpen) return null;

  const activeWidgets = config.activeWidgets.filter((w) => w.enabled);
  const htmlContent = exportSiteHtml(config);
  const jsonContent = JSON.stringify(config, null, 2);

  const brandSlug = (config.brand.shortName || config.brand.name || 'portal')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  const handleDownloadHtml = () => {
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${brandSlug || 'site'}-index.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${brandSlug || 'config'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyHtml = async () => {
    try {
      await navigator.clipboard.writeText(htmlContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback
      const ta = document.createElement('textarea');
      ta.value = htmlContent;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const fileSizeKb = Math.round((new Blob([htmlContent]).size / 1024) * 10) / 10;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080808]/45 backdrop-blur-xs select-none">
      <div className="relative w-full max-w-2xl bg-white rounded-[8px] border border-[#d8d8d8] wf-shadow-modal flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-[#d8d8d8] flex items-center justify-between bg-[#fbfbfb]">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold text-[#080808] tracking-tight">Export Website</h2>
              <span className="text-[10px] font-medium uppercase tracking-[0.06em] px-2 py-0.5 rounded-[2px] bg-[#080808] text-white">
                Production Ready
              </span>
            </div>
            <p className="text-xs text-[#5a5a5a] mt-0.5">
              Self-contained website ready to deploy to any web host with 0 dependencies.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-[4px] text-[#898989] hover:text-[#080808] hover:bg-[#f5f5f5] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Live Summary Strip */}
        <div className="px-5 py-2.5 bg-white border-b border-[#d8d8d8] flex items-center justify-between text-xs text-[#5a5a5a]">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-medium text-[#080808]">
              <Layers className="w-3.5 h-3.5 text-[#5a5a5a]" />
              {activeWidgets.length} Active Sections
            </span>
            <span className="flex items-center gap-1.5 font-medium text-[#080808]">
              <span
                className="w-2.5 h-2.5 rounded-[2px] border border-black/20"
                style={{ backgroundColor: config.brand.theme.primary }}
              />
              Theme Accent
            </span>
            <span className="font-mono text-[11px] text-[#898989]">{fileSizeKb} KB</span>
          </div>

          <div className="flex items-center gap-1 bg-[#f5f5f5] p-0.5 rounded-[4px] border border-[#d8d8d8]">
            <button
              onClick={() => setTab('options')}
              className={`px-2.5 py-0.5 rounded-[2px] text-[11px] font-medium transition-colors cursor-pointer ${
                tab === 'options' ? 'bg-[#080808] text-white' : 'text-[#5a5a5a] hover:text-[#080808]'
              }`}
            >
              Export Options
            </button>
            <button
              onClick={() => setTab('code')}
              className={`px-2.5 py-0.5 rounded-[2px] text-[11px] font-medium transition-colors cursor-pointer ${
                tab === 'code' ? 'bg-[#080808] text-white' : 'text-[#5a5a5a] hover:text-[#080808]'
              }`}
            >
              View Code
            </button>
          </div>
        </div>

        {/* Body */}
        {tab === 'options' ? (
          <div className="p-5 space-y-3.5 max-h-[75vh] overflow-y-auto">
            {/* Primary Action: Download HTML */}
            <div className="p-4 rounded-[8px] border border-[#d8d8d8] bg-white hover:border-[#898989] transition-all shadow-2xs flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-[4px] bg-[#080808] flex items-center justify-center text-white shrink-0 mt-0.5">
                  <FileCode className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-[#080808]">Standalone Website (index.html)</h3>
                  <p className="text-xs text-[#5a5a5a] mt-0.5 leading-relaxed">
                    Single-file HTML with all styles, active sections, interactive WhatsApp booking, and responsive layout included. Works anywhere offline or on the web.
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[10px] font-mono text-[#5a5a5a] bg-[#f5f5f5] px-2 py-0.5 rounded-[2px] border border-[#d8d8d8]">
                      {brandSlug || 'site'}-index.html
                    </span>
                    <span className="text-[10px] text-[#00d722] font-medium">Zero build steps required</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDownloadHtml}
                className="px-3.5 py-2 rounded-[4px] text-xs font-medium bg-[#080808] text-white hover:bg-[#202020] transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download HTML</span>
              </button>
            </div>

            {/* Secondary Action: Backup JSON Configuration */}
            <div className="p-4 rounded-[8px] border border-[#d8d8d8] bg-white hover:border-[#898989] transition-all shadow-2xs flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-[4px] bg-[#f5f5f5] flex items-center justify-center text-[#080808] shrink-0 mt-0.5 border border-[#d8d8d8]">
                  <FileJson className="w-4 h-4 text-[#080808]" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-[#080808]">Project Backup (config.json)</h3>
                  <p className="text-xs text-[#5a5a5a] mt-0.5 leading-relaxed">
                    Raw JSON specification of your website colors, widgets, rides, contact numbers, and images. Keep as a backup or for API deployments.
                  </p>
                  <span className="text-[10px] font-mono text-[#5a5a5a] bg-[#f5f5f5] px-2 py-0.5 rounded-[2px] border border-[#d8d8d8] mt-2 inline-block">
                    {brandSlug || 'config'}.json
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDownloadJson}
                className="px-3.5 py-2 rounded-[4px] text-xs font-medium bg-white text-[#080808] border border-[#d8d8d8] hover:bg-[#f5f5f5] transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer shadow-2xs"
              >
                <Download className="w-3.5 h-3.5 text-[#5a5a5a]" />
                <span>Download JSON</span>
              </button>
            </div>

            {/* Quick Hosting Guide */}
            <div className="p-4 rounded-[8px] bg-[#fbfbfb] border border-[#d8d8d8]">
              <div className="flex items-center gap-2 mb-2">
                <Globe className="w-3.5 h-3.5 text-[#080808]" />
                <h4 className="text-xs font-semibold text-[#080808]">Where can you host this file?</h4>
              </div>
              <ul className="text-xs text-[#5a5a5a] space-y-1.5 list-disc list-inside">
                <li>
                  <strong className="text-[#080808] font-medium">Netlify Drop:</strong> Drag and drop your downloaded HTML file onto{' '}
                  <span className="font-mono text-[11px] text-[#080808] bg-white px-1.5 py-0.5 rounded-[2px] border border-[#d8d8d8]">app.netlify.com/drop</span> for an instant live URL with free SSL.
                </li>
                <li>
                  <strong className="text-[#080808] font-medium">GitHub Pages / Cloudflare Pages:</strong> Upload the HTML file to a repo or Cloudflare project for free global CDN hosting.
                </li>
                <li>
                  <strong className="text-[#080808] font-medium">Offline / Local:</strong> You can double click the downloaded HTML file to view or test it in any web browser without internet.
                </li>
              </ul>
            </div>
          </div>
        ) : (
          /* View Code Tab */
          <div className="p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#5a5a5a]">
                Generated Static HTML Preview ({fileSizeKb} KB)
              </span>
              <button
                type="button"
                onClick={handleCopyHtml}
                className="px-3 py-1.5 rounded-[4px] text-xs font-medium bg-[#080808] text-white hover:bg-[#202020] transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#00d722]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied to Clipboard' : 'Copy HTML Code'}</span>
              </button>
            </div>
            <pre className="p-4 bg-[#080808] text-[#f5f5f5] text-xs font-mono rounded-[4px] h-80 overflow-auto border border-[#d8d8d8] select-all">
              {htmlContent}
            </pre>
          </div>
        )}

        {/* Footer */}
        <div className="px-5 py-3 border-t border-[#d8d8d8] flex items-center justify-between bg-[#fbfbfb]">
          <button
            type="button"
            onClick={handleCopyHtml}
            className="text-xs font-medium text-[#5a5a5a] hover:text-[#080808] flex items-center gap-1.5 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#00d722]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'HTML Copied!' : 'Copy Code'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-[4px] text-xs font-medium text-[#363636] border border-[#d8d8d8] bg-white hover:bg-[#f5f5f5] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
