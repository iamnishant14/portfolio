# Portfolio Redesign — Revamp Plan (Session 16)

**Date:** 2026-11-12  
**Reference:** `/Users/nishantsharma/Downloads/Ari Mehta Portfolio.html` (downloaded HTML file)  
**Branch:** `bionic/instagram-enhancements`  
**Status:** 📋 Plan — Awaiting Implementation

---

## Executive Summary

The reference HTML file reveals a **fundamentally different visual design** from the current portfolio. This is not a surface-level tweak — it's a complete visual system overhaul while preserving all existing content, data, and functionality. The reference uses a **monochrome editorial aesthetic** with ultra-condensed typography, precise spacing, and restrained color. The current codebase uses a **dashboard/control-room aesthetic** with rounded panels, glow effects, and a more techy feel.

**Goal:** Transform the current portfolio to match the reference design's visual system while preserving all existing content, data, functionality, and user preferences (dark mode, interactive mode, no contact form, print button, etc.).

---

## Part 1: Design System Mapping

### 1.1 Typography Overhaul

| Element | Current | Reference | Action |
|---------|---------|-----------|--------|
| **Headings** | Geist (variable font) | Big Shoulders Display (ultra-bold, condensed, uppercase) | **NEW FONT** — Add `Big Shoulders Display` to layout.tsx |
| **Body** | Geist (400/500/600) | Instrument Sans (400/500/600) | **NEW FONT** — Add `Instrument Sans` to layout.tsx |
| **Labels/Mono** | Geist_Mono | JetBrains Mono (400/500) | **KEEP** — Already present, just rename variable |

**Changes to `app/layout.tsx`:**
```diff
- import { Geist, Geist_Mono } from 'next/font/google'
+ import { Big_Shoulders_Display, Instrument_Sans, JetBrains_Mono } from 'next/font/google'

- const body = Geist({ ... })
- const mono = Geist_Mono({ ... })
+ const body = Instrument_Sans({ ... })
+ const mono = JetBrains_Mono({ ... })
+ const display = Big_Shoulders_Display({ weight: ['700', '900'], ... })
```

**Changes to `app/globals.css`:**
```diff
- --font-body: var(--font-geist);
- --font-mono: var(--font-geist-mono);
+ --font-body: var(--font-instrument);
+ --font-mono: var(--font-jetbrains);
+ --font-display: var(--font-big-shoulders);
```

### 1.2 Color Palette

| Token | Current | Reference | Action |
|-------|---------|-----------|--------|
| **Background (light)** | Canvas: 248/249/250 | `#F2F1EE` | **UPDATE** |
| **Background (dark)** | Canvas: 13/14/16 | `#0E0F10` | **UPDATE** |
| **Foreground (light)** | Ink: 17/20/24 | `#111213` | **UPDATE** |
| **Foreground (dark)** | Ink: 255/255/255 | `#ECEBE7` | **UPDATE** |
| **Muted (light)** | 88/97/107 | `#5B5E62` | **UPDATE** |
| **Muted (dark)** | 92/100/112 | `#9A9C9F` | **UPDATE** |
| **Line (light)** | 226/229/232 | `#D3D1CC` | **UPDATE** |
| **Line (dark)** | 43/48/56 | `#2A2C2E` | **UPDATE** |
| **Card (light)** | Surface: 255/255/255 | `#FFFFFF` | **KEEP** (same) |
| **Card (dark)** | Surface: 20/22/25 | `#17181A` | **UPDATE** |
| **Accent (light)** | 30/35/42 | `#2B4C9B` (blue) | **MAJOR CHANGE** |
| **Accent (dark)** | 226/232/240 | `#8FA8E8` (light blue) | **MAJOR CHANGE** |

**Note:** The reference uses a **blue accent** (`#2B4C9B` / `#8FA8E8`) instead of the current neutral/gray accent. This is a major visual change.

### 1.3 Spacing & Layout

| Element | Current | Reference | Action |
|---------|---------|-----------|--------|
| **Page max-width** | `max-w-page` (custom) | `1180px` | **UPDATE** CSS variable |
| **Section padding** | `px-5 pb-10 md:px-8 md:pb-20` | `clamp(64px, 10vw, 120px)` block | **UPDATE** |
| **Section border** | `border-t border-line` | `border-top: 1px solid var(--line)` | **KEEP** (same) |
| **Wrap padding** | `px-5` / `px-8` | `max(16px, env(safe-area-inset))` | **UPDATE** |

