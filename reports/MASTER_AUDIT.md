# Portfolio Repository - Master Audit Report

**Date:** 2026-11-17  
**Branch:** `portfolio-complete-audit`  
**Base Commit:** `20b2489` (Integrate ScrollStack sticky animation + Lenis smooth scroll)  
**Repository:** https://github.com/Manchester811/portfolio  
**Live Site:** https://portfolio-jd2s.vercel.app  

---

## 1. Current Architecture

### 1.1 Tech Stack (Verified)

| Category | Dependencies | Version | Notes |
|----------|--------------|---------|-------|
| Framework | Next.js | 16.3.7 | App Router, Turbopack |
| Runtime | React | 19.2.8 | React 19 with Server Components |
| Language | TypeScript | 5.x | Strict mode enabled |
| Styling | Tailwind CSS | 4.x | CSS-first config via `@tailwindcss/postcss` |
| Animation | Framer Motion | 13.5.1 | Primary animation library |
| Animation | Motion | 14.6.0 | New `motion.dev` library (dual install) |
| Animation | GSAP | 3.15.0 | ScrollTrigger, used in FadeContent |
| Animation | Lenis | 1.3.26 | Smooth scroll |
| 3D | Three.js | 0.186.1 | Installed but not actively used |
| 3D | React Three Fiber | 9.8.1 | Installed but not actively used |
| 3D | React Three Drei | 10.7.9 | Installed but not actively used |
| Icons | Lucide React | 1.49.0 | Primary icon set |
| Forms | EmailJS Browser | 5.0.3 | Client-side email (Contact.tsx) |
| Utils | clsx, tailwind-merge | 2.1.1, 3.7.0 | Class composition |
| Canvas | canvas-confetti | 1.9.4 | Unused (no imports found) |
| Video | hls.js | 1.7.4 | Unused (no imports found) |

### 1.2 Application Structure

```
app/
��� layout.tsx          # Root layout, fonts, theme script, JSON-LD
��� page.tsx            # Main page (client component, orchestrates all sections)
��� globals.css         # 1261 lines - design tokens, utilities, components
��� loading.tsx         # Route loading fallback (1.8s max)
��� not-found.tsx       # 404 page
��� error.tsx           # Error boundary
��� opengraph-image.tsx # Dynamic OG image generation
��� sitemap.ts          # Static sitemap
��� robots.ts           # Robots.txt
��� api/contact/route.ts # Resend email endpoint

components/
��� layout/             # Navbar, Footer, SmoothScroll, BackgroundGlow
��� sections/           # Hero, Projects, About, Skills, Stats, ExperienceEducation, CertificationsLanguages, Contact, HowIWork
��� ui/                 # 20+ reusable components (Button, Badge, Modal, etc.)
��� scroll/             # Frame sequence system (240 WebP frames)
��� motion/             # MagneticElement, ParallaxCard
��� reactbits/          # 7 custom animation components (SpotlightCard, FadeContent, GradientASCII, etc.)
��� data/               # 9 data files (config, personal, projects, skills, etc.)

public/
��� frames/             # 240 WebP + 240 PNG frames (~224 MB total)
��� assets/             # 7 images + resume PDF
��� *.svg               # Starter SVG files
```

---

## 2. Dependencies - Usage Analysis

### 2.1 Actively Used (Verified by Import Search)

| Package | Import Locations | Status |
|---------|------------------|--------|
| `next` | app/layout.tsx, app/page.tsx, app/api/contact/route.ts, next.config.ts | ? Required |
| `react`, `react-dom` | All client components | ? Required |
| `framer-motion` | 30+ components (motion, useReducedMotion, useScroll, etc.) | ? Required |
| `motion` | Hero.tsx (ClickSpark import path) | ?? Dual install with Framer Motion |
| `gsap` | FadeContent.tsx (ScrollTrigger) | ? Used |
| `lenis` | SmoothScroll.tsx | ? Required |
| `lucide-react` | 25+ components | ? Required |
| `@emailjs/browser` | Contact.tsx (ContactForm) | ? Used |
| `clsx`, `tailwind-merge` | lib/utils.ts  cn() used everywhere | ? Required |
| `tailwindcss-animate` | Not directly imported - likely unused | ? Candidate for removal |
| `@react-three/fiber`, `@react-three/drei`, `three` | No imports found in source | ? Dead dependencies |
| `canvas-confetti` | No imports found | ? Dead dependency |
| `hls.js` | No imports found | ? Dead dependency |

