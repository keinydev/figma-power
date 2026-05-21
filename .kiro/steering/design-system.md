---
inclusion: auto
---

# Wompi Design System Rules

## Overview

This project implements the **Wompi** fintech landing page using Next.js 14, React 18, TypeScript, and Tailwind CSS following **Atomic Design** methodology.

---

## 1. Token Definitions

All design tokens are defined in `tailwind.config.ts` under `theme.extend`.

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `accent` | `#caf300` | Primary brand color (CTAs, highlights) |
| `accent-light` | `#d4ff00` | Lighter accent (backgrounds, avatars) |
| `accent-dark` | `#536600` | Dark accent (text on light, nav active) |
| `accent-darker` | `#171e00` | Darkest accent (text on accent bg) |
| `accent-muted` | `rgba(202, 243, 0, 0.2)` | Subtle accent (badge bg, gradients) |
| `dark` | `#191c1e` | Dark backgrounds (hero, footer, cards) |
| `dark-text` | `#e0e3e5` | Light text on dark backgrounds |
| `dark-muted` | `rgba(224, 227, 229, 0.6)` | Muted text on dark |
| `dark-subtle` | `rgba(224, 227, 229, 0.8)` | Subtle text on dark |
| `olive` | `#444932` | Body text on light backgrounds |
| `olive-dark` | `#3e4c00` | Darker body text |

### Typography

| Token | Font | Usage |
|-------|------|-------|
| `font-sans` | Inter | Body text, buttons, labels |
| `font-display` | Plus Jakarta Sans | Headings (h1-h5), logo |

### Spacing (Custom)

| Token | Value | Usage |
|-------|-------|-------|
| `18` | 4.5rem (72px) | Custom spacing |
| `88` | 22rem (352px) | Large containers |

### Border Radius (Custom)

| Token | Value | Usage |
|-------|-------|-------|
| `4xl` | 1.5rem (24px) | Feature cards |
| `5xl` | 2.5rem (40px) | CTA container |

---

## 2. Component Library

### Architecture: Atomic Design

```
src/components/
├── atoms/          → Indivisible UI elements
├── molecules/      → Simple atom compositions
├── organisms/      → Complex page sections
├── templates/      → Page layouts (no content)
└── pages/          → Templates with real data
```

### Component File Structure

```
src/components/{level}/{ComponentName}/
├── {ComponentName}.tsx   # Implementation with JSDoc + TypeScript interfaces
└── index.ts              # Re-export: export { ComponentName } from "./ComponentName"
```

### Available Atoms

| Component | Variants | Props |
|-----------|----------|-------|
| `Button` | primary, secondary, ghost, accent, outline-light, white | variant, size (sm/md/lg), disabled |
| `Badge` | accent, neutral, dark | variant |
| `Heading` | h1-h5 | level, color (dark/white/accent) |
| `Text` | xs, sm, base, lg | size, color (dark/muted/light/subtle/olive/accent-dark) |
| `Icon` | sm, md, lg | src, alt, size |
| `Avatar` | sm, md, lg | src, color, bordered, size |
| `Logo` | sm, md, lg | color (accent/accent-dark/white), size |

### Available Molecules

| Component | Description |
|-----------|-------------|
| `Card` | Generic card with title, description, action button |
| `FeatureCard` | Feature showcase with icon, title, description, action link |
| `BenefitItem` | Horizontal layout: icon + title + description |
| `FooterColumn` | Column with title and list of links |

### Available Organisms

| Component | Description |
|-----------|-------------|
| `Navbar` | Fixed top bar with blur, logo, nav links, user actions |
| `HeroSection` | Full-width hero with badge, title, CTAs, trust logos |
| `BentoGrid` | Feature grid with mixed card sizes and themes |
| `CommunitySection` | Split layout: image + benefits list |
| `CTASection` | Call-to-action with dark bg and blur decorations |
| `Footer` | Multi-column footer with logo, links, social icons |
| `Header` | Simple header (legacy) |

---

## 3. Frameworks & Libraries