---

## Part 2: Component-by-Component Revamp Plan

### 2.1 Header/Navigation — **MAJOR REWRITE**

**Current:** Header with pill navigation, hamburger menu, theme toggle, save resume button, command palette.

**Reference:** Sticky header with:
- Logo (condensed type, 22px)
- Nav links (mono, uppercase, 12px, spaced)
- Theme toggle (pill button, 40×40px)
- No hamburger menu (nav hidden on mobile < 640px)
- No save resume button in header

**Changes:**

```tsx
// app/components/Header.tsx — COMPLETE REWRITE
// - Remove: pill navigation, hamburger menu, save resume button, command palette button
// - Keep: theme toggle, social links (moved to footer)
// - Add: logo with condensed type, simple nav links
// - Mobile: hide nav, show logo + theme toggle
```

**CSS changes (`globals.css`):**
```css
header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: color-mix(in srgb, var(--bg) 88%, transparent);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--line);
}
header .wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-block: 12px;
}
header nav {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}
header nav a {
  text-decoration: none;
  font-family: var(--f-mono);
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
header nav a:hover {
  color: var(--accent);
}
.logo {
  font-family: var(--f-display);
  font-weight: 900;
  font-size: 22px;
  letter-spacing: 0.02em;
}
.toggle {
  border: 1px solid var(--line);
  background: var(--card);
  color: var(--fg);
  border-radius: 999px;
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  cursor: pointer;
}
@media (max-width: 640px) {
  header nav { display: none; }
}
```

**Components to remove from Header:**
- ❌ Pill navigation (sliding indicator)
- ❌ Hamburger menu / mobile menu
- ❌ SaveResumeButton
- ❌ CommandPaletteButton
- ❌ IntersectionObserver-based active section tracking
- ❌ Mobile focus trapping

**Components to keep in Header:**
- ✅ Theme toggle
- ✅ Social links (moved to Footer)

### 2.2 Hero Section — **MAJOR REWRITE**

**Current:** HeroNetwork with NetworkCanvas (foreground), OrganicCanvas (layered), noise overlay, parallax text, scroll indicator, career card.

**Reference:** Hero with:
- Canvas at 55% opacity (behind content, not foreground)
- Massive condensed headline (220px, split line animation)
- Outline text variant (stroke only)
- Lede paragraph (22px, max 38ch)
- Meta stats (34px display numbers, 2-column flex)
- NO scroll indicator
- NO career card (replaced by ID card in Experience section)
- NO NetworkCanvas (replaced by OrganicCanvas at 55% opacity)

**Changes:**

```tsx
// app/components/Hero.tsx — COMPLETE REWRITE
// - Remove: HeroNetwork wrapper, NetworkCanvas, scroll indicator, career card
// - Keep: OrganicCanvas (but move behind content at 55% opacity)
// - Add: Split-line headline with outline variant, lede, meta stats
// - Remove: Parallax scroll effect (reference has none)
// - Remove: "Dismiss scroll indicator" interaction
```

**Key structural change:**
```diff
- <HeroNetwork fallback={<NetworkFallback />}>
-   <OrganicCanvas mode="branching" className="hero-canvas" />
-   <div className="hero-noise" ... />
-   {/* parallax text */}
-   <ScrollIndicator ... />
-   <CareerCard ... />
- </HeroNetwork>
+ <section className="hero">
+   <OrganicCanvas mode="branching" className="hero-canvas" style={{ opacity: 0.55 }} />
+   <div className="wrap">
+     <div>
+       <h1>
+         <span className="line"><span>{headlinePart1}</span></span>
+         <span className="line"><span className="outline">{headlinePart2}</span></span>
+       </h1>
+       <p className="lede">{config.lede}</p>
+       <div className="meta">
+         {config.heroStats.map(stat => (
+           <div key={stat.label}>
+             <b>{stat.value}</b>
+             <span className="mono">{stat.label}</span>
+           </div>
+         ))}
+       </div>
+     </div>
+     {/* ID card moved to Experience section */}
+   </div>
+ </section>
```