### 2.2 Dependency Conflicts

- **Framer Motion (13.5.1) + Motion (14.6.0)**: Both installed. `motion` is the new `motion.dev` package. Only `ClickSpark` references `motion` but actually imports from `framer-motion`. The `motion` package appears unused.

---

## 3. Source Structure - Complete Inventory

### 3.1 Components (40 .tsx files)

| File | Lines | Type | Notes |
|------|-------|------|-------|
| `app/page.tsx` | 62 | Client | Main orchestrator |
| `components/layout/Navbar.tsx` | 160 | Client | GooeyNav + mobile menu |
| `components/layout/Footer.tsx` | 59 | Client | Links, scroll to top |
| `components/layout/SmoothScroll.tsx` | 103 | Client | Lenis provider + context |
| `components/layout/BackgroundGlow.tsx` | 76 | Client | WebGL gradient ASCII + spotlight |
| `components/sections/Hero.tsx` | 328 | Client | **Most complex** - frame sequence, animations |
| `components/sections/Projects.tsx` | 168 | Client | Tabbed project selector + dossier modal |
| `components/sections/About.tsx` | 153 | Client | Bio + capability cards |
| `components/sections/Skills.tsx` | 137 | Client | 4 category SpotlightCards |
| `components/sections/Stats.tsx` | 51 | Client | CountUp numbers |
| `components/sections/ExperienceEducation.tsx` | 202 | Client | Split layout |
| `components/sections/CertificationsLanguages.tsx` | 97 | Client | 4 certification cards |
| `components/sections/Contact.tsx` | 712 | Client | **Largest** - modal form, EmailJS |
| `components/sections/HowIWork.tsx` | 79 | Client | Accordion principles |
| `components/ui/CommandPalette.tsx` | 267 | Client | Ctrl+K search |
| `components/ui/ThemeToggle.tsx` | 24 | Client | Sun/Moon button |
| `components/ui/ProjectDossier.tsx` | 316 | Client | Case study modal |
| `components/ui/MotionSection.tsx` | 61 | Client | Scroll-reveal wrapper |
| `components/ui/SpotlightCard.tsx` | 402 | Client | **Heavy** - WebGL spotlight effect |
| `components/ui/FadeContent.tsx` | 230 | Client | GSAP ScrollTrigger wrapper |
| `components/ui/GradientASCII.jsx` | 854 | Client | **Heaviest** - WebGL shader pipeline |
| `components/ui/BlurText.tsx` | 60 | Client | Blur-in text |
| `components/ui/ClickSpark.tsx` | 449 | Client | Canvas particle bursts |
| `components/ui/ArchitectureDiagram.tsx` | 84 | Client | SVG system map |
| `components/ui/CountUp.tsx` | 70 | Client | IntersectionObserver counter |
| `components/ui/HoverGlow.tsx` | 69 | Client | CSS glow (Tailwind colors - inconsistent) |
| `components/ui/ScrollProgress.tsx` | 31 | Client | Framer Motion spring |
| `components/ui/SiteLoader.tsx` | 84 | Client | Initial load screen |
| `components/ui/LocalTime.tsx` | 43 | Client | IST clock |
| `components/ui/Badge.tsx` | 49 | Client | Tag component |
| `components/ui/Icons.tsx` | 29 | Client | GitHub/LinkedIn SVGs |
| `components/ui/CustomCursor.tsx` | - | Client | Not read yet |
| `components/ui/GlassCard.tsx` | - | Client | Not read yet |
| `components/ui/Button.tsx` | - | Client | Not read yet |
| `components/ui/TechMarquee.tsx` | - | Client | Not read yet |
| `components/ui/SectionHeading.tsx` | - | Client | Not read yet |
| `components/ui/HeroHUD.tsx` | - | Client | Not read yet |
| `components/ui/MagneticElement.tsx` | - | Motion | Not read yet |
| `components/ui/ParallaxCard.tsx` | - | Motion | Not read yet |
| `components/scroll/frameSequence.ts` | 58 | Lib | Frame config |
| `components/scroll/frameCache.ts` | 194 | Lib | Bounded frame cache |
| `components/scroll/useFrameSequence.ts` | 381 | Hook | Scroll-driven renderer |
| `components/reactbits/GooeyNav.tsx` | 121 | Client | Desktop nav pill |
| `components/reactbits/TrueFocus.tsx` | 84 | Client | Animated text focus |
| `components/reactbits/SpotlightCard.tsx` | 402 | Client | Duplicate of ui/SpotlightCard |
| `components/reactbits/FadeContent.tsx` | 230 | Client | Duplicate of ui/FadeContent |
| `components/reactbits/GradientASCII.jsx` | 854 | Client | Duplicate of ui/GradientASCII |
| `components/reactbits/BlurText.tsx` | 60 | Client | Duplicate of ui/BlurText |
| `components/reactbits/ClickSpark.tsx` | 449 | Client | Duplicate of ui/ClickSpark |
| `components/reactbits/ScrollStack.tsx` | 197 | Client | Unused (backup/new variants exist) |
| `components/reactbits/GradientASCII.css` | 14 | CSS | Minimal |

