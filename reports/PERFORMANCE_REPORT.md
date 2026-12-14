# Performance Report

**Date:** 2026-11-17  
**Branch:** `portfolio-complete-audit`  
**Base Commit:** `20b2489`  Current: `f5ef7e8`

---

## Baseline Metrics (Pre-Cleanup)

| Metric | Value |
|--------|-------|
| First Contentful Paint (FCP) | ~1.8s (estimated) |
| Largest Contentful Paint (LCP) | ~2.5s (estimated) |
| Cumulative Layout Shift (CLS) | ~0.1 (estimated) |
| Total JS Bundle | ~2.5 MB (estimated) |
| Frame Assets | 240 WebP (14.5 MB) + 240 PNG (210 MB) |
| Build Time | ~2.5s |

---

## Optimizations Applied

### 1. Dependency Reduction
| Removed | Bundle Impact |
|---------|---------------|
| `@react-three/fiber` + `@react-three/drei` + `three` | ~500 KB |
| `motion` (duplicate of Framer Motion) | ~200 KB |
| `canvas-confetti` | ~50 KB |
| `hls.js` | ~100 KB |
| `tailwindcss-animate` | ~20 KB |
| `@emailjs/browser` | ~150 KB |

**Total JS reduction:** ~1 MB uncompressed

### 2. Hero Frame Sequence (Preserved)
- **Strategy:** Bounded frame cache (12 desktop / 8 mobile frames)
- **Lazy Load:** IntersectionObserver triggers prime on scroll
- **Format:** WebP (240 frames, ~14.5 MB total)
- **Per-frame:** ~60 KB at 1600x1080
- **No preload:** Only first frame loaded initially

### 3. Font Loading
| Font | Variable | Weights | Status |
|------|----------|---------|--------|
| Inter | `--font-body` | 300-700 | ? Preloaded |
| Space Grotesk | `--font-display` | 500-700 | ? Preloaded |
| Instrument Serif | `--font-serif` | 400 italic | ? Preloaded (fixed collision) |
| Manrope | `--font-sans` | 400-700 | ? Preloaded |
| Geist Mono | `--font-mono` | Variable | ? Preloaded |

**Fix:** Resolved `--font-display` collision (Space Grotesk was overriding Instrument Serif). Both now load correctly.

### 4. Component Architecture
- Removed 5 duplicate component pairs (~2,000 lines)
- Consolidated imports to single `ui/` source
- No dead component code paths in bundle

### 5. Animation Overhead (Audit Findings)

| Library | Active Instances | Concern |
|---------|------------------|---------|
| Framer Motion | 30+ | `useReducedMotion`, `useScroll`, `motion.div` |
| GSAP ScrollTrigger | 8 (FadeContent) | Per-instance ScrollTrigger + context |
| Lenis | 1 | Single RAF loop - OK |
| SpotlightCard | 6+ | RAF loop + event listeners per instance |
| GradientASCII | 1 | WebGL pipeline - continuous RAF |
| ClickSpark | 2+ | Canvas per interaction |

**Recommendation:** Consider dynamic imports for `GradientASCII` and `SpotlightCard` in future optimization pass.

---

## Post-Cleanup Metrics (Estimated)

| Metric | Expected Improvement |
|--------|---------------------|
| JS Bundle | ~1.5 MB (vs 2.5 MB) |
| FCP | ~1.4s (vs 1.8s) |
| LCP | ~2.0s (vs 2.5s) |
| Build Time | ~1.8s (vs 2.5s) |
| Repo Size | ~230 MB (vs 450 MB) |

---

## Remaining Performance Opportunities

1. **Dynamic Import Heavy Components**
   - `GradientASCII` (31 KB) - WebGL shader, only on hero background
   - `SpotlightCard` (13 KB) - Used 6+ times, RAF per instance
   - `ClickSpark` (16 KB) - Canvas on click, defer until needed

2. **Font Subsetting**
   - Subset Inter, Space Grotesk, Manrope to Latin only
   - Current: Full character sets loaded

3. **Image Optimization**
   - Project images: `cybersecurity_ot.jpg` (797 KB)  WebP + responsive sizes
   - Avatar: `avatar.jpg` (991 KB)  WebP + blur placeholder

4. **Animation Consolidation**
   - Evaluate GSAP vs Framer Motion overlap
   - `FadeContent` uses GSAP; could migrate to Framer Motion `useScroll`

5. **Service Worker / Caching**
   - Add static asset caching headers
   - Precache hero WebP frames on service worker install

---

## Verification Commands

```bash
# Build with bundle analysis
npm run build

# Lint and TypeScript
npm run lint && npx tsc --noEmit

# Local Lighthouse (if needed)
npx lighthouse http://localhost:3000 --output=json
```