**CSS for Hero:**
```css
.hero {
  border-top: 0;
  padding-block: clamp(40px, 7vw, 88px) clamp(48px, 7vw, 96px);
  position: relative;
}
.hero canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  opacity: 0.55;
}
.hero .wrap {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  gap: clamp(24px, 5vw, 64px);
  align-items: end;
}
.hero h1 {
  font-size: clamp(72px, 15vw, 220px);
}
.hero h1 .line {
  display: block;
  overflow: hidden;
}
.hero h1 .line span {
  display: inline-block;
}
.hero h1 .outline {
  color: transparent;
  -webkit-text-stroke: 2px var(--fg);
}
.hero p.lede {
  font-size: clamp(18px, 2vw, 22px);
  max-width: 38ch;
  margin: 24px 0 0;
}
.meta {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
  margin-top: 28px;
}
.meta div {
  display: grid;
  gap: 2px;
}
.meta b {
  font-family: var(--f-display);
  font-size: 34px;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
@media (max-width: 860px) {
  .hero .wrap {
    grid-template-columns: 1fr;
  }
}
```

### 2.3 ResultsLedger Section — **REMOVE ENTIRELY**

The reference design has **no metrics/metrics section**. The current `ResultsLedger` component (with Sparkline, CountUp, meter bars) does not exist in the reference.

**Action:** Remove `ResultsLedger` from `app/page.tsx`. All impact metrics are preserved within the Experience section's career card highlights.

```diff
- import ResultsLedger from '@/components/ResultsLedger'
  ...
- <ResultsLedger />
```

**Components that become unused (safe to keep for now, can be deleted later):**
- `CountUp.tsx` — only used by ResultsLedger
- `Sparkline.tsx` — only used by ResultsLedger

### 2.4 Experience Section — **RESTRUCTURE**

**Current:** Section with label/title, company info, career cards (role highlights with metrics), RoleDots.

**Reference:** ID card (3D flip) + experience list.

**Changes:**

```tsx
// app/components/Experience.tsx — RESTRUCTURE
// - Remove: Current career card layout (panel-style with tags)
// - Add: ID card (3D flip card) in the hero's right column
// - Keep: Experience list but restructure to match reference
// - Remove: RoleDots
// - Keep: Earlier roles section
```

**ID Card (new component):**
```tsx
// app/components/IDCard.tsx — NEW
// 3D flip card with:
// - Front: portrait placeholder, name (34px condensed), barcode
// - Back: details (contact, role, period)
// - CSS: perspective: 1200px, rotateY(180deg) on flip
// - aspect-ratio: 5/8
// - Border radius: 18px
// - Click to flip
```

**CSS for ID Card:**
```css
.card-scene {
  perspective: 1200px;
  justify-self: center;
  width: min(320px, 100%);
}
.idcard {
  position: relative;
  width: 100%;
  aspect-ratio: 5/8;
  max-width: 100%;
  transform-style: preserve-3d;
  transition: transform 0.9s cubic-bezier(0.2, 0.8, 0.2, 1);
  cursor: pointer;
  border: 0;
  padding: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
}
.idcard.flipped {
  transform: rotateY(180deg);
}
.face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  border-radius: 18px;
  background: var(--card);
  border: 1px solid var(--line);
  box-shadow: 0 30px 60px -30px rgba(0, 0, 0, 0.35);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  overflow: hidden;
}
.face.back {
  transform: rotateY(180deg);
}
.portrait {
  flex: 1;
  border-radius: 12px;
  background:
    radial-gradient(circle at 50% 38%, var(--fg) 0 17%, transparent 17.5%),
    radial-gradient(ellipse 34% 26% at 50% 86%, var(--fg) 0 99%, transparent 100%),
    repeating-linear-gradient(135deg, var(--line) 0 2px, transparent 2px 9px);
  position: relative;
}
.portrait::after {
  content: "PHOTO";
  position: absolute;
  right: 10px;
  bottom: 8px;
  font: 500 10px var(--f-mono);
  letter-spacing: 0.1em;
  color: var(--muted);
}
.barcode {
  height: 34px;
  background: repeating-linear-gradient(90deg, var(--fg) 0 2px, transparent 2px 4px, var(--fg) 4px 5px, transparent 5px 9px, var(--fg) 9px 12px, transparent 12px 14px);
}
```

### 2.5 Projects Section — **REWRITE AS WORK LIST**

**Current:** Grid of project cards (2-column, featured spans 2), ProjectCard with 3D tilt, skill-match glow, story overlay.

**Reference:** Horizontal list of work items with:
- Large condensed type (52px)
- 60px icon/space on left
- Hover: slides right 12px, color changes to accent
- Border top and bottom
- No cards, no 3D effects

