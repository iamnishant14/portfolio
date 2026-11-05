# Task List: Portfolio UI/UX Revamp & Multi-Theme Prototype

## Phase 1: Prototype & Design Exploration

### Task 1: Design Archetypes & Color Tokens Specification
**Description:** Define the design specifications, color scales (background, surface, borders, typography, accents), and typographic hierarchy for 4 distinct portfolio archetypes (*Observability Control Room*, *Editorial Executive*, *Spatial Glass*, and *Systems Terminal*).

**Acceptance criteria:**
- [x] Contrast ratios meet WCAG AA (≥ 4.5:1 text, ≥ 3:1 interface borders) across light, dark, and colored accent modes.
- [x] Design specification document outlines the layout philosophy, typography pairings, and component treatments for all 4 archetypes.
- [x] Color tokens defined in semantic RGB triplets compatible with Tailwind CSS variables.

**Verification:**
- [x] Tests pass: `npm test`
- [x] Manual check: Review color contrast values against WebAIM contrast checker.

**Dependencies:** None

**Files likely touched:**
- `doc/redesign/theme-archetypes-spec.md`

**Estimated scope:** Small (1 file)

---

### Task 2: Build Interactive Multi-Theme Showcase Prototype
**Description:** Build a self-contained interactive showcase prototype (`doc/redesign/themes-prototype.html`) implementing all 4 design archetypes with real portfolio content (Nishant's experience, Blast Radius, MTTD metrics, technical team lead highlights).

**Acceptance criteria:**
- [x] Prototype displays full portfolio sections (Header, Hero, Metrics, Experience, Projects, Skills, Footer) rendered in high visual fidelity.
- [x] Users can toggle between the 4 archetypes seamlessly to view their visual impact.
- [x] Real resume text and accurate project details are integrated across all views.

**Verification:**
- [x] Manual check: Open `doc/redesign/themes-prototype.html` in browser and confirm all 4 archetypes render correctly without console errors.

**Dependencies:** Task 1

**Files likely touched:**
- `doc/redesign/themes-prototype.html`

**Estimated scope:** Small (1 file)

---

### Task 3: Implement Live Interactive Prototype Controls & Switcher
**Description:** Add live controls to the prototype enabling the user to switch color palettes (Teal Telemetry, Obsidian Stone, Amber Alert, Indigo Modern, Cyber Violet), test light/dark modes, and adjust typography density.

**Acceptance criteria:**
- [x] Live toolbar allows instant switching between color palettes and light/dark modes with zero page reloads.
- [x] Includes interactive components: hover states, metric count-up simulations, expandable project details, and button clicks.
- [x] Provides a one-click "Export / Select Theme" button displaying the active configuration.

**Verification:**
- [x] Manual check: Test theme switches and interactive elements in Google Chrome; confirm smooth transitions.

**Dependencies:** Task 2

**Files likely touched:**
- `doc/redesign/themes-prototype.html`

**Estimated scope:** Small (1 file)

---

## Checkpoint: Design Review & Selection
- [x] Interactive showcase prototype hosted and verified locally in browser at `http://localhost:3002/themes-prototype.html`.
- [x] User interacted with executive archetypes and palettes.
- [x] User selected: **Bento Executive Layout** paired with **Platinum Silver Palette**.
- [x] Finalized theme parameters documented in `doc/redesign/theme-archetypes-spec.md`.

---

## Phase 2: Design Token & Layout Foundation

### Task 4: Integrate Chosen Design Tokens & Tailwind Theme Configuration
**Description:** Update `app/globals.css` and `tailwind.config.ts` with the CSS custom properties, surface tokens, border radiuses, and color variables of the selected theme.

**Acceptance criteria:**
- [x] Root and dark mode CSS variables updated to match the selected archetype.
- [x] Tailwind color and utility classes extended for new surface levels and accents.
- [x] Light mode and dark mode transitions operate cleanly without flashing.

**Verification:**
- [x] Tests pass: `npm test`
- [x] Build succeeds: `npx next build --webpack`
- [x] Manual check: Verify `http://localhost:3002` loads updated tokens without CSS errors.

**Dependencies:** Checkpoint: Design Review & Selection

**Files likely touched:**
- `app/globals.css`
- `tailwind.config.ts`

**Estimated scope:** Small (2 files)

---

### Task 5: Refactor App Shell, Header & Responsive Navigation
**Description:** Redesign the header, navigation bar, backdrop blur treatment, mobile navigation drawer/bar, and theme toggle button according to the chosen archetype.

**Acceptance criteria:**
- [x] Header features sticky glass / border treatment with smooth blur on scroll.
- [x] Active section indicator (pill/underline) glides smoothly between nav links.
- [x] Mobile navigation meets 44px minimum touch target guidelines.

**Verification:**
- [x] Tests pass: `npm test`
- [x] Manual check: Test navigation on desktop and mobile viewport widths (375px, 768px, 1440px).

**Dependencies:** Task 4

**Files likely touched:**
- `app/components/Header.tsx`
- `app/layout.tsx`

**Estimated scope:** Small (2 files)

---

## Checkpoint: Foundation Review
- [x] Global styling and header navigation load seamlessly.
- [x] All existing automated tests pass (`npm test`).
- [x] TypeScript check clean (`npx tsc --noEmit`).

---

## Phase 3: Hero, Metrics & Experience Overhaul

### Task 6: Revamp Hero Section & Visual Telemetry / Visual Accent
**Description:** Redesign the Hero section with modernized typography, headline hierarchy, executive role badge, and updated visual background (canvas network, subtle mesh, or telemetry accents matching the chosen theme).

**Acceptance criteria:**
- [x] Hero headline and summary communicate Technical Team Lead seniority with high visual hierarchy.
- [x] Visual background element aligns with the chosen theme and gracefully degrades when reduced motion or canvas is unavailable.
- [x] Primary actions (Résumé Download, Contact/Email copy) are prominently styled and accessible.

**Verification:**
- [x] Tests pass: `npm test`
- [x] Manual check: Verify hero visual scaling from 375px mobile to 1440px desktop.

**Dependencies:** Task 5

**Files likely touched:**
- `app/components/Hero.tsx`
- `app/components/HeroNetwork.tsx`
- `app/components/NetworkCanvas.tsx`

**Estimated scope:** Medium (3 files)

---

### Task 7: Overhaul Results Ledger & Impact Stat Displays
**Description:** Redesign the Results Ledger / key impact stat displays with elevated instrument cards, counting animations, and clear distributed systems telemetry metrics ($500K savings, 99.99% uptime, 14 engineers, MTTD reduction).

**Acceptance criteria:**
- [x] Stats cards render with refined borders, subtle background glows, and crisp labels.
- [x] Count-up animation triggers smoothly when scrolled into view.
- [x] Numbers and metrics match resume data exactly.

**Verification:**
- [x] Tests pass: `npm test`
- [x] Manual check: Verify stat count-ups trigger reliably on scroll across browsers.

**Dependencies:** Task 6

**Files likely touched:**
- `app/components/ResultsLedger.tsx`
- `app/components/CountUp.tsx`

**Estimated scope:** Small (2 files)

---

### Task 8: Redesign Experience Timeline & Career Progression View
**Description:** Revamp the career experience timeline component, emphasizing Nishant's 8+ year progression from Intern to Software Engineer II, Associate, and Technical Team Lead.

**Acceptance criteria:**
- [x] Timeline presents clear hierarchical milestones with distinct role badges.
- [x] High-impact bullet points and metrics from `NishantResume.pdf` are formatted for optimal scanability.
- [x] Role transition indicators (dots/lines) reflect the chosen design motif.

**Verification:**
- [x] Tests pass: `npm test`
- [x] Manual check: Verify timeline responsiveness and readability on mobile viewports.

**Dependencies:** Task 7

**Files likely touched:**
- `app/components/Experience.tsx`
- `app/components/RoleDots.tsx`

**Estimated scope:** Small (2 files)

---

## Checkpoint: Core Section Verification
- [x] Hero, stats, and experience match the selected design aesthetic.
- [x] No regression in resume content or download functionality.
- [x] Tests pass (`npm test`) and lint passes (`npm run lint`).

---

## Phase 4: Projects, Skills & Command Center

### Task 9: Revamp Project Cards & Architecture Diagrams
**Description:** Redesign the Project cards and interactive architecture diagrams (Blast Radius, AI Desk, Capacity Management Tool, Network Infrastructure Service) with refined card borders, badge treatments, and diagram nodes.

**Acceptance criteria:**
- [x] Project cards feature interactive hover states and clear tech stack tags.
- [x] Architecture diagrams render clean, legible nodes and connectors consistent with the theme.
- [x] Project links and github pointers open reliably with proper security attributes.

**Verification:**
- [x] Tests pass: `npm test`
- [x] Manual check: Inspect diagram layouts across dark and light modes.

**Dependencies:** Task 8

**Files likely touched:**
- `app/components/Projects.tsx`
- `app/components/ProjectCard.tsx`
- `app/components/ProjectDiagram.tsx`

**Estimated scope:** Medium (3 files)

---

### Task 10: Redesign Skills Command Center & Skill Explorer
**Description:** Revamp the Skills matrix and modal/slideout Skill Explorer to provide a sleek, fast way for recruiters and engineers to inspect distributed systems, languages, and AI tooling competencies.

**Acceptance criteria:**
- [x] Category tabs and skill chips render with high polish and contrast.
- [x] Skill Explorer dialog opens smoothly with clean focus management and keyboard traps.
- [x] Quick copy or search tools operate without console warnings.

**Verification:**
- [x] Tests pass: `npm test`
- [x] Manual check: Open Skill Explorer, verify keyboard navigation (Esc to close, Tab navigation).

**Dependencies:** Task 9

**Files likely touched:**
- `app/components/Skills.tsx`
- `app/components/SkillExplorer.tsx`

**Estimated scope:** Small (2 files)

---

### Task 11: Polish Contact, Résumé CTA & Footer Systems
**Description:** Redesign the Contact section, floating Command Palette, Save Résumé CTA button, and system status footer.

**Acceptance criteria:**
- [x] One-click email copy gives clear tactile feedback (toast/badge state).
- [x] Résumé download button directly downloads `Nishant_Sharma_Resume.pdf`.
- [x] Command Palette (`Cmd+K`) reflects the new theme styling and shortcut actions.

**Verification:**
- [x] Tests pass: `npm test`
- [x] Manual check: Trigger `Cmd+K` and test all palette commands.

**Dependencies:** Task 10

**Files likely touched:**
- `app/components/Contact.tsx`
- `app/components/CopyEmail.tsx`
- `app/components/SaveResumeButton.tsx`
- `app/components/CommandPalette.tsx`
- `app/components/Footer.tsx`

**Estimated scope:** Medium (5 files)

---

## Checkpoint: Complete Application Flow
- [x] Full portfolio page renders smoothly from top to bottom.
- [x] All interactive modals (Command Palette, Skill Explorer) function without error.
- [x] Site check script passes (`PW_CHANNEL=chrome npm run check:site`).

---

## Phase 5: Motion, Accessibility & Final Quality Gates

### Task 12: Micro-interactions, Motion Transitions & Keyboard Ergonomics
**Description:** Implement smooth spring transitions, button magnet effects, panel glows, and accessibility controls (including `prefers-reduced-motion` compliance).

**Acceptance criteria:**
- [x] Micro-interactions feel fluid (sub-200ms response time).
- [x] Screen readers and keyboard navigation traverse all interactive elements with visible focus rings.
- [x] Respects `prefers-reduced-motion` by disabling canvas/parallax animations.

**Verification:**
- [x] Tests pass: `npm test`
- [x] Manual check: Enable reduced motion in OS/browser; verify page animations are suppressed cleanly.

**Dependencies:** Task 11

**Files likely touched:**
- `app/components/PanelGlow.tsx`
- `app/components/Reveal.tsx`
- `app/globals.css`

**Estimated scope:** Small (3 files)

---

### Task 13: Site Budget, Accessibility & Static Production Build Verification
**Description:** Validate the complete revamped portfolio against all test suites, linting, TypeScript compiler, Playwright site validation budgets, and static production export.

**Acceptance criteria:**
- [x] `npm test`: 100% tests pass (61/61).
- [x] `npm run lint`: 0 errors, 0 warnings.
- [x] `npx tsc --noEmit`: 0 type errors.
- [x] `PW_CHANNEL=chrome npm run check:site`: All 48/48 page height, contrast, and interactive checks pass.
- [x] `npx next build --webpack`: Static production export succeeds without warnings.

**Verification:**
- [x] `npm test`
- [x] `npm run lint`
- [x] `npx tsc --noEmit`
- [x] `PW_CHANNEL=chrome npm run check:site`
- [x] `npx next build --webpack`

**Dependencies:** Task 12

**Files likely touched:**
- `scripts/check-site.mjs`
- `package.json`

**Estimated scope:** Small (2 files)