### 3.2 Duplicate Components (Critical Finding)

The `components/reactbits/` directory contains **exact duplicates** of components in `components/ui/`:
- `SpotlightCard.tsx` (402 lines) - duplicate
- `FadeContent.tsx` (230 lines) - duplicate
- `GradientASCII.jsx` (854 lines) - duplicate
- `BlurText.tsx` (60 lines) - duplicate
- `ClickSpark.tsx` (449 lines) - duplicate

**Impact:** ~2000 lines of duplicated code, bundle bloat, maintenance burden.

---

## 4. Assets - Inventory & Analysis

### 4.1 Hero Frame Sequence (`public/frames/`)

| Format | Count | Total Size | Per Frame | Status |
|--------|-------|------------|-----------|--------|
| WebP | 240 | ~14.5 MB | ~60 KB | ? Active (referenced in frameSequence.ts) |
| PNG | 240 | ~210 MB | ~875 KB | ? **Unused - original sources** |

**Frame Specs:** 1600x1080, 240 frames, ~10 seconds at 24fps  
**Code References:** `frameSequence.ts:22`  `FRAME_EXTENSION = "webp"`  
**PNG References:** None found in codebase (grep confirmed)

### 4.2 Project Images (`public/assets/`)

| File | Size | Used By | Status |
|------|------|---------|--------|
| `avatar.jpg` | 991 KB | Hero (personalConfig.avatarUrl) | ? Active |
| `cybersecurity_ot.jpg` | 797 KB | PCPilot project (projects.ts:71) | ? Active |
| `caption_generator.jpg` | 566 KB | EvalAI project (projects.ts:101) | ?? Mismatched name |
| `project_ecommerce.jpg` | 633 KB | SafeCut project (projects.ts:130) | ?? Mismatched name |
| `resumeiq.jpg` | 677 KB | **Unused** - ResumeIQ project not in data | ? Orphaned |
| `skills_hand.jpg` | 824 KB | **Unused** - no references found | ? Orphaned |
| `Rishabh_Jain_Resume.pdf` | 108 KB | Resume download links | ? Active |

### 4.3 Starter SVG Files (`public/`)

| File | References | Status |
|------|------------|--------|
| `globe.svg` | None found | ? Unused |
| `window.svg` | None found | ? Unused |
| `file.svg` | None found | ? Unused |
| `next.svg` | None found | ? Unused (starter template) |
| `vercel.svg` | None found | ? Unused (starter template) |
| `og.png` | Referenced in sitemap/robots config | ? Active |

---

## 5. Unused / Dead Code - Systematic Audit

### 5.1 Unused Dependencies (5 packages)

```json
{
  "tailwindcss-animate": "^1.0.7",      // No imports, no tailwind config usage
  "@react-three/fiber": "^9.8.1",       // Zero imports in codebase
  "@react-three/drei": "^10.7.9",       // Zero imports in codebase
  "three": "^0.186.1",                  // Zero imports in codebase
  "canvas-confetti": "^1.9.4",          // Zero imports in codebase
  "hls.js": "^1.7.4"                    // Zero imports in codebase
}
```