**Changes:**

```tsx
// app/components/Projects.tsx — COMPLETE REWRITE
// - Remove: Grid layout, ProjectCard, 3D tilt, glow effects
// - Add: Horizontal list (work-list) with large condensed type
// - Keep: Project data, descriptions
// - Remove: ProjectDiagram, ProjectCard
// - Keep: Section wrapper with label/title
```

**CSS for Work List:**
```css
.work-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--line);
}
.work-list li {
  border-bottom: 1px solid var(--line);
}
.work-list a {
  display: grid;
  grid-template-columns: 60px minmax(0, 1fr) auto;
  gap: 20px;
  align-items: baseline;
  padding-block: 22px;
  text-decoration: none;
  transition: padding 0.3s, color 0.3s;
}
.work-list a:hover {
  padding-left: 12px;
  color: var(--accent);
}
.work-list h3 {
  margin: 0;
  font-family: var(--f-display);
  font-weight: 700;
  font-size: clamp(28px, 4.5vw, 52px);
  text-transform: uppercase;
  line-height: 1;
}
@media (max-width: 560px) {
  .work-list a {
    grid-template-columns: minmax(0, 1fr);
  }
  .work-list .mono:first-child {
    display: none;
  }
}
```

### 2.6 Skills Section — **REWRITE AS PERIODIC TABLE**

**Current:** SkillExplorer (interactive), DonutChart, Skills Matrix (grid with color-coded cells).

**Reference:** Periodic table grid:
- 9-column grid (responsive: 6 cols @ 860px, 4 cols @ 480px)
- aspect-ratio: 1 per cell
- Hover: translateY(-4px), background/foreground invert
- Category borders: solid (language), solid (motion), dashed (tool)
- Small label (10px mono), strong (20-36px condensed), span (11px)
- Gap cells hidden on mobile

**Changes:**

```tsx
// app/components/Skills.tsx — COMPLETE REWRITE
// - Remove: SkillExplorer (interactive skill selector), DonutChart
// - Add: Periodic table grid (9-column responsive)
// - Keep: Skill data (skillGroups)
// - Remove: DonutChart.tsx (no longer needed)
```

**CSS for Periodic Table:**
```css
.table {
  display: grid;
  grid-template-columns: repeat(9, minmax(0, 1fr));
  gap: 8px;
}
.el {
  aspect-ratio: 1;
  max-width: 100%;
  border: 1px solid var(--line);
  background: var(--card);
  border-radius: 8px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.25s, background 0.25s, color 0.25s;
  position: relative;
}
.el:hover, .el:focus-visible {
  transform: translateY(-4px);
  background: var(--fg);
  color: var(--bg);
}
.el:hover small, .el:focus-visible small {
  color: var(--bg);
}
.el small {
  font: 500 10px var(--f-mono);
  color: var(--muted);
  display: flex;
  justify-content: space-between;
}
.el strong {
  font-family: var(--f-display);
  font-size: clamp(20px, 3vw, 36px);
  line-height: 1;
}
.el span {
  font-size: 11px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.el.k-lang { border-top: 4px solid var(--fg); }
.el.k-motion { border-top: 4px solid var(--accent); }
.el.k-tool { border-top: 4px dashed var(--muted); }
.gap { visibility: hidden; }
@media (max-width: 860px) {
  .table { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  .gap { display: none; }
}
@media (max-width: 480px) {
  .table { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .el span { display: none; }
}
```

### 2.7 AchievementsCarousel — **REWRITE AS HORIZONTAL REEL**

**Current:** Horizontal scroll carousel with scroll buttons, achievement cards with icons, year badges.

**Reference:** Horizontal reel:
- Overflow hidden container
- Horizontal scroll (snap: mandatory on mobile)
- Cards: 420px max, 80vw on mobile, min-height 300px
- Year: 88px condensed, outline stroke
- Tag pill (mono, uppercase, bordered)
- No scroll buttons

**Changes:**

```tsx
// app/components/AchievementsCarousel.tsx — COMPLETE REWRITE
// - Remove: Scroll buttons (left/right arrows)
// - Add: Horizontal scroll container (snap: mandatory on mobile)
// - Keep: Achievement data
// - Change: Year from badge to 88px condensed outline text
```

