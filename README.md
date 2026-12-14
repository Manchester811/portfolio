# Portfolio - Developer Portfolio

A premium, minimal, and accessible developer portfolio built with Next.js 16, React 19, and Tailwind CSS 4. Features a cinematic hero animation, project case studies, and a polished dark/light theme.

**Live:** https://portfolio-jd2s.vercel.app  
**Repository:** https://github.com/Manchester811/portfolio

---

## Technology Stack

| Category | Technologies |
|----------|--------------|
| Framework | Next.js 16 (App Router, Turbopack) |
| Runtime | React 19, TypeScript 5 |
| Styling | Tailwind CSS 4 (CSS-first config) |
| Animation | Framer Motion, GSAP, Lenis |
| Icons | Lucide React |
| Email | Resend (server-side API route) |
| Fonts | Inter, Space Grotesk, Instrument Serif, Manrope, Geist Mono |
| Deployment | Vercel |

---

## Features

- **Cinematic Hero** - 240-frame WebP sequence driven by scroll position with bounded frame cache
- **Project Case Studies** - Tabbed interface with detailed dossiers, architecture diagrams, and tech stacks
- **Dark/Light Theme** - System preference detection, manual toggle, persisted in localStorage
- **Command Palette** - `Ctrl+K` global search with keyboard navigation
- **Smooth Scroll** - Lenis-powered smooth scrolling with scroll progress indicator
- **Responsive Design** - Mobile-first, tested at 9 breakpoints (320px-1920px)
- **Accessibility** - WCAG 2.1 AA target: semantic HTML, focus management, reduced motion, skip links, screen reader labels
- **Contact Form** - Server-side validation, honeypot spam protection, Resend email delivery

---

## Project Structure

```
app/
��� layout.tsx          # Root layout, fonts, theme script, JSON-LD
��� page.tsx            # Main page orchestrating all sections
��� globals.css         # Design tokens, utilities, component styles
��� loading.tsx         # Route loading fallback
��� not-found.tsx       # 404 page
��� error.tsx           # Error boundary
��� opengraph-image.tsx # Dynamic OG image generation
��� sitemap.ts          # Static sitemap
��� robots.ts           # Robots.txt
��� api/contact/route.ts # Resend email endpoint

components/
��� layout/             # Navbar, Footer, SmoothScroll, BackgroundGlow
��� sections/           # Hero, Projects, About, Skills, Stats, ExperienceEducation, CertificationsLanguages, Contact, HowIWork
��� ui/                 # 20+ reusable components (Button, Badge, Modal, SpotlightCard, FadeContent, GradientASCII, etc.)
��� scroll/             # Frame sequence system (frameSequence, frameCache, useFrameSequence)
��� motion/             # MagneticElement, ParallaxCard

data/
��� config.ts           # Site & personal configuration
��� personal.ts         # Bio, avatar, contact info
��� projects.ts         # 4 projects with case study data
��� skills.ts           # 4 categories, 26 skills
��� experience.ts       # Work experience
��� education.ts        # Education (B.Tech CSE Data Science, VIT Vellore)
��� certifications.ts   # 4 certifications
��� stack.ts            # Technology stack definitions
��� workPrinciples.ts   # How I Work accordion content

public/
��� frames/             # 240 WebP frames for hero animation (~14.5 MB)
��� assets/             # Project images, avatar, resume PDF
��� og.png              # Open Graph fallback image
```

---

## Getting Started

### Prerequisites
- Node.js 20+
- npm 10+

### Installation

```bash
# Clone the repository
git clone https://github.com/Manchester811/portfolio.git
cd portfolio

# Install dependencies
npm ci

# Copy environment template
cp .env.example .env.local

# Configure required environment variables (see below)
# Start development server
npm run dev
```

Open http://localhost:3000

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `RESEND_API_KEY` | Yes | Resend API key for contact form emails |
| `CONTACT_TO_EMAIL` | Yes | Destination email for contact submissions |
| `CONTACT_FROM_EMAIL` | Yes | Sender email (must be verified in Resend) |

