# Skill Usage Matrix - Portfolio Audit & Redesign

Documents which recommendations from each of the six installed skills apply to this repository, and how conflicting recommendations are resolved.

## Conflict Resolution Priority

1. Functional correctness and user data integrity.
2. Accessibility and security.
3. Existing architecture and compatibility.
4. Performance.
5. Visual design and animation.

---

## 1. frontend-design

| Recommendation | Applies? | How applied / disposition |
|---|---|---|
| Distinctive visual identity, not templated defaults | Yes | Premium dark editorial direction (black/white/grey foundation, restrained accents) - Phase 7 |
| One or two clearly distinct typefaces | Yes | Layout already uses Space Grotesk (display), Instrument Serif (serif), Manrope (sans), Geist Mono - collision fixed |
| Line length < 80 chars for body | Yes | `.body-text`, `.project-description` use `max-width: 65ch` |
| Use non-user-triggered motion sparingly | Yes | Reduce SpotlightCard/ClickSpark/GradientASCII overload; keep hero sequence - Phase 7/8 |
| Avoid ALL-CAPS eyebrows, tracked-out labels, monospace data labels as defaults | Partially | Label styling retained but restrained; not removed where it aids comprehension |
| Copy as design content, sentence case, active voice | Yes | Section labels, CTAs use sentence case; no placeholder TODO text on live page |
| CSS selector specificity care | Yes | globals.css uses CSS variables/tokens consistently; no competing design systems |

**Priority notes:** Visual design (priority 5) yields to accessibility (priority 2) and performance (priority 4). Motion is reduced where it does not aid comprehension.

---

## 2. vercel-react-best-practices

| Recommendation | Applies? | How applied / disposition |
|---|---|---|
| Eliminate waterfalls (async parallel) | Yes | Contact route parses+validates before rate limit/mail; independent fetches parallel where applicable |
| Bundle size: avoid barrel imports, dynamic imports for heavy | Yes | Direct imports; `next/dynamic` considered for GradientASCII/SpotlightCard - Phase 9 |
| Defer non-critical third-party libs | Yes | No analytics installed; Lenis/GSAP scoped |
| Server-side: cache, hoist static I/O, avoid shared module state | Yes | `themeInitScript` hoisted; contact route has no module-level mutable request state |
| Re-render optimization: derived state, functional setState, lazy init | Yes | Contact form uses functional setState; `useFrameSequence` uses refs for scroll values |
| Rendering: prevent hydration mismatch | Yes | CountUp/ScrollProgress hydration fixed; themeInitScript runs before paint |
| JS perf: hoist RegExp, combine iterations, Set/Map lookups | Partially | Applied where measured useful; no premature memoization |

**Priority notes:** Performance (priority 4) yields to functional correctness (priority 1) and accessibility (priority 2). No large dependency added to save a few lines.

---

## 3. web-design-guidelines

| Recommendation | Applies? | How applied / disposition |
|---|---|---|
| Semantic HTML, correct heading order | Yes | header/main/section/footer/nav; h1h2h3 hierarchy |
| Accessible buttons, keyboard nav, visible focus | Yes | Focus rings via `focus-visible`; skip link; modal focus trap |
| Screen-reader labels, aria-describedby on form errors | Yes | Contact form labels + `aria-describedby`; icon buttons have aria-labels |
| Contrast WCAG AA, reduced motion, alt text | Yes | Token system tuned for AA; `prefers-reduced-motion` respected; hero `alt=""` |
| Image dimensions, canonical URL, OG/Twitter, sitemap, robots, JSON-LD | Yes | layout.tsx metadata, sitemap.ts, robots.ts, JSON-LD Person+EducationalOrganization |
| External links target behavior | Yes | `_blank` + `rel="noopener noreferrer"` |
| No duplicate metadata | Yes | Single metadata object in layout |

**Priority notes:** Accessibility (priority 2) is the binding constraint; remaining gaps (CommandPalette `aria-activedescendant`, Project tabs `aria-orientation`, CustomCursor reduced motion, focus ring contrast) are scheduled for fix.

---

## 4. vercel-composition-patterns