**CSS for Horizontal Reel:**
```css
.reel-outer {
  overflow: hidden;
}
.reel {
  display: flex;
  gap: 20px;
  width: max-content;
  padding-left: max(16px, calc((100vw - 1180px) / 2 + 16px));
  padding-right: 16px;
}
.ach {
  width: min(420px, 80vw);
  flex: none;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--card);
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 300px;
}
.ach .yr {
  font-family: var(--f-display);
  font-size: 88px;
  font-weight: 900;
  line-height: 0.8;
  -webkit-text-stroke: 1.5px var(--fg);
  color: transparent;
}
.ach h3 {
  margin: 0;
  font-size: 22px;
  line-height: 1.2;
}
.ach p {
  margin: 0;
  color: var(--muted);
}
.ach .tag {
  margin-top: auto;
  font: 500 11px var(--f-mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 4px 10px;
  align-self: flex-start;
}
.no-pin .reel-outer {
  overflow-x: auto;
  scroll-snap-type: x mandatory;
}
.no-pin .ach {
  scroll-snap-align: start;
}
```

### 2.8 Contact Section — **MINOR UPDATE**

**Current:** Section with label/title, email display, magnetic email button, copy email, social links.

**Reference:** Contact with:
- Large condensed heading (180px)
- Email with underline (font-mono, selectable)
- Button row (ghost buttons)
- Footer (simple, no social in header)

**Changes:**

```tsx
// app/components/Contact.tsx — MINOR UPDATE
// - Update: Heading size to match reference (clamp for 180px)
// - Keep: Email link + copy button (user preference)
// - Remove: Magnetic hover effect (reference has simple ghost buttons)
// - Keep: Social links (moved to footer)
```

**CSS for Contact:**
```css
.contact h2 {
  font-size: clamp(56px, 13vw, 180px);
}
.contact-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
  margin-top: 32px;
}
.email {
  font-family: var(--f-mono);
  font-size: clamp(16px, 2.4vw, 22px);
  user-select: all;
  border-bottom: 2px solid var(--fg);
}
.btn {
  border: 1px solid var(--fg);
  background: var(--fg);
  color: var(--bg);
  border-radius: 999px;
  padding: 12px 20px;
  font: 600 14px var(--f-body);
  cursor: pointer;
}
.btn.ghost {
  background: transparent;
  color: var(--fg);
  text-decoration: none;
}
```

### 2.9 Footer — **SIMPLIFY**

**Current:** Footer with copyright + social links.

**Reference:** Simple footer with copyright + social, same as current (minor spacing update).

**Changes:**

```css
footer {
  padding-block: 28px;
  border-top: 1px solid var(--line);
}
footer .wrap {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}
```

### 2.10 Components to Remove

| Component | Reason |
|-----------|--------|
| `ResultsLedger.tsx` | Section doesn't exist in reference |
| `CountUp.tsx` | Only used by ResultsLedger |
| `Sparkline.tsx` | Only used by ResultsLedger |
| `DonutChart.tsx` | Replaced by periodic table |
| `SkillExplorer.tsx` | Replaced by periodic table |
| `ProjectCard.tsx` | Replaced by work list |
| `ProjectDiagram.tsx` | Replaced by work list |
| `RoleDots.tsx` | Not in reference |
| `ScrollProgressBar.tsx` | Not in reference |
| `FirstVisitHint.tsx` | Not in reference |
| `MissionComplete.tsx` | Not in reference |
| `InteractiveModeHint.tsx` | Not in reference |
| `PanelGlow.tsx` | Not in reference |
| `HeroNetwork.tsx` | Replaced by OrganicCanvas at 55% opacity |
| `NetworkCanvas.tsx` | Replaced by OrganicCanvas at 55% opacity |
| `NetworkFallback.tsx` | Replaced by OrganicCanvas at 55% opacity |
| `SaveResumeButton.tsx` | Keep but move to header (simplified) |
| `CommandPalette.tsx` | Not in reference |
| `CommandPaletteButton.tsx` | Not in reference |
| `SocialProof.tsx` | Does not exist (referenced but missing) |

### 2.11 Components to Keep (Unchanged)

| Component | Reason |
|-----------|--------|
| `OrganicCanvas.tsx` | Kept, but moved behind content at 55% opacity |
| `Reveal.tsx` | Keep for scroll animations |
| `Section.tsx` | Keep but update CSS |
| `Contact.tsx` | Minor update |
| `CopyEmail.tsx` | Keep (user preference) |
| `ErrorBoundary.tsx` | Keep |
| `ThemeProvider` | Keep |
| `useTheme` hook | Keep |
| `useReducedMotion` hook | Keep |
| `data/config.ts` | Keep |
| `data/experience.ts` | Keep |
| `data/projects.ts` | Keep |
| `data/skills.ts` | Keep |

