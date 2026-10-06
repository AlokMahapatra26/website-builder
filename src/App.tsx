import React from 'react';
import { useBuilderStore } from './store/useBuilderStore';
import { TopNavbar } from './components/builder/TopNavbar';
import { LeftSidebar } from './components/builder/LeftSidebar';
import { RightInspector } from './components/builder/RightInspector';
import { DeviceFrame } from './components/preview/DeviceFrame';
import { CustomerSite } from './components/preview/CustomerSite';

export const App: React.FC = () => {
  const { config, deviceMode, zoom } = useBuilderStore();

  const handleExportHtml = () => {
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${config.brand.name} | ${config.brand.shortName}</title>
  <meta name="description" content="${config.brand.tagline}">
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root {
      --theme-primary: ${config.brand.theme.primary};
      --theme-bg: ${config.brand.theme.background};
      --theme-text: ${config.brand.theme.text};
      --theme-card-radius: ${config.brand.theme.cardRadius};
      --theme-btn-radius: ${config.brand.theme.buttonRadius};
    }
      body {
        font-family: 'Plus Jakarta Sans', sans-serif;
        background-color: var(--theme-bg);
        color: var(--theme-text);
        margin: 0;
        padding: 0;
      }
      button, [role="button"], a, select, input[type="submit"], input[type="checkbox"], input[type="radio"] {
        cursor: pointer;
      }
    </style>
</head>
<body class="min-h-screen flex justify-center bg-slate-50">
  <div class="w-full max-w-lg min-h-screen bg-[${config.brand.theme.background}] text-[${config.brand.theme.text}] shadow-2xl relative">
    <div id="root">
      <div class="p-6 text-center">
        <h1 class="text-2xl font-black text-slate-900">${config.brand.name}</h1>
        <p class="text-sm text-slate-600 mt-2">${config.brand.tagline}</p>
        <div class="mt-6 flex justify-center gap-3">
          <a href="tel:${config.contact.primaryPhone}" class="px-5 py-2.5 rounded-full font-bold bg-slate-900 text-white shadow-md">Call Now</a>
          <a href="https://wa.me/${config.contact.whatsappPhone}" class="px-5 py-2.5 rounded-full font-bold bg-emerald-600 text-white shadow-md">WhatsApp</a>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${config.brand.shortName.toLowerCase().replace(/\s+/g, '-')}-site.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-[#f8fafc] text-slate-900 overflow-hidden font-sans">
      {/* Top Studio Navbar */}
      <TopNavbar onExport={handleExportHtml} />

      {/* Main 3-Column Studio Workspace */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Column: Stack & Controls */}
        <LeftSidebar />

        {/* Center Column: Live Device Viewport Canvas */}
        <main className="flex-1 overflow-auto bg-[#f1f5f9] flex items-center justify-center p-4 sm:p-8 relative">
          {/* Subtle micro-dot grid pattern */}
          <div
            className="absolute inset-0 opacity-40 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(100, 116, 139, 0.2) 1px, transparent 0)',
              backgroundSize: '20px 20px',
            }}
          />

          <DeviceFrame mode={deviceMode} zoom={zoom}>
            <CustomerSite config={config} />
          </DeviceFrame>
        </main>

        {/* Right Column: Contextual Property Inspector */}
        <RightInspector />
      </div>
    </div>
  );
};

export default App;