### 5.2 Duplicate Component Files (5 pairs)

| Duplicate | Original | Action |
|-----------|----------|--------|
| `reactbits/SpotlightCard.tsx` | `ui/SpotlightCard.tsx` | Delete reactbits version |
| `reactbits/FadeContent.tsx` | `ui/FadeContent.tsx` | Delete reactbits version |
| `reactbits/GradientASCII.jsx` | `ui/GradientASCII.jsx` | Delete reactbits version |
| `reactbits/BlurText.tsx` | `ui/BlurText.tsx` | Delete reactbits version |
| `reactbits/ClickSpark.tsx` | `ui/ClickSpark.tsx` | Delete reactbits version |

### 5.3 Backup / Stale Files

| File | Status | Action |
|------|--------|--------|
| `app/page.tsx.bak` | Backup | Delete |
| `components/reactbits/ScrollStack.tsx.bak` | Backup | Delete |
| `components/reactbits/ScrollStack.tsx.new` | WIP variant | Delete (unused) |
| `preview-1-hero-sequence.gif` | Preview artifact | Delete |
| `preview-3-hero-to-projects.gif` | Preview artifact | Delete |
| `Screenshot 2026-10-02 181239.png` | Screenshot artifact | Delete |
| `patch.py` | Script artifact | Delete |
| `write_sc.py` | Script artifact | Delete |
| `temp_status.txt` | Temp file | Delete |
| `lint_result.txt` | Build artifact | Delete |
| `scripts/check-navbar.mjs` | QA script (keep for CI?) | Archive to docs/ |
| `reports/navbar-validation.md` | Old report | Archive to docs/ |
| `docs/*.png` (15 files) | Visual validation artifacts | Archive to docs/archive/ |

### 5.4 Unused Components (Import Analysis)

| Component | Imported By | Status |
|-----------|-------------|--------|
| `ScrollStack.tsx` | **None** | Dead code |
| `CustomCursor.tsx` | app/page.tsx:8 | Used |
| `GlassCard.tsx` | **None** | Dead code |
| `Button.tsx` | **None** | Dead code (uses CSS .btn classes) |
| `TechMarquee.tsx` | app/page.tsx:19 | Used |
| `SectionHeading.tsx` | **None** | Dead code |
| `HeroHUD.tsx` | **None** | Dead code |
| `MagneticElement.tsx` | Hero.tsx:12, Contact.tsx:200 | Used |
| `ParallaxCard.tsx` | **None** | Dead code |
| `HoverGlow.tsx` | **None** | Dead code (uses Tailwind colors not CSS vars) |

---

## 6. Security Concerns

### 6.1 Environment Variables (Contact API)

| Variable | Location | Status |
|----------|----------|--------|
| `RESEND_API_KEY` | `app/api/contact/route.ts:10` | Required - not in repo ? |
| `CONTACT_TO_EMAIL` | `app/api/contact/route.ts:9` | Default fallback exists |
| `CONTACT_FROM_EMAIL` | `app/api/contact/route.ts:12` | Default fallback exists |
| `NEXT_PUBLIC_EMAILJS_*` | `Contact.tsx:117-119` | Client-exposed - **Risk if committed** |

**Finding:** EmailJS keys are client-side (NEXT_PUBLIC_). Resend keys are server-only. Both systems coexist - should standardize on Resend.

### 6.2 No Secrets Committed

- `.gitignore` covers `.env*`
- No API keys found in source code
- No credentials in git history (quick scan)

### 6.3 Rate Limiting Limitation

`app/api/contact/route.ts:34` - In-memory `Map` rate limiter **does not work** in serverless (Vercel). Each invocation gets fresh memory. Documented in code comments.

---

## 7. Performance Bottlenecks

### 7.1 Bundle Size Concerns

| Issue | Impact | Location |
|-------|--------|----------|
| Three.js + R3F + Drei installed but unused | ~500 KB + transitive | package.json |
| `motion` (14.6.0) + `framer-motion` (13.5.1) dual install | ~200 KB duplicate | package.json |
| `GradientASCII` - 854 lines WebGL shader | Heavy client JS | `ui/GradientASCII.jsx` |
| `SpotlightCard` - 402 lines, requestAnimationFrame loop | Per-instance cost | Used 6+ times |
| `ClickSpark` - 449 lines, canvas per click | Memory on interaction | Hero CTA, Project cards |
| `FadeContent` - GSAP ScrollTrigger per instance | Scroll listener overhead | Used 8+ times |

