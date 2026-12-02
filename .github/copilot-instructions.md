# Project Architecture & Design System — LinkPoint Systems

## 1. Tech Stack & Libraries
- **Framework:** React 18+ with TypeScript and Vite (or Next.js App Router, configured for clean static/Netlify deployment).
- **Styling:** Tailwind CSS v3/v4 with custom utility classes for glassmorphism, radial grids, and subtle glow borders.
- **Animations:** `framer-motion` for scroll-triggered reveals, layout transitions (`layoutId`), staggered grids, and micro-interactions.
- **Icons:** `lucide-react` (strictly crisp 1.5px–2px stroke technical icons).
- **Charts/Data Viz:** Pure SVG animated schematics or `recharts` for software dashboard mockups.

## 2. Visual Aesthetic ("Enterprise Precision & Hardware Engineering")
- **Color Palette:**
  - Background Primary: `#060913` (Deep Obsidian Slate)
  - Background Surface / Cards: `#0D1322` with `backdrop-blur-md` and `1px solid rgba(255, 255, 255, 0.08)` borders.
  - Primary Accent: `#06B6D4` (Electric Cyan — represents connectivity, networking, and modern software).
  - Secondary Accent: `#3B82F6` (Enterprise Cobalt Blue — represents institutional trust and hardware reliability).
  - Status/Telemetry Accent: `#10B981` (Emerald Green — for live system uptime, active nodes, and operational metrics).
  - Text Primary: `#F8FAFC` | Text Muted: `#94A3B8`.
- **Graphical UI Standards:**
  - NEVER use generic stock photos of people shaking hands or smiling at laptops.
  - Build **code-driven graphical UI components**: isometric/layered hardware stack cards, animated SVG network topology lines, interactive software dashboard mockups, and mouse-tracking radial spotlight borders on cards.
  - Maintain generous whitespace, sharp `rounded-xl` or `rounded-2xl` geometry, and monospace font (`JetBrains Mono` or `Fira Code`) for hardware specs, port numbers, and system telemetry badges.

## 3. Centralized Brand Config
- Store all brand metadata in `src/config/siteConfig.ts` with `brandName: "LinkPoint Systems"` (and an easy toggle/subtitle for `"DeskSide IT"`), contact details, and service categories so copy can be updated from one place.