# CODEBASE MEMORY
_Auto-generated. Update after every significant change._

## PROJECT
- **Name:** developer-portfolio (Manan Shah portfolio) — package name `react-vite-tailwind`
- **Type:** Single-page web app (portfolio), bundled to a single self-contained HTML file
- **Stack:** React 19.2 + TypeScript 5.9 + Vite 7.3 + Tailwind CSS v4 + Framer Motion 12 + Three.js/OGL (WebGL) + Lenis + Supabase
- **Package manager:** npm
- **Entry point:** `src/main.tsx` → `src/App.tsx`
- **Dev command:** `npm run dev` (Vite, http://localhost:5173)
- **Build command:** `npm run build` (emits a single inlined HTML file via `vite-plugin-singlefile`)
- **Test command:** none configured
- **Preview command:** `npm run preview`

## ARCHITECTURE
The app is a **single Windows 12 / Fluent OS portfolio** (the former multi-mode "lens" system was removed). `App.tsx` renders only `Win12OS` inside `ThemeProvider`. The Fluent-OS design tokens in `index.css` are scoped under `.mode-os` (Fluent Light) and `.dark.mode-os` (Fluent Dark); `index.html` hard-codes `class="mode-os"` on `<html>` so the OS palette resolves before React mounts, and `App.tsx` also re-asserts it via `useEffect`. `ThemeContext` owns the global light/dark toggle and layers/removes `.dark` on `<html>`. Win12 components (`src/win12/`) are self-contained, depending only on `ThemeContext`, the shared `data/projects.tsx` catalog, `framer-motion`, and `lucide-react`. Smooth scroll (Lenis) is desktop-only. The whole app builds to one inlined HTML file (no server, no router).

## FOLDER MAP
```
src/
  App.tsx              — renders ThemeProvider → Win12OS, asserts `.mode-os` on <html>
  main.tsx             — React root + Lenis smooth-scroll provider (desktop only)
  index.css            — ALL design tokens, glassmorphism, theme scoping, keyframes
  win12/               — the entire portfolio (Windows 12 / Fluent OS shell)
    Win12OS.tsx          — assembles topbar + background + sections + taskbar
    Win12Background.tsx  — ambient neural-grid canvas + perspective grid + orbs
    Win12Topbar.tsx / Win12Taskbar.tsx — Fluent OS chrome (nav, clock, status)
    Win12Hero.tsx        — terminal hero (typed, sessionStorage once-flag)
    Win12Sections.tsx    — About/Skills/Projects/Experience/Education/Contact
    win12Data.ts         — content + section config + socials
    useOsChrome.ts       — active-section observer, live clock, scroll helper
  contexts/            — ThemeContext.tsx (global light/dark)
  data/                — projects.tsx (shared project catalog, used by OsProjects)
  lib/                 — supabase.ts (contact form backend client; currently unused — OS contact uses mailto)
  utils/               — cn.ts (clsx + tailwind-merge)
  hooks/               — (empty; usePortfolioMode/useIsMobile/useGPUTier removed)
```
> NOTE: `index.css` still contains legacy `.mode-swe` / `.mode-quant` / `.mode-creative` token blocks. They're harmless dead CSS (no longer applied) and can be pruned later.
> UI POLISH (2026): The `.os-*` helper classes (`.os-glass`, `.os-card`, `.os-badge`, `.os-tag`, `.os-btn-primary/ghost`, `.os-input`, `.os-timeline-dot`, focus rings) consume tokens that are now defined in `.mode-os` / `.dark.mode-os`: `--secondary`, `--secondary-soft`, `--os-second-rgb`, `--accent-glow`, `--os-pulse`, `--os-elevated`, `--os-border-active`, `--os-glass-shadow`. Motion aliases `--dur-fast/base/slow/appear` and `--ease-os/decel/spring` live in the Fluent `:root` block. Before this, those tokens were undefined so card hovers/glass shadows/badges silently fell back to the legacy green/orange `:root` values or no-op'd. `.os-btn-primary` now uses `--accent-grad`; in-window `.scrollbar-thin` tracks `--color-accent`.
> PALETTE (2026): The OS palette was changed from purple+cyan to a **teal + amber "Atlas"** scheme. Light base `#E4EEEC` / ink `#0B2A27` / accent `#0B6E68`; dark base `#07140F` / ink `#EAFBF6` / accent `#2DD4C4`; secondary = warm amber `#F5A524`; aurora blobs teal/mint/amber. IMPORTANT: the live `--color-accent` is set by JS in `WindowManagerContext` (`ACCENT_COLORS[accentColor]`, default now `"teal"` → light `#0B6E68` / dark `#2DD4C4`), which overrides the CSS `--color-accent` on mount — change BOTH when retheming the accent. Accent swatch previews in `Win12Topbar` + `QuickSettingsPanel`, the Start-menu avatar gradient, the `Win12Window` mica radial tint, the `BootScreen` accents, and the `index.html` favicon were all aligned to teal.
> LAYOUT CONSTANTS (2026): Windows keep a constant 14px top margin + 14px gap above the taskbar. Snapped/maximized window height = `calc(100vh - 98px)` (`Win12Window`); the drag clamp keeps the title bar above the dock (`boundedY` max `vh - 128`); the snap **preview** in `Win12OS` (`top:14 / bottom:84` + matching left/width) now lands exactly where the window snaps. The Start menu, Quick Settings, and Notification flyouts are anchored just above the taskbar (`bottom-[84px]`, was `top-20`) and animate upward from it on desktop.

## PATTERNS & CONVENTIONS
- **Naming:** Components PascalCase files (`Hero.tsx`); hooks `useXxx`; utils camelCase.
- **Components:** Function components with hooks. Default export for top-level sections (`export default function Hero()`); named exports common in `creative/` and `quant/`.
- **Imports:** `@/` alias maps to `src/` (configured in `vite.config.ts`). Both `@/` and relative imports appear; SWE shell mostly relative, `ui/` uses `@/`.
- **State:** React Context only — `ThemeContext` (theme) and `usePortfolioMode` (mode). No Redux/Zustand despite README mention.
- **Styling:** Tailwind CSS v4 (`@import "tailwindcss"` + `@theme` block in `index.css`) combined with CSS custom-property design tokens. Colors are referenced via `var(--bg)`, `var(--fg)`, `var(--accent)`, etc. — never hard-coded hex in components when a token exists.
- **Theming:** light/dark via `.dark` class on `<html>`; mode via `.mode-swe|quant|creative` + `data-mode` / `data-quant-theme`. Tokens redefine per scope.
- **Animation:** Framer Motion for entrances/physics; WebGL/OGL for particle fields; CSS keyframes in `index.css` for ambient effects.
- **Data fetching:** Supabase JS client (`src/lib/supabase.ts`) — only used by the contact form to insert submissions.
- **Class merging:** use `cn()` from `@/utils/cn` (or `creative/lib/utils.ts`).
- **Fonts:** loaded via Google Fonts `<link>` in `index.html`; exposed as `--font-*` in the `@theme` block (Instrument Serif, Plus Jakarta Sans, JetBrains Mono, Space Grotesk, Inter).

## KEY FILES
| File | Role |
|------|------|
| `src/App.tsx` | Renders `ThemeProvider` → `Win12OS`; asserts `.mode-os` on `<html>` |
| `src/main.tsx` | React root + Lenis smooth scroll |
| `src/index.css` | Single source of truth for all design tokens, glass, theme scoping |
| `src/contexts/ThemeContext.tsx` | Global light/dark toggle, persisted to localStorage, toggles `.dark` |
| `src/win12/Win12OS.tsx` | Assembles the whole portfolio (topbar + background + sections + taskbar) |
| `src/win12/Win12Sections.tsx` | About / Skills / Projects / Experience / Education / Contact |
| `src/win12/Win12Hero.tsx` | Terminal-style hero |
| `src/win12/win12Data.ts` | Portfolio content (skills, experience, education, certs, socials) |
| `src/data/projects.tsx` | Shared project catalog (rendered by `OsProjects`) |
| `src/lib/supabase.ts` | Contact-form backend client (safe-fallback; currently unused) |
| `index.html` | Hard-codes `class="mode-os"` on `<html>` + Google Fonts links |
| `vite.config.ts` | Plugins (react, tailwind, singlefile) + `@` alias |

## ENVIRONMENT VARIABLES
| Variable | Purpose | Required |
|----------|---------|----------|
| `VITE_SUPABASE_URL` | Supabase project URL for contact-form inserts | no (form degrades gracefully) |
| `VITE_SUPABASE_ANON_KEY` | Supabase publishable anon key | no (form degrades gracefully) |

## DEPENDENCIES — CRITICAL ONES ONLY
| Package | Why it's used |
|---------|--------------|
| `framer-motion` | All entrance/hover/physics animation |
| `three` / `@react-three/fiber` / `drei` / `postprocessing` | 3D + WebGL effects |
| `ogl` | Lightweight WebGL particle field (`Particles.tsx`) |
| `lenis` | Desktop smooth/momentum scrolling |
| `@supabase/supabase-js` | Contact form persistence |
| `lucide-react` | Icon set (dock, nav, cards) |
| `clsx` + `tailwind-merge` | `cn()` class composition |
| `detect-gpu` | GPU tiering to scale down heavy effects (`useGPUTier`) |
| `tailwindcss` v4 + `@tailwindcss/vite` | Styling engine (config-in-CSS) |
| `vite-plugin-singlefile` | Inlines build into one HTML file |

## DO NOTs — NEVER VIOLATE THESE
- Never hard-code colors in components when a CSS token exists — use `var(--bg)`, `var(--accent)`, etc., so light/dark/mode scoping keeps working.
- Never assume Next.js. This is **Vite + React SPA** — no App Router, no server components, no `next/font`, no `next-themes`. Use the existing `ThemeContext` instead.
- Never break the `prefers-reduced-motion` guards in `index.css` and the Win12 components (terminal typing, neural canvas, scroll reveals all honor it).
- Never commit real secrets; `.env` holds Supabase keys (publishable anon key only).
- Never remove `class="mode-os"` from `<html>` in `index.html` (or the `useEffect` in `App.tsx`) — without it the Fluent-OS tokens don't resolve and the UI loses all color.
- Never add a state library — stick to React Context to match existing patterns.

## GOTCHAS
- **One portfolio, one lens.** The multi-mode system (swe/quant/creative + gateway/switcher/transition) was removed. The entire site is now `src/win12/`. There is no `usePortfolioMode`, `PortfolioShell`, `ModeGateway`, etc.
- **OS tokens are scoped under `.mode-os` / `.dark.mode-os`.** That class is set in `index.html` and re-asserted in `App.tsx`. `ThemeContext` only toggles `.dark` on top of it.
- **`lucide-react` here is v1.16.0 and has NO brand icons** (`Github`, `Linkedin`, `Dribbble` are not exported). Use inline SVGs for social icons (see `Win12Topbar.tsx` / `Win12Sections.tsx`). `AppWindow`, `Send`, `Sun`, `Moon`, `ArrowRight`, `Download` etc. do exist.
- `index.css` still has dead `.mode-swe` / `.mode-quant` / `.mode-creative` token blocks — safe to ignore or prune.
- Build output is a **single inlined HTML file** (`vite-plugin-singlefile`) — keep assets inline-friendly; very large binaries bloat the bundle.
- Lenis smooth scroll is **disabled on touch devices** on purpose; don't re-enable globally.
- `supabase.ts` returns a **dummy client** when env vars are missing so the app never crashes. It is currently unused (the OS contact form composes a `mailto:` instead).
- README claims Zustand + Next.js for some projects; the portfolio app itself uses neither. Trust this file over the README for the app's own stack.
- Fonts come from a Google Fonts `<link>` in `index.html`, not from npm — add new font families there and in the `@theme` block.

## OPEN TASKS
- The portfolio is now a single Windows 12 / Fluent OS experience (`src/win12/`). Possible follow-ups: featured-project spanning card with screenshot mockups, a mobile drawer nav for the OS topbar, and wiring the OS contact form to Supabase (currently composes a `mailto:`). Optionally prune the dead `.mode-swe/.mode-quant/.mode-creative` CSS in `index.css`.