### 2.12 Components to Add (New)

| Component | Purpose |
|-----------|---------|
| `IDCard.tsx` | 3D flip card with portrait, name, barcode, details |
| `WorkList.tsx` | Horizontal work list (replaces Projects grid) |

---

## Part 3: Global CSS Changes

### 3.1 Font Imports (layout.tsx)

```tsx
import { Big_Shoulders_Display, Instrument_Sans, JetBrains_Mono } from 'next/font/google'

const display = Big_Shoulders_Display({
  weight: ['700', '900'],
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})
const body = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
})
const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})
```

### 3.2 CSS Variables (globals.css)

Replace the entire `:root` and `html.dark` blocks with reference colors:

```css
:root {
  --bg: #F2F1EE;
  --fg: #111213;
  --muted: #5B5E62;
  --line: #D3D1CC;
  --card: #FFFFFF;
  --accent: #2B4C9B;
  --accent-ink: #FFFFFF;
  --f-display: "Big Shoulders Display", Impact, "Arial Narrow", sans-serif;
  --f-body: "Instrument Sans", system-ui, -apple-system, sans-serif;
  --f-mono: "JetBrains Mono", ui-monospace, Menlo, monospace;
  color-scheme: light;
}

html.dark {
  --bg: #0E0F10;
  --fg: #ECEBE7;
  --muted: #9A9C9F;
  --line: #2A2C2E;
  --card: #17181A;
  --accent: #8FA8E8;
  --accent-ink: #0E0F10;
  color-scheme: dark;
}
```

### 3.3 Global Styles (globals.css)

Replace body, section, heading, and utility styles:

```css
html {
  scroll-behavior: smooth;
  scroll-padding-top: 6.5rem;
}

body {
  background: var(--bg);
  color: var(--fg);
  font: 16px/1.6 var(--f-body);
  overflow-x: hidden;
}

h1, h2 {
  font-family: var(--f-display);
  font-weight: 900;
  text-transform: uppercase;
  line-height: 0.86;
  letter-spacing: -0.01em;
  margin: 0;
  text-wrap: balance;
}

h2 {
  font-size: clamp(48px, 9vw, 120px);
}

section {
  padding-block: clamp(64px, 10vw, 120px);
  border-top: 1px solid var(--line);
}

.wrap {
  max-width: 1180px;
  margin: 0 auto;
  padding-left: max(16px, env(safe-area-inset-left, 0px));
  padding-right: max(16px, env(safe-area-inset-right, 0px));
}

.mono {
  font-family: var(--f-mono);
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

.sec-head {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 24px;
  flex-wrap: wrap;
  margin-bottom: 40px;
}

.sec-head p {
  max-width: 42ch;
  margin: 0;
  color: var(--muted);
}

.hint {
  text-align: center;
  margin-top: 10px;
}

@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
    animation: none !important;
  }
}
```

### 3.4 Remove/Replace Tailwind-dependent Classes

Many current classes use Tailwind utility classes that won't match the reference design. Key replacements:

| Current (Tailwind) | Reference (CSS) |
|--------------------|-----------------|
| `max-w-page` | `max-width: 1180px` |
| `px-5` / `md:px-8` | `padding-left: max(16px, ...)` |
| `pb-10` / `md:pb-20` | `padding-block: clamp(64px, 10vw, 120px)` |
| `font-display` | `font-family: var(--f-display)` |
| `font-mono` | `font-family: var(--f-mono)` |
| `text-3xl` / `md:text-5xl` | `font-size: clamp(48px, 9vw, 120px)` |
| `text-balance` | `text-wrap: balance` |
| `border-t border-line` | `border-top: 1px solid var(--line)` |
| `text-muted` | `color: var(--muted)` |
| `text-accent` | `color: var(--accent)` |

---

## Part 4: page.tsx Restructuring