| Category | Technology |
|----------|-----------|
| Framework | Next.js 14 (App Router) |
| UI Library | React 18 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 3.4 |
| Build | Next.js built-in (Webpack/Turbopack) |
| Linting | ESLint + eslint-config-next |
| Formatting | Prettier |

---

## 4. Asset Management

- Static assets: `public/assets/`
- IMPORTANT: If Figma MCP returns localhost URLs for images/SVGs, use them directly
- IMPORTANT: DO NOT install new icon packages — use assets from Figma payload
- IMPORTANT: DO NOT create placeholders if a source URL is provided
- Images referenced via `<img src={url} />` or Next.js `Image` component

---

## 5. Icon System

- Icons are rendered via the `Icon` atom component
- Icon sources are URLs (from Figma MCP or local `/public/assets/`)
- No icon library installed — all icons come from design assets
- Usage: `<Icon src="/assets/icon-name.svg" alt="Description" size="md" />`

---

## 6. Styling Approach

### Methodology

- **Tailwind CSS utility classes** exclusively
- No CSS Modules, no styled-components, no inline styles
- Global styles minimal: only Tailwind directives in `src/app/globals.css`

### Responsive Design

- Tailwind breakpoints: `sm:`, `md:`, `lg:`, `xl:`
- Mobile-first approach

### Key Patterns

```tsx
// Color usage — always use tokens, never hardcode hex
className="text-accent-dark bg-dark"

// Font usage
className="font-sans"     // Inter — body text
className="font-display"  // Plus Jakarta Sans — headings

// Border radius
className="rounded-4xl"   // 24px — cards
className="rounded-5xl"   // 40px — CTA containers
className="rounded-full"  // pills, avatars
```

---

## 7. Project Structure

```
/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout (fonts, metadata)
│   │   ├── page.tsx            # Landing page
│   │   └── globals.css         # Tailwind directives
│   └── components/
│       ├── atoms/              # Button, Badge, Heading, Text, Icon, Avatar, Logo
│       ├── molecules/          # FeatureCard, BenefitItem, FooterColumn, Card
│       ├── organisms/          # Navbar, HeroSection, BentoGrid, CommunitySection, CTASection, Footer
│       ├── templates/          # Page layouts
│       └── pages/              # Page instances
├── public/assets/              # Static assets (images, icons)
├── tailwind.config.ts          # Design tokens
├── CLAUDE.md                   # Figma MCP integration rules
└── package.json
```

---

## Figma MCP Integration Rules

### Required Flow (do not skip)

1. Run `get_design_context` first for the exact node(s)
2. If truncated, run `get_metadata` then re-fetch child nodes individually
3. Run `get_screenshot` for visual reference
4. Download assets from Figma MCP localhost URLs
5. Translate output to this project's Tailwind + Atomic Design conventions
6. Validate against Figma screenshot for 1:1 visual parity

### Implementation Rules

- Treat Figma MCP output (React + Tailwind) as design representation, not final code
- Map Figma colors to project tokens in `tailwind.config.ts`
- Reuse existing atoms/molecules before creating new components
- Place new components at the correct Atomic Design level
- All components must have TypeScript interfaces + JSDoc documentation
- Components only import from lower levels (atoms → molecules → organisms)
- Use path alias `@/components/atoms` for imports

### Naming Conventions

- Components: PascalCase (`FeatureCard`, `HeroSection`)
- Files: PascalCase matching component name
- Props interfaces: `{ComponentName}Props`
- Variant types: union types (`'primary' | 'secondary' | 'ghost'`)

---

## Critical Rules

- IMPORTANT: Never hardcode hex colors — always use Tailwind token classes
- IMPORTANT: Use `font-display` for headings, `font-sans` for body text
- IMPORTANT: All interactive elements must have aria-labels or accessible text
- IMPORTANT: Components only import from lower Atomic Design levels
- IMPORTANT: Each component folder has an `index.ts` re-export file
- IMPORTANT: Use localhost asset URLs from Figma MCP directly — no placeholders