### 7.2 Hero Frame Sequence

- **Strategy:** Bounded cache (12 desktop / 8 mobile frames) - **Good**
- **Lazy load:** IntersectionObserver triggers prime - **Good**
- **Issue:** `preload` on first frame only; no `priority` hint
- **Issue:** 240 frames x 60 KB = 14.5 MB total - not preloaded (correct)

### 7.3 Font Loading

```typescript
// app/layout.tsx:13-34 - 5 font families loaded
Inter (variable: --font-body)        // 5 weights
Instrument_Serif (variable: --font-display) // 1 weight, italic only
Space_Grotesk (variable: --font-display)    // 3 weights - **CONFLICT**
Manrope (variable: --font-sans)      // 4 weights
Geist_Mono (variable: --font-mono)   // 1 weight
```

**Critical Bug:** Both `Instrument_Serif` and `Space_Grotesk` assign to `--font-display`. Space Grotesk **wins** (last), Instrument Serif is **never applied**.

### 7.4 Animation Overhead

| Library | Instances | Concern |
|---------|-----------|---------|
| Framer Motion | 30+ | `useReducedMotion`, `useScroll`, `motion.div` |
| GSAP ScrollTrigger | 8+ (FadeContent) | Each creates ScrollTrigger + context |
| Lenis | 1 | Single RAF loop - OK |
| SpotlightCard | 6+ | Each has RAF loop + event listeners |
| GradientASCII | 1 | WebGL pipeline - continuous RAF |
| ClickSpark | 2+ | Canvas per interaction |

**Reduced Motion:** Implemented in most places via `useReducedMotion()` but **not all** (e.g., `GradientASCII` respects it, `SpotlightCard` respects it, `FadeContent` respects it).

---

## 8. Accessibility Issues

### 8.1 Verified Issues

| Issue | Location | Severity |
|-------|----------|----------|
| **CountUp hydration mismatch** | `CountUp.tsx:25` - server renders `end`, client starts at 0 | High |
| **ScrollProgress hydration** | `ScrollProgress.tsx:18-21` - uses `motion-reduce:hidden` CSS hack | Medium |
| **Reduced motion: animationDuration 0.01ms** | `globals.css:262` - disables ALL transitions globally | High (breaks UX) |
| **CustomCursor** | Not audited - may lack `prefers-reduced-motion` | Unknown |
| **HoverGlow** | Uses Tailwind `group-hover` - no keyboard equivalent | Medium |
| **ClickSpark** | Pointer-driven only - no keyboard trigger | Medium |

### 8.2 Missing Accessibility Features

- No skip-to-main-content link
- Command palette: no `aria-activedescendant` for screen readers
- Project tabs: `role="tablist"` present but `aria-orientation` missing
- Modal focus trap: implemented but `aria-describedby` missing on ContactModal
- Form errors: `aria-describedby` present ?

---

## 9. SEO Weaknesses

| Issue | Location | Status |
|-------|----------|--------|
| **No JSON-LD for Projects** | Only Person schema in layout.tsx | Missing |
| **No JSON-LD for Education** | Education data exists | Missing |
| **Sitemap** | Only root URL | Should include all sections as anchors? |
| **OG Image** | Dynamic generation ? | Good |
| **Robots.txt** | Disallows /api/ ? | Good |
| **Canonical** | Set to root ? | Good |
| **Meta description** | Present ? | Good |

---

## 10. Functional Bugs - Verified

### 10.1 Critical

1. **Font Variable Collision** (`app/layout.tsx:14-21`)
   - `--font-display` assigned to both Instrument Serif and Space Grotesk
   - Space Grotesk wins; Instrument Serif never loads
   - **Fix:** Use `--font-display` for Space Grotesk, `--font-serif` for Instrument Serif

2. **Contact Form Dual Implementation**
   - Frontend: EmailJS (client-side)
   - Backend: Resend (server-side API route)
   - **Only EmailJS is wired** in ContactForm.tsx
   - Resend endpoint exists but unused by frontend

