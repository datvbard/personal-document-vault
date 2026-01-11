# Personal Document Vault - Codebase Summary

## Phase 1: Project Setup

Project initialized with modern Next.js 16 stack for secure document storage application.

## Tech Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| Framework | Next.js | 16.1.1 |
| UI Library | React | 19.2.3 |
| Styling | Tailwind CSS | 4.1.18 |
| Components | shadcn/ui | Latest |
| Font | Geist (Sans/Mono) | 1.5.1 |
| Animation | Framer Motion | 12.25.0 |
| Icons | Lucide React | 0.562.0 |
| Language | TypeScript | 5.9.3 |

## Project Structure

```
demo7/
├── app/
│   ├── layout.tsx          # Root layout (Geist fonts, dark mode)
│   ├── page.tsx            # Home page
│   └── globals.css         # Global Tailwind styles & theme
├── components/
│   └── ui/
│       └── button.tsx      # shadcn Button component
├── lib/
│   └── utils.ts            # cn() utility (clsx + tailwind-merge)
├── tailwind.config.ts      # Tailwind configuration
├── next.config.ts          # Next.js configuration
├── tsconfig.json           # TypeScript configuration
├── eslint.config.mjs       # ESLint rules
├── postcss.config.mjs      # PostCSS configuration
└── package.json            # Dependencies & scripts
```

## Key Files

### app/layout.tsx
- Root layout wrapper
- Geist Sans & Mono fonts loaded
- Dark mode enabled by default
- HTML lang="en"

### app/page.tsx
- Home page component
- Displays project title and "Get Started" button
- Flexbox centered layout

### lib/utils.ts
- `cn()` utility function for merging Tailwind classes
- Combines clsx + tailwind-merge for safe class composition

### components/ui/button.tsx
- shadcn Button component with CVA variants
- Supports: default, destructive, outline, secondary, ghost, link
- Sizes: default, sm, lg, icon
- Built with Radix UI Slot for composition

## Configuration Highlights

- **Dark Mode**: Class-based dark mode via Tailwind
- **Font Variables**: CSS custom properties for Geist fonts
- **PostCSS**: Configured with Tailwind and Autoprefixer
- **ESLint**: Next.js config + React hooks rules
- **TypeScript**: Strict mode enabled

## Development Scripts

```bash
npm run dev     # Start dev server (http://localhost:3000)
npm run build   # Production build
npm start       # Run production server
npm run lint    # ESLint check
```

## Phase 2: Theme & Design System

Complete implementation of dark theme with blue/cyan gradient palette using OKLCH colors and custom utility classes.

### Theme Architecture

