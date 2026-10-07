import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AppConfig } from '../types/config';
import { CustomerSite } from '../components/preview/CustomerSite';
import { getComputedTheme } from './themeUtils';

function escapeHtml(str: string | undefined | null): string {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function exportSiteHtml(config: AppConfig): string {
  const { brand, contact } = config;
  const theme = brand.theme;
  const t = getComputedTheme(theme);

  // 1. Render the EXACT CustomerSite component tree using React!
  // This guarantees 100% pixel-for-pixel fidelity with zero divergence.
  const siteContentHtml = renderToStaticMarkup(
    React.createElement(CustomerSite, { config })
  );

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>${escapeHtml(brand.name || 'Your Company')} | ${escapeHtml(brand.tagline || 'Booking Portal')}</title>
  <meta name="description" content="${escapeHtml(brand.tagline || 'Book verified taxis and tours instantly.')}">
  <meta name="theme-color" content="${t.primary}">

  <!-- Fonts & CDN Tailwind -->
  <!-- Google Fonts: Curated Typography -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&family=Inconsolata:wght@400;500;600&family=Inter:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&family=Outfit:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Poppins:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=Syne:wght@500;600;700;800&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>

  <style>
    :root {
      --primary: ${t.primary};
      --primary-hover: ${t.primaryHover};
      --primary-contrast: ${t.primaryContrast};
      --bg: ${t.background};
      --card-bg: ${t.cardBg};
      --text: ${t.text};
      --muted: ${t.muted};
      --border: ${t.border};
      --card-radius: ${t.cardRadius};
      --button-radius: ${t.buttonRadius};
    }
    body {
      font-family: ${t.fontFamily || "'Plus Jakarta Sans', sans-serif"};
      background-color: ${t.isDark ? '#0b0f17' : '#f1f5f9'};
      color: ${t.text};
      margin: 0;
      padding: 0;
      -webkit-font-smoothing: antialiased;
    }
    input, select, button {
      font-family: inherit;
    }
    /* Hide scrollbars */
    ::-webkit-scrollbar {
      display: none;
    }
    * {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  </style>
</head>
<body class="min-h-screen flex justify-center selection:bg-amber-400 selection:text-black">
  <!-- Centered Chassis Wrapper - Matches Device Frame on Desktop, Full Screen on Mobile -->
  <main class="w-full max-w-[420px] min-h-screen sm:min-h-[auto] sm:my-8 sm:rounded-[32px] sm:border sm:shadow-[0_20px_50px_rgba(0,0,0,0.12)] flex flex-col relative transition-colors overflow-hidden"
    style="background-color: ${t.background}; border-color: ${t.border}; color: ${t.text};">
    ${siteContentHtml}
  </main>

  <!-- Interactive JavaScript Engine for WhatsApp submissions & slider -->
  <script>
    var whatsappNumber = "${escapeHtml(contact.whatsappPhone)}";

    // 1. Mobile Navbar Toggle
    document.addEventListener('click', function(e) {
      var navBtn = e.target.closest('button[aria-label="Open menu"], button[aria-label="Close menu"], button[aria-label="Toggle menu"]');
      if (navBtn) {
        var nav = navBtn.closest('nav');
        if (nav) {
          var drawer = nav.querySelector('div.space-y-3, div[class*="backdrop-blur-md px-4"]');
          if (drawer) {
            drawer.style.display = drawer.style.display === 'none' ? 'block' : 'none';
          }
        }
      }
    });

    // 2. Taxi Booking Form Interactivity
    var selectedRideLabel = "${escapeHtml(config.rides?.[0]?.label || 'Local')}";
    var selectedPkgLabel = "";
    var selectedVehicleName = "${escapeHtml(config.vehicles?.[0]?.name || 'Standard')}";

    // Trip type tabs
    document.addEventListener('click', function(e) {
      var tabBtn = e.target.closest('.grid button');
      if (tabBtn && tabBtn.textContent) {
        var parentGrid = tabBtn.parentElement;
        if (parentGrid && parentGrid.children.length === 3) {
          var isRideTab = Array.from(parentGrid.children).some(function(c) {
            return c.textContent.trim() === "Local" || c.textContent.trim() === "Outstation" || c.textContent.trim() === "Airport";
          });
          if (isRideTab) {
            selectedRideLabel = tabBtn.textContent.trim();
            Array.from(parentGrid.children).forEach(function(btn) {
              btn.style.backgroundColor = 'transparent';
              btn.style.color = '${t.muted}';
              btn.style.boxShadow = 'none';
            });
            tabBtn.style.backgroundColor = '${t.primary}';
            tabBtn.style.color = '${t.primaryContrast}';
            tabBtn.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
          }
        }
      }

      // Fleet vehicle cards
      var vehCard = e.target.closest('div.border.cursor-pointer');
      if (vehCard) {
        var titleEl = vehCard.querySelector('span.font-bold');
        if (titleEl) {
          selectedVehicleName = titleEl.textContent.trim();
          var cardGrid = vehCard.parentElement;
          if (cardGrid) {
            Array.from(cardGrid.children).forEach(function(card) {
              card.style.backgroundColor = '${t.isDark ? 'rgba(255,255,255,0.02)' : '#ffffff'}';
              card.style.borderColor = '${t.border}';
              card.style.boxShadow = 'none';
            });
            vehCard.style.backgroundColor = '${t.isDark ? 'rgba(255,255,255,0.08)' : `${t.primary}0d`}';
            vehCard.style.borderColor = '${t.primary}';
            vehCard.style.boxShadow = '0 0 0 1.5px ${t.primary}';
          }
        }
      }

      // Tour package cards
      var pkgBtn = e.target.closest('button.p-2.border.text-left');
      if (pkgBtn) {
        var pkgTitle = pkgBtn.querySelector('span.font-bold');
        if (pkgTitle) {
          var pkgInput = document.querySelector('input[placeholder*="destination"], input[placeholder*="Destination"]');
          if (pkgInput) pkgInput.value = pkgTitle.textContent.trim();
          var pGrid = pkgBtn.parentElement;
          if (pGrid) {
            Array.from(pGrid.children).forEach(function(b) {
              b.style.backgroundColor = '${t.isDark ? 'rgba(255,255,255,0.02)' : '#ffffff'}';
              b.style.borderColor = '${t.border}';
              b.style.boxShadow = 'none';
            });
            pkgBtn.style.backgroundColor = '${t.isDark ? 'rgba(255,255,255,0.08)' : `${t.primary}0d`}';
            pkgBtn.style.borderColor = '${t.primary}';
            pkgBtn.style.boxShadow = '0 0 0 1.5px ${t.primary}';
          }
        }
      }
    });

    // Forms submission handling
    document.addEventListener('submit', function(e) {
      e.preventDefault();
      var form = e.target;
      var inputs = form.querySelectorAll('input');
      var formText = form.innerText || '';

      if (formText.indexOf('Custom Tour') !== -1 || formText.indexOf('Plan My Custom Tour') !== -1) {
        // Tour enquiry
        var destInput = form.querySelector('input[type="text"]:not([placeholder*="Date"])');
        var guestsInput = form.querySelector('input[type="number"]');
        var dateInput = form.querySelector('input[placeholder*="Date"]');

        var dest = destInput ? destInput.value.trim() : 'Holiday Tour';
        var guests = guestsInput ? guestsInput.value : '2';
        var date = dateInput ? dateInput.value.trim() : '';

        var lines = [
          "🌴 *Holiday Tour Package Enquiry*",
          "*Destination / Package:* " + dest,
          "*Passengers:* " + guests + " Person(s)",
          date ? "*Preferred Date:* " + date : ""
        ].filter(Boolean);

        var msg = encodeURIComponent(lines.join("\\n"));
        window.open("https://wa.me/" + whatsappNumber + "?text=" + msg, "_blank");
      } else {
        // Taxi booking
        var textInputs = form.querySelectorAll('input[type="text"]');
        var pickup = textInputs[0] ? textInputs[0].value.trim() : '';
        var drop = textInputs[1] ? textInputs[1].value.trim() : '';
        var date = textInputs[2] ? textInputs[2].value.trim() : '';

        var lines = [
          "🚖 *New Ride Booking Request*",
          "*Trip Type:* " + selectedRideLabel + (selectedPkgLabel ? " (" + selectedPkgLabel + ")" : ""),
          "*Vehicle:* " + selectedVehicleName,
          pickup ? "*Pickup:* " + pickup : "",
          drop ? "*Drop:* " + drop : "",
          date ? "*Date & Time:* " + date : ""
        ].filter(Boolean);

        var msg = encodeURIComponent(lines.join("\\n"));
        window.open("https://wa.me/" + whatsappNumber + "?text=" + msg, "_blank");
      }
    });
  </script>
</body>
</html>`;
}