3. **CountUp Hydration Mismatch**
   - Server renders final value (`value = end` line 25)
   - Client starts animation from 0
   - **Causes hydration warning in reduced motion**

### 10.2 High

4. **HoverGlow Uses Tailwind Colors** (`HoverGlow.tsx:21-25`)
   - `bg-cyan-400`, `bg-[#D18C3C]`, `bg-blue-500`
   - Breaks design token system (CSS variables)
   - Inconsistent in light/dark themes

5. **ScrollStack Unused** - Dead code in reactbits

6. **Duplicate reactbits Components** - 5 exact duplicates of ui/ components

### 10.3 Medium

7. **Project Image Mismatches**
   - EvalAI uses `caption_generator.jpg` (name mismatch)
   - SafeCut uses `project_ecommerce.jpg` (name mismatch)
   - ResumeIQ image exists but project not in data

8. **Missing GitHub URLs** (projects.ts)
   - EvalAI: `githubUrl: undefined`
   - SafeCut: `githubUrl: undefined`

9. **Missing Verification URLs** (certifications.ts)
   - All 4 certifications have `verificationUrl: undefined`

10. **SafeCut Description Incomplete** (projects.ts:121)
    - Contains `TODO(you): add one accurate sentence...`

---

## 11. Code Quality Issues

### 11.1 TypeScript

- `strict: true` ?
- No `any` types found in audit
- Unused interfaces: `SkillCategory` exported but `skillCategories` is the real export

### 11.2 CSS / Design Tokens

- `globals.css:1248-1261` - **Duplicate/legacy token block** at end of file
  ```css
  :root{--bg:0 0% 4%;--surface:0 0% 8%;...}  // HSL format, conflicts with main tokens
  .accent-gradient{background:linear-gradient(90deg,#89AACC 0%,#4E85BF 100%);}
  @keyframes scroll-down{...}
  body{background:hsl(var(--bg));color:hsl(var(--text));font-family:"Inter",sans-serif;}
  ```
  - This block **overrides** the main design system
  - Uses HSL vs RGB format inconsistency
  - Forces `font-family: "Inter"` overriding Tailwind font variables

### 11.3 Component Architecture

- **Boolean prop proliferation**: `SpotlightCard` has 14+ props
- **No compound components**: Could use composition patterns (per Vercel skill)
- **Inline components**: `TrueFocus` creates `words.map()` inline in render
- **Large components**: `Contact.tsx` (712 lines), `Hero.tsx` (328 lines), `GradientASCII.jsx` (854 lines)

---

## 12. Required Improvements - Prioritized

### Phase 0 - Immediate (Before Any Changes)
- [ ] Read all 6 skill files ? Done
- [ ] Create audit branch ? Done
- [ ] Document baseline metrics (build, lint, TypeScript) ? Done

### Phase 1 - Cleanup (Safe, High Impact)
- [ ] Remove 6 unused dependencies
- [ ] Delete 5 duplicate reactbits components
- [ ] Delete 240 unused PNG frames (~210 MB)
- [ ] Delete 6 unused starter SVG files
- [ ] Delete 10+ backup/artifact files
- [ ] Delete 5 dead components (ScrollStack, GlassCard, Button, SectionHeading, HeroHUD, ParallaxCard, HoverGlow)
- [ ] Fix `.gitignore` (remove `*.png`, `*.jpg` - blocks frame assets)
- [ ] Consolidate docs/ screenshots to archive

### Phase 2 - Architecture Fixes
- [ ] Fix font variable collision (Instrument Serif  `--font-serif`)
- [ ] Standardize contact form on Resend API (remove EmailJS)
- [ ] Fix CountUp hydration (server render 0, animate on client)
- [ ] Remove legacy CSS token block (globals.css:1248-1261)
- [ ] Fix HoverGlow to use CSS variables
- [ ] Deduplicate component imports (use ui/ not reactbits/)

### Phase 3 - Content Accuracy
- [ ] Verify all GitHub repos exist (PCPilot ?, EvalAI ?, SafeCut ?)
- [ ] Assign correct images to projects
- [ ] Add ResumeIQ project if evidence exists
- [ ] Fill missing GitHub URLs for EvalAI, SafeCut
- [ ] Fill missing verification URLs for 4 certifications
- [ ] Complete SafeCut description
- [ ] Review flagged skills (9 flagged in skills.ts)