Create `.env.local` with:
```env
RESEND_API_KEY=re_...
CONTACT_TO_EMAIL=your@email.com
CONTACT_FROM_EMAIL=portfolio@yourdomain.com
```

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | TypeScript type check |

---

## Hero Animation

The hero uses a **240-frame WebP sequence** (1600x1080, ~10s at 24fps) driven by scroll position.

**Technical details:**
- Bounded frame cache: 12 frames (desktop) / 8 frames (mobile)
- Lazy loading via IntersectionObserver
- Reverse scroll playback supported
- Reduced motion: renders static final frame
- Frame format: WebP (~60 KB/frame, ~14.5 MB total)

Frames are in `public/frames/frame_000000.webp` through `frame_000239.webp`.

---

## Adding Projects

Edit `data/projects.ts` to add/modify projects. Each project supports:

```typescript
{
  id: "unique-id",
  title: "Project Title",
  subtitle: "Short tagline",
  badge: "Category badge",
  status: "Deployed | In Development | Archived",
  category: "Generative AI | Security Research | Developer Tools",
  description: "One-sentence summary",
  longDescription: ["Paragraph 1", "Paragraph 2"],
  keyHighlights: ["Highlight 1", "Highlight 2"],
  technologies: ["Python", "React", "..."],
  architectureDetails: { modelType, datasetOrInput, metrics, backendStack },
  image: "/assets/project-image.jpg",
  githubUrl: "https://github.com/...",
  liveDemoUrl: "https://demo.example.com"
}
```

Add project images to `public/assets/` and reference them in the `image` field.

---

## Customization

### Fonts
Edit `app/layout.tsx` to change font families:
- `--font-body` - Inter (UI text)
- `--font-display` - Space Grotesk (headings)
- `--font-serif` - Instrument Serif (accent text, italic)
- `--font-sans` - Manrope (alternative sans)
- `--font-mono` - Geist Mono (code)

### Colors
Design tokens in `app/globals.css` under `@theme inline`:
- `--color-bg-primary`, `--color-bg-secondary`, `--color-bg-tertiary`
- `--color-text-primary`, `--color-text-secondary`, `--color-text-muted`
- `--color-accent`, `--color-accent-hover`, `--color-accent-muted`
- `--color-border-subtle`, `--color-border-default`, `--color-border-hover`

### Animation
- Framer Motion: `components/ui/*.tsx`, `components/sections/Hero.tsx`
- GSAP: `components/ui/FadeContent.tsx`
- Lenis: `components/layout/SmoothScroll.tsx`

---

## Accessibility

Target: **WCAG 2.1 Level AA**

Implemented:
- Semantic HTML5 structure
- Heading hierarchy (h1  h2  h3)
- Visible focus states on all interactive elements
- Keyboard navigation for all features
- Skip to main content link
- `prefers-reduced-motion` support
- ARIA labels on icon-only controls
- Form error association (`aria-describedby`)
- Modal focus trap and restoration
- Screen reader compatible

Known gaps (tracked for future):
- Focus ring contrast (AA Large only)

---

## Performance

Optimizations:
- Bounded hero frame cache (no preload of all 240 frames)
- Dynamic imports for heavy components (recommended)
- Font preloading with `display: swap`
- CSS-first Tailwind (no runtime overhead)
- Removed unused dependencies (Three.js, EmailJS, etc.)

---

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

Build command: `npm run build`  
Output directory: `.next`  
Node.js: 20.x

### Manual

```bash
npm run build
npm run start
```

---

## License

MIT License - see [LICENSE](LICENSE) for details.

---

## Contact

**Rishabh Jain**  
B.Tech CSE (Data Science), VIT Vellore - Class of 2027

- GitHub: [@Manchester811](https://github.com/Manchester811)
- LinkedIn: [@Manchester811](https://linkedin.com/in/Manchester811)
- Email: Via contact form on the site