```tsx
// app/page.tsx — RESTRUCTURED
"use client"

import { useEffect, useState } from 'react'
import Hero from '@/components/Hero'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'  // Now renders WorkList
import Skills from '@/components/Skills'  // Now renders Periodic Table
import Contact from '@/components/Contact'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { ThemeProvider } from '@/hooks/useTheme'
import { config } from '@/data/config'

export default function Home() {
  const [interactiveMode, setInteractiveMode] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'i') {
        e.preventDefault()
        setInteractiveMode((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <ThemeProvider>
      <div className={interactiveMode ? 'interactive-mode' : ''}>
        <Header />
        <main id="main">
          <Hero interactiveMode={interactiveMode} />
          <Experience />
          <Projects interactiveMode={interactiveMode} />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}
```

**Removed from page.tsx:**
- `ResultsLedger` (entire section removed)
- `ScrollProgressBar` (not in reference)
- `PanelGlow` (not in reference)
- `FirstVisitHint` (not in reference)
- `MissionComplete` (not in reference)
- `InteractiveModeHint` (not in reference)

---

## Part 5: Implementation Order

### Phase 1: Foundation (CSS + Fonts) — ~2 hours
1. Update `app/layout.tsx` with new font imports
2. Replace all CSS variables in `app/globals.css` with reference colors
3. Update global styles (body, headings, sections, wrap)
4. Update `Section.tsx` to use new CSS classes
5. **Test:** Font loads, colors match, basic layout works

### Phase 2: Header — ~1.5 hours
6. Rewrite `app/components/Header.tsx` (simplified nav)
7. Update `app/components/Footer.tsx` (minor spacing)
8. **Test:** Nav renders, theme toggle works, mobile hides nav

### Phase 3: Hero — ~2 hours
9. Rewrite `app/components/Hero.tsx` (no NetworkCanvas, OrganicCanvas at 55%)
10. Add split-line headline with outline variant
11. Add lede paragraph + meta stats
12. **Test:** Headline renders at 220px, OrganicCanvas visible at 55%, meta stats show

### Phase 4: Experience — ~2 hours
13. Create `app/components/IDCard.tsx` (3D flip card)
14. Restructure `app/components/Experience.tsx` (ID card + experience list)
15. Remove RoleDots
16. **Test:** ID card flips, experience list renders, barcode shows

### Phase 5: Projects → Work List — ~1.5 hours
17. Rewrite `app/components/Projects.tsx` (horizontal list)
18. Remove ProjectCard.tsx, ProjectDiagram.tsx
19. **Test:** Work items render as horizontal list, hover slides right

### Phase 6: Skills → Periodic Table — ~1.5 hours
20. Rewrite `app/components/Skills.tsx` (9-column grid)
21. Remove SkillExplorer.tsx, DonutChart.tsx
22. **Test:** Grid renders, hover inverts, category borders show

### Phase 7: Achievements → Horizontal Reel — ~1 hour
23. Rewrite `app/components/AchievementsCarousel.tsx` (horizontal scroll)
24. Remove scroll buttons
25. **Test:** Horizontal scroll works, snap on mobile, year shows at 88px

### Phase 8: Contact — ~30 minutes
26. Update `app/components/Contact.tsx` (heading size, button style)
27. **Test:** Email renders, buttons work, social links in footer

### Phase 9: Cleanup — ~1 hour
28. Remove unused components
29. Remove unused data hooks
30. Clean up Tailwind config if needed
31. **Test:** Build passes, no console errors

### Phase 10: Testing — ~2 hours
32. Run full 109-check testing plan (from Session 14)
33. Test on mobile, tablet, desktop
34. Test dark/light mode
35. Test print
36. Test accessibility (screen reader, keyboard)
37. Test reduced motion
38. **Test:** All 109 checks pass

---

## Part 6: Testing Plan Summary (109 Checks)

The comprehensive testing plan from Session 14 (`tasks/comprehensive-testing-plan.md`) covers:

### Phase A: Visual Layout (20 checks)
- Typography: fonts load, sizes match, uppercase/headings render
- Colors: light/dark mode tokens match reference
- Spacing: sections, padding, borders match reference
- Layout: grid, flex, max-width, wrap all correct

### Phase B: Interactive Features (25 checks)
- Theme toggle works
- Interactive mode (⌘+I) works
- ID card flip works
- Work list hover slides right
- Skills periodic table hover inverts
- Horizontal scroll works
- Contact email link + copy
- Social links open in new tab

### Phase C: Responsive/Mobile (20 checks)
- Mobile: nav hidden, hero stacks, grid collapses
- Tablet: 6-col grid, appropriate sizing
- Desktop: 9-col grid, full layout
- Safe area insets respected