| Recommendation | Applies? | How applied / disposition |
|---|---|---|
| Avoid boolean prop proliferation | Yes | Components use explicit variants; SpotlightCard props are design tokens not mode booleans |
| Compound components + shared context | Partially | Theme toggle uses context via lib/theme; Navbar uses CustomEvent for cross-component actions (acceptable for page-level orchestration) |
| Lift state into providers | Yes | SmoothScrollProvider (Lenis) wraps page; theme via data-attribute script |
| Explicit component variants over boolean modes | Yes | Project tabs are explicit buttons; Contact modal has open/closed states |
| Prefer children over render props | Yes | Components compose via children |
| React 19: ref as prop, `use()` over `useContext()` | N/A | Codebase written against React 19 patterns where applicable; no forwardRef abuse |

**Priority notes:** Existing architecture (priority 3) preserved - no forced conversion to compound components where the current pattern works.

---

## 5. ui-ux-pro-max

| Recommendation | Applies? | How applied / disposition |
|---|---|---|
| Accessibility: contrast 4.5:1, alt text, keyboard nav, aria-labels | Yes | Token system meets AA; skip link; focus rings; aria-labels |
| Touch: min 44x44px, 8px+ spacing, loading feedback | Yes | Nav buttons 44px; form has loading/success states |
| Performance: WebP/AVIF, lazy loading, CLS < 0.1 | Yes | WebP hero frames; bounded frame cache; next/image with sizes |
| Layout: mobile-first breakpoints, viewport meta, no horizontal scroll | Yes | Breakpoints at 480/768/1024; `overflow-x: clip`; viewport meta |
| Typography: base 16px, line-height 1.5, semantic color tokens | Yes | Clamped type scale; CSS variable tokens |
| Animation: context-aware timing, spatial continuity, reduced motion | Yes | `useReducedMotion` gating throughout; ease/duration tokens in globals.css |
| Forms: visible labels, error near field, helper text | Yes | Contact form labels + inline errors |
| Navigation: predictable back, deep linking | Yes | Anchor-based section navigation; command palette |

**Priority notes:** Accessibility (priority 1-2) and touch (priority 2) are binding; animation (priority 7) reduced per `animate` skill gates.

---

## 6. animate

| Recommendation | Applies? | How applied / disposition |
|---|---|---|
| Gate: should it animate at all? | Yes | Hero sequence (rare/first-time delight) kept; frequent UI motion (hover on every card) reduced |
| Name the purpose (feedback/spatial/state/explanation/delight) | Yes | Hero = scroll storytelling (explanation/delight); section reveals = state indication |
| Cheapest tool that works: CSS for predetermined, Motion for dynamic | Yes | CSS keyframes/transitions in globals.css for static reveals; Framer Motion for interactive; GSAP only in FadeContent |
| transform/opacity only; never scale(0); ease-out on enter | Yes | Hero uses canvas drawImage + opacity; fades use opacity/translate |
| Reduced motion + pointer gating ship with animation | Yes | `useReducedMotion()` gating; `(pointer: coarse)` disables spotlight |
| Cleanup: RAF, observers, event listeners removed on unmount | Yes | `useFrameSequence`, SpotlightCard, CustomCursor all clean up |
| No layout shifts, no hydration warnings | Yes | Hydration mismatches fixed; canvas sizing covers region to avoid seams |

**Priority notes:** Animation (priority 5) yields to accessibility (2) and performance (4). Multiple animation libraries (GSAP + Framer Motion) audited; consolidation considered where one library solves the same task.

---

## Disposition Summary

| Skill | Primary phases | Status |
|---|---|---|
| frontend-design | Phase 7 (visual redesign) | Applied - restrained premium aesthetic |
| vercel-react-best-practices | Phase 9 (performance), Phase 3 (architecture) | Applied - bundle, hydration, re-render |
| web-design-guidelines | Phase 10 (a11y/SEO) | Applied - gaps scheduled for fix |
| vercel-composition-patterns | Phase 3 (architecture) | Applied - composition over booleans |
| ui-ux-pro-max | Phase 7/10 (UX/a11y) | Applied - touch, contrast, navigation |
| animate | Phase 8 (animation) | Applied - gating, cleanup, reduced motion |
