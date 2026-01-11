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

## Initial State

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

**Last Updated**: 2026-01-11
**Phase**: 1 - Project Setup