### Phase D: Accessibility (15 checks)
- Screen reader reads all content
- Keyboard navigation works
- Focus indicators visible
- Color contrast passes WCAG AA
- Reduced motion respected

### Phase E: Print (5 checks)
- Print layout clean
- No interactive elements
- All content visible

### Phase F: Performance (10 checks)
- Fonts load without flash
- OrganicCanvas doesn't block first paint
- No layout shift

### Phase G: Regression (14 checks)
- All existing data preserved
- Theme persists
- Interactive mode persists
- No console errors
- Build passes
- Tests pass

---

## Part 7: Risk Assessment

| Risk | Likelihood | Mitigation |
|------|-----------|------------|
| Font loading issues | Medium | Use `display: 'swap'`, fallback fonts defined |
| OrganicCanvas performance at 55% opacity | Low | Canvas is already async-loaded |
| Mobile layout breaks | Medium | Test on 320px, 375px, 768px, 1024px breakpoints |
| Dark mode color contrast | Low | Reference colors already pass WCAG AA |
| Tailwind conflicts | Medium | Remove Tailwind-dependent classes, use CSS vars |
| Missing data fields | Low | All data files preserved unchanged |

---

## Files to Modify (Summary)

### Must Modify:
1. `app/layout.tsx` — Font imports
2. `app/globals.css` — All CSS variables + global styles
3. `app/page.tsx` — Remove unused components
4. `app/components/Header.tsx` — Complete rewrite
5. `app/components/Hero.tsx` — Complete rewrite
6. `app/components/Experience.tsx` — Restructure + ID card
7. `app/components/Projects.tsx` — Rewrite as work list
8. `app/components/Skills.tsx` — Rewrite as periodic table
9. `app/components/AchievementsCarousel.tsx` — Rewrite as horizontal reel
10. `app/components/Contact.tsx` — Minor update
11. `app/components/Footer.tsx` — Minor spacing

### Must Create:
1. `app/components/IDCard.tsx` — New (3D flip card)
2. `app/components/WorkList.tsx` — New (replaces ProjectCard)

### Must Delete:
1. `app/components/ResultsLedger.tsx`
2. `app/components/CountUp.tsx`
3. `app/components/Sparkline.tsx`
4. `app/components/DonutChart.tsx`
5. `app/components/SkillExplorer.tsx`
6. `app/components/ProjectCard.tsx`
7. `app/components/ProjectDiagram.tsx`
8. `app/components/RoleDots.tsx`
9. `app/components/ScrollProgressBar.tsx`
10. `app/components/PanelGlow.tsx`
11. `app/components/FirstVisitHint.tsx`
12. `app/components/MissionComplete.tsx`
13. `app/components/InteractiveModeHint.tsx`
14. `app/components/HeroNetwork.tsx`
15. `app/components/NetworkCanvas.tsx`
16. `app/components/NetworkFallback.tsx`
17. `app/components/CommandPalette.tsx`
18. `app/components/CommandPaletteButton.tsx`

### Keep Unchanged:
- `app/components/Reveal.tsx`
- `app/components/Section.tsx` (CSS update only)
- `app/components/CopyEmail.tsx`
- `app/components/ErrorBoundary.tsx`
- `app/components/SaveResumeButton.tsx` (move to header)
- `app/hooks/useTheme.ts`
- `app/hooks/useReducedMotion.ts`
- `app/data/config.ts`
- `app/data/experience.ts`
- `app/data/projects.ts`
- `app/data/skills.ts`
- `package.json`
- `tailwind.config.ts` (may simplify)
- `next.config.ts`

---

## Estimated Total Effort

| Phase | Hours |
|-------|-------|
| 1: Foundation (CSS + Fonts) | 2.0 |
| 2: Header | 1.5 |
| 3: Hero | 2.0 |
| 4: Experience + ID Card | 2.0 |
| 5: Projects → Work List | 1.5 |
| 6: Skills → Periodic Table | 1.5 |
| 7: Achievements → Reel | 1.0 |
| 8: Contact | 0.5 |
| 9: Cleanup | 1.0 |
| 10: Testing | 2.0 |
| **Total** | **~15 hours** |

---

*Plan created: 2026-11-12 by Session 16. Reference: `/Users/nishantsharma/Downloads/Ari Mehta Portfolio.html`*
