# Wompi Design System — Figma MCP Integration Rules

## Project Stack

| Category | Technology |
|----------|-----------|
| Framework | Next.js 14 (App Router) |
| UI | React 18 + TypeScript (strict) |
| Styling | Tailwind CSS 3.4 |
| Architecture | Atomic Design |
| Fonts | Inter (body) + Plus Jakarta Sans (headings) |
| Path Alias | `@/*` → `./src/*` |

---

## Design Tokens (`tailwind.config.ts`)

### Colors

```
accent:        #caf300     — Primary brand (CTAs, highlights)
accent-light:  #d4ff00     — Light accent (icon backgrounds)
accent-dark:   #536600     — Dark accent (active nav, text on light)
accent-darker: #171e00     — Darkest (text on accent backgrounds)
accent-muted:  rgba(202,243,0,0.2) — Subtle (badge bg, gradients)

dark:          #191c1e     — Dark backgrounds
dark-text:     #e0e3e5     — Light text on dark
dark-muted:    rgba(224,227,229,0.6) — Muted text on dark
dark-subtle:   rgba(224,227,229,0.8) — Subtle text on dark

olive:         #444932     — Body text on light
olive-dark:    #3e4c00     — Darker body text
```

### Typography

```
font-sans:     Inter                    — Body, buttons, labels
font-display:  Plus Jakarta Sans        — Headings (h1-h5), logo
```

### Border Radius

```
rounded-4xl:   1.5rem (24px) — Feature cards
rounded-5xl:   2.5rem (40px) — CTA containers
rounded-full:  pills, avatars
```

---

## Component Architecture

```
src/components/
├── atoms/       → Button, Badge, Heading, Text, Icon, Avatar, Logo
├── molecules/   → FeatureCard, BenefitItem, FooterColumn, Card
├── organisms/   → Navbar, HeroSection, BentoGrid, CommunitySection, CTASection, Footer
├── templates/   → Page layouts (no content)
└── pages/       → Templates with real data
```

### File Structure per Component

```
{ComponentName}/
├── {ComponentName}.tsx   # Implementation (TypeScript + JSDoc)
└── index.ts              # Re-export
```

### Composition Rules

- IMPORTANT: Components only import from LOWER levels (atoms → molecules → organisms)
- IMPORTANT: Each level has a barrel `index.ts`
- Import pattern: `import { Button } from "@/components/atoms"`

---

## Figma MCP Integration Flow

### Required Steps (do not skip)

1. `get_design_context(fileKey, nodeId)` — structured design data
2. If truncated → `get_metadata` first, then fetch child nodes
3. `get_screenshot(fileKey, nodeId)` — visual reference
4. Download assets from Figma MCP localhost URLs
5. Translate to Tailwind + Atomic Design conventions
6. Validate against screenshot for 1:1 parity

### Translation Rules

- Treat Figma output as design representation, NOT final code
- Map Figma colors → project tokens (`tailwind.config.ts`)
- Reuse existing components before creating new ones
- Place new components at correct Atomic Design level
- All components: TypeScript interfaces + JSDoc + `@example`

---

## Asset Handling

- IMPORTANT: Use Figma MCP localhost URLs directly
- IMPORTANT: DO NOT install new icon packages
- IMPORTANT: DO NOT create placeholders if a URL is provided
- Store persistent assets in `public/assets/`
- Use `Icon` atom for all icon rendering

---

## Code Quality Standards

- Exported components must have JSDoc with `@example`
- Props as exported TypeScript interfaces
- Variant props: union types (`'primary' | 'secondary' | 'ghost'`)
- Size props: union types (`'sm' | 'md' | 'lg'`)
- Include focus states + keyboard navigation
- Semantic HTML + ARIA roles/labels
- Never hardcode colors — always use Tailwind tokens