**Color System**: OKLCH color space for perceptually uniform colors
- **Base**: Slate-950 background (#129 lightness), Slate-50 foreground
- **Primary**: Sky-500 (#685 lightness, 237° hue) - main accent
- **Secondary/Muted**: Slate-800 (#279 lightness)
- **Accent**: Cyan/Teal gradient derived from vault color
- **Charts**: 5-color gradient palette for data visualization

### Custom Utility Classes

| Class | Purpose | Example |
|-------|---------|---------|
| `.gradient-text` | Sky→Cyan→Teal gradient text for headings | Hero titles, badges |
| `.gradient-border` | Gradient border effect via pseudo-element | Card borders, frames |
| `.glow-sky` | Box-shadow glow with sky color (opacity 0.3) | Button highlights |
| `.glow-cyan` | Box-shadow glow with cyan color (opacity 0.3) | Interactive elements |
| `.glow-teal` | Box-shadow glow with teal color (opacity 0.3) | Secondary accents |
| `.glow-animated` | Pulsing glow animation (2s ease-in-out) | Animated components |
| `.glass` | Glassmorphism: 50% opacity + 24px blur + slate border | Card backgrounds |

### Vault Color Palette (Tailwind Extended)

Custom `vault` color scale (Teal-based):
```
vault-50: #f0fdfa   vault-500: #14b8a6
vault-100: #ccfbf1  vault-600: #0d9488
vault-200: #99f6e4  vault-700: #0f766e
vault-300: #5eead4  vault-800: #115e59
vault-400: #2dd4bf  vault-900: #134e4a
                    vault-950: #042f2e
```

### Tailwind Configuration Extensions

**Animations**:
- `shimmer`: Loading effect (2s linear)
- `glow`: Glow pulse (2s ease-in-out)
- `fade-in`: Opacity transition (0.5s ease-out)
- `slide-up`: Transform + opacity (0.5s ease-out)

**Background Images**:
- `gradient-primary`: Sky→Cyan→Teal linear gradient
- `gradient-radial`: Radial gradient support
- `gradient-conic`: Conic gradient for loaders

**Box Shadows**:
- `glow-sky`, `glow-cyan`, `glow-teal`: Pre-configured glow shadows

### Components Introduced

**GradientText** (`components/ui/gradient-text.tsx`)
- Polymorphic component (span|h1|h2|h3|h4|p)
- Accepts `as` prop for semantic HTML
- Applies `.gradient-text` utility class
- Supports custom `className` merge via `cn()`

### Global Styles

**CSS Variables** (`:root`):
- Radius scale: `sm|md|lg|xl|2xl|3xl|4xl`
- Color tokens: background, foreground, card, primary, secondary, accent, destructive, border, input, ring, chart-1-5, sidebar-*
- Dark mode overrides all colors with OKLCH dark palette

**Dark Mode** (`.dark` selector):
- Class-based toggle via Tailwind
- OKLCH values optimized for dark UI (low lightness, controlled chroma)
- Sidebar variant colors for navigation UI

### Home Page Demo

`app/page.tsx` showcases design system:
- Hero section with gradient text heading
- 3-card grid demonstrating utility classes:
  - Sky glow with animation
  - Gradient border effect
  - Teal glow static
- Button variants with glow effects
- Color palette preview (Sky, Cyan, Teal, Vault)

---

## Initial State (Phase 1)

- Home page with minimal UI
- Single Button component from shadcn/ui
- Ready for feature implementation in Phase 2
- No backend/API routes yet
- No database configured

## Dependencies Notes

- `@radix-ui/react-slot`: For component composition (button asChild prop)
- `class-variance-authority`: CVA for variant management
- `tailwind-merge`: Prevents Tailwind class conflicts
- `tailwindcss-animate`: Animation utilities
- No database driver (PostgreSQL/MongoDB) yet

---

## Phase 3: Layout Components

Complete implementation of responsive layout structure with sidebar, header, and app shell with accessibility features.

### Layout Architecture

**AppShell** (`components/layout/app-shell.tsx`)
- Main application wrapper managing sidebar/header/content
- Client component with state for sidebar collapse toggle
- Responsive layout: full width on mobile, sidebar + content on desktop
- Smooth transitions (300ms) on sidebar collapse
- Dark background with proper spacing

**Sidebar** (`components/layout/sidebar.tsx`)
- Collapsible navigation sidebar (desktop only)
- Responsive widths: w-64 (expanded), w-16 (collapsed)
- Navigation items: Dashboard, All Files, Folders, Tags
- Active route highlighting via `usePathname()`
- Icons from Lucide React with smooth transitions
- ScrollArea for long navigation lists
- Accessibility: `aria-label`, `aria-current="page"` for active link
- Glass effect background with border

**Header** (`components/layout/header.tsx`)
- Sticky top header with glass background
- Menu button for mobile sidebar toggle
- Search command trigger with ⌘K shortcut indicator
- Responsive: full search bar on desktop (sm+), icon-only on mobile
- Accessibility: `aria-label` for buttons

**SearchCommand** (`components/layout/search-command.tsx`)
- Command palette dialog (via shadcn Command component)
- ⌘K / Ctrl+K keyboard shortcut to open
- Mock search results: Recent Files, Folders, Tags groups
- CommandDialog, CommandInput, CommandList, CommandGroup, CommandItem
- Supports keyboard navigation and filtering

### Dashboard Pages

**Dashboard Layout** (`app/dashboard/layout.tsx`)
- Wraps dashboard routes with AppShell
- Provides consistent navigation structure across all dashboard pages

**Dashboard Page** (`app/dashboard/page.tsx`)
- Welcome message with gradient text
- Stats grid (4 columns on lg, 2 on md, 1 on mobile)
- Icons: FileText, Folder, Tag, Clock
- Mock data: Total Files (128), Folders (12), Tags (8), Recent (24)
- Glass cards with glow effects (primary by default, cyan on hover)
- Placeholder for Phase 4 file grid

### New shadcn/ui Components

| Component | Path | Purpose |
|-----------|------|---------|
| command | `components/ui/command.tsx` | Command palette/search dialog |
| scroll-area | `components/ui/scroll-area.tsx` | Scrollable content with styling |
| separator | `components/ui/separator.tsx` | Divider line component |
| dialog | `components/ui/dialog.tsx` | Modal dialog base |
| tooltip | `components/ui/tooltip.tsx` | Hover tooltips |

### Accessibility Improvements

- Semantic nav with `aria-label="Main navigation"`
- Active link marked with `aria-current="page"`
- All buttons have descriptive `aria-label` attributes
- Keyboard navigation support (⌘K for search)
- Proper heading hierarchy
- Color contrast meets WCAG AA standards

### Project Structure Update

```
demo7/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── dashboard/
│       ├── layout.tsx        # Dashboard layout wrapper (NEW)
│       └── page.tsx          # Dashboard home page (NEW)
├── components/
│   ├── layout/               # NEW
│   │   ├── app-shell.tsx     # Main layout wrapper
│   │   ├── sidebar.tsx       # Navigation sidebar
│   │   ├── header.tsx        # Top header with search
│   │   └── search-command.tsx # Command palette
│   └── ui/
│       ├── button.tsx
│       ├── gradient-text.tsx
│       ├── command.tsx       # NEW
│       ├── dialog.tsx        # NEW
│       ├── scroll-area.tsx   # NEW
│       ├── separator.tsx     # NEW
│       └── tooltip.tsx       # NEW
├── lib/
│   └── utils.ts
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

**Last Updated**: 2026-01-11
**Phase**: 3 - Layout Components