### Phase 4 - Visual Redesign (Per Design Brief)
- [ ] Premium dark editorial aesthetic
- [ ] Hero: typography hierarchy, CTA placement, portrait positioning
- [ ] Navbar: maintain functionality, improve visual hierarchy
- [ ] Projects: strongest section - card hierarchy, case studies
- [ ] Content flow: Hero  Projects  About  Skills  Experience/Education  Credentials  Contact
- [ ] Responsive testing at 9 breakpoints

### Phase 5 - Animation & Interaction
- [ ] Audit all animations per `animate` skill gates
- [ ] Consolidate: prefer CSS transitions over JS where possible
- [ ] Ensure `prefers-reduced-motion` works correctly (no hydration mismatches)
- [ ] Clean up RAF loops, event listeners on unmount
- [ ] Disable non-essential canvas animation on mobile

### Phase 6 - Performance
- [ ] Remove Three.js stack
- [ ] Remove `motion` package (keep Framer Motion)
- [ ] Dynamic import heavy components (GradientASCII, SpotlightCard)
- [ ] Optimize font loading (preload, subset)
- [ ] Measure and optimize bundle

### Phase 7 - Accessibility & SEO
- [ ] Fix all hydration mismatches
- [ ] Add skip link
- [ ] Add JSON-LD for Project, Education
- [ ] Verify contrast ratios (WCAG AA)
- [ ] Keyboard navigation for all interactive elements

### Phase 8 - Testing & QA
- [ ] `npm ci && npx tsc --noEmit && npm run lint && npm run build`
- [ ] Playwright tests: normal + reduced motion
- [ ] Manual testing at 9 breakpoints
- [ ] Lighthouse CI (if configured)

### Phase 9 - Documentation
- [ ] Update README.md (replace create-next-app template)
- [ ] Create CLEANUP_REPORT.md, PERFORMANCE_REPORT.md, ACCESSIBILITY_REPORT.md, QA_REPORT.md, IMPLEMENTATION_SUMMARY.md
- [ ] Update .env.example

---

## 13. Skill Usage Matrix

| Skill | Applicable Areas | Key Recommendations Applied |
|-------|------------------|----------------------------|
| `frontend-design` | Visual redesign (Phase 4) | Distinctive typography, restraint, deliberate color, no defaults |
| `vercel-react-best-practices` | Performance (Phase 6), Architecture (Phase 2) | Eliminate waterfalls, bundle optimization, server components, re-render optimization |
| `web-design-guidelines` | Accessibility (Phase 7), SEO | WCAG compliance, semantic HTML, metadata |
| `vercel-composition-patterns` | Component refactoring | Avoid boolean props, compound components, context providers |
| `ui-ux-pro-max` | All UI/UX decisions | Accessibility first, touch targets, performance, design system consistency |
| `animate` | Animation audit (Phase 5) | Gate: should it animate? Purpose? Cheapest tool? Properties? Easing? Interruption? Reduced motion? |

---

## 14. Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Breaking hero animation during PNG cleanup | Low | High | Validate WebP playback first, keep rollback branch |
| Hydration fixes causing visual regressions | Medium | Medium | Test in reduced motion + normal mode |
| Font variable fix changing typography | Low | Medium | Visual comparison before/after |
| Contact form migration losing submissions | Low | High | Test Resend endpoint end-to-end |
| Removing unused components breaking hidden imports | Low | High | Full grep before deletion |

---

## 15. Baseline Metrics (Pre-Cleanup)

| Metric | Value |
|--------|-------|
| `npm run build` | ? Pass (7 static routes, 1 dynamic) |
| `npm run lint` | ? Pass (no output) |
| `npx tsc --noEmit` | ? Pass |
| Bundle size (estimate) | ~2.5 MB JS (needs measurement) |
| Frame assets | 240 WebP (14.5 MB) + 240 PNG (210 MB) |
| Total repo size | ~450 MB (with .kilo worktrees) |
| TypeScript errors | 0 |
| ESLint errors | 0 |

---

**Next Action:** Begin Phase 1 - Cleanup. Start with dependency removal and asset cleanup, validating each step with build/lint checks.