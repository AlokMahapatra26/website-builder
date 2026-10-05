# AI Agent Guidelines & Architecture Map

This file provides critical context, architecture layout, and speed rules for AI assistants working in this repository.
Read this file first before making changes.

---

## ⚡ Speed & Efficiency Rules for AI

1. **Be Fast & Surgical**:
   - Do NOT run multi-step exhaustive greps across the entire project when file paths are already documented below.
   - Edit the exact target files directly using concise replacement chunks.
   - Do NOT launch slow background browser subagents or heavy headless browser tasks unless the user explicitly requests browser verification.

2. **Keep Responses Concise**:
   - State what was changed, which files were touched (with markdown links), and how to verify.

---

## 🏗️ Repository Architecture (Vite + React + TypeScript + Cloudflare)

| File / Folder | Purpose | Key Responsibilities |
|---|---|---|
| [`src/App.tsx`](file:///home/alok/Dev/travel/src/App.tsx) | Studio Shell | 3-Column SaaS Layout (Left Sidebar, Middle Device Canvas, Right Inspector) |
| [`src/store/useBuilderStore.ts`](file:///home/alok/Dev/travel/src/store/useBuilderStore.ts) | State Engine | Zustand reactive state: widget stack, theme, brand, active widget, device mode |
| [`src/types/config.ts`](file:///home/alok/Dev/travel/src/types/config.ts) | Schema & Types | Strict TypeScript interfaces for config, themes, rides, vehicles, slides |
| [`src/components/builder/TopNavbar.tsx`](file:///home/alok/Dev/travel/src/components/builder/TopNavbar.tsx) | Header Bar | Device mode toggles (Phone, Tablet, Desktop), Zoom, Reset, Export HTML, Deploy |
| [`src/components/builder/LeftSidebar.tsx`](file:///home/alok/Dev/travel/src/components/builder/LeftSidebar.tsx) | Builder Controls | Sortable widget stack (`@dnd-kit`), Theme/Brand/Contact property tabs, Clear Canvas |
| [`src/components/builder/ComponentLibraryModal.tsx`](file:///home/alok/Dev/travel/src/components/builder/ComponentLibraryModal.tsx) | Library Modal | Spacious component browser with big search bar, category filters, and rich icons |
| [`src/components/builder/RightInspector.tsx`](file:///home/alok/Dev/travel/src/components/builder/RightInspector.tsx) | Inspector | Contextual property editor for selected widget (Hero, Slider, Booking, etc.) |
| [`src/components/preview/DeviceFrame.tsx`](file:///home/alok/Dev/travel/src/components/preview/DeviceFrame.tsx) | Chassis Mockup | iPhone 16 Pro, iPad tablet, and laptop desktop responsive frames |
| [`src/components/preview/CustomerSite.tsx`](file:///home/alok/Dev/travel/src/components/preview/CustomerSite.tsx) | Live Preview | Instant real-time rendering of all active widgets (0ms latency) |
| [`src/components/widgets/`](file:///home/alok/Dev/travel/src/components/widgets/) | Widget Modules | Individual modular widgets (`HeroHeader`, `TaxiBooking`, `HeroSlider`, etc.) |
| [`functions/api/config.ts`](file:///home/alok/Dev/travel/functions/api/config.ts) | Cloudflare API | Serverless Cloudflare Pages Function for config save/load |
| [`_archive_legacy/`](file:///home/alok/Dev/travel/_archive_legacy/) | Legacy Archive | Safely preserved copies of old vanilla HTML/Node files (do not edit) |

---

## 🚀 Development & Deployment

- **Dev Server**: `npm run dev` (Vite on `http://localhost:5173/`)
- **Build**: `npm run build` (`tsc && vite build`)
- **Cloudflare Deploy**: `npm run deploy` (`wrangler pages deploy dist`)
