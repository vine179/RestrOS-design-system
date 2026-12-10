# RESTROS Design System

A separate, runnable project that holds the visual language of the RESTROS app:
tokens, components, patterns and the rules that keep screens consistent.

```
design-system/
  index.html
  package.json
  tsconfig.json
  vite.config.ts
  DESIGN.md
  src/
    main.tsx
    App.tsx            # shell + section navigation + light/dark switch
    styles.css         # the token file (same file as the app's src/index.css)
    components/
      Logo.tsx         # wordmark with icosahedron "O"
      ui.tsx           # Card, Panel, Btn, Input, Badge, Modal, Drawer, ...
    lib/
      utils.ts         # cn, avatarTone, initials, money, date helpers
    sections/
      Doc.tsx          # small doc layout helpers
      Foundations.tsx  # brand, colour, typography, radius, spacing, elevation, motion
      Components.tsx   # live component gallery
      Patterns.tsx     # page frame, stat cards, list panels, split layout, rules
```

## Run it

```bash
cd design-system
npm install
npm run dev        # http://localhost:3000
npm run build      # type-check + production build
```

The project is independent from the app. It has its own `package.json` and
lockfile, so it can be published as a component library preview or a reference
site.

## Foundations

### Colour

Light is the default. The app sets `data-theme="dark"` on `<html>` for the dark
theme; the design system does the same.

**Surfaces**

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--bg` | `#efeef2` | `#232325` | Page |
| `--panel` | `#ffffff` | `#141416` | Cards, panels, overlays |
| `--panel-2` | `#f6f6f8` | `#1c1c1f` | Inputs, soft buttons, inset rows |
| `--panel-3` | `#fbfbfc` | `#191a1c` | Quiet inset areas |
| `--border` | `#e7e6ec` | `#2b2b2f` | Default border |
| `--border-strong` | `#dcdae2` | `#3a3a40` | Outline buttons, popovers |

**Text**

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--text` | `#121216` | `#f4f4f6` | Primary text |
| `--text-soft` | `#3d3d45` | `#d2d2d8` | Secondary text, nav items |
| `--muted` | `#8b8b95` | `#8e8e97` | Hints, metadata |
| `--muted-2` | `#adadb6` | `#6b6b74` | Faint labels, eyebrows |

**Accent and state**

| Token | Light | Dark | Meaning |
| --- | --- | --- | --- |
| `--accent` | `#6c4cf5` | `#7d5bff` | Selection, focus, main action |
| `--accent-soft` | `#ede8ff` | `#241f3d` | Accent tint surface |
| `--accent-text` | `#5b3ce0` | `#b9a8ff` | Accent text on tint |
| `--success` | `#1c9e6b` | `#4ad29a` | Paid, free, done |
| `--warn` | `#b7791f` | `#e9b866` | Pending, waiting, low |
| `--danger` | `#d0453f` | `#f0706b` | Problem, overdue |
| `--edge-free` | `#1fa35c` | `#00ff26` | Table is free |
| `--edge-occupied` | `#e8721f` | `#ff7700` | Table is occupied |
| `--edge-reserved` | `#7c3aed` | `#7c5cff` | Table is reserved |
| `--edge-cleaning` | `#9d9da8` | `rgba(255,255,255,.36)` | Table needs cleaning |

Colour carries meaning. Green is free or paid, amber is waiting, red is a
problem, purple is reserved or selected. Do not use accent colours as
decoration.

### Typography

Fonts load from Google Fonts:

- `--font-sans`: Inter, 400/500/600/700
- `--font-display`: Space Grotesk, 500/600/700

| Role | Size | Weight / tracking | Example use |
| --- | --- | --- | --- |
| Display | 18–19 px | 600, `-0.01em` | Modal and drawer titles |
| Body | 13–13.5 px | 400/500 | Copy, table cells, controls |
| Small | 12–12.5 px | 400 | Hints, descriptions |
| Micro | 10.5–11 px | 500/600 | Table heads, badges, eyebrows |
| Eyebrow | 10 px | 600, `0.18em` uppercase | Navigation group labels |
| Panel title | 12 px | 500, `0.13em` uppercase | Card headers |

No text is smaller than 10px. Metadata is 10.5px or larger.

### Space, radius, elevation

- Spacing is a 4px grid. Gaps between cards are **8px**. Card padding is 20–24px.
- Radius stops at **8px**: `sm` 4, `md` 6, `lg`/`xl`/`2xl` 8. Pills use 999px.
- Surfaces are **flat**: border, no shadow.
- Shadow is a signal that a layer floats: modal, drawer, popover only.

### Motion

| Name | Use | Spec |
| --- | --- | --- |
| `fadeUp` | Page enter | 280 ms, `cubic-bezier(.22,1,.36,1)` |
| `pop` | Popover, modal | 180 ms, ease-out |
| `toastIn` | Toasts | 200 ms, ease-out |
| `slideInRight` | Drawer | 260 ms, `cubic-bezier(.22,1,.36,1)` |
| `fadeIn` | Backdrop | 200 ms, ease-out |

`prefers-reduced-motion: reduce` cuts every animation to 0.001 ms.

## Components

All live in `src/components/ui.tsx` and use the same exports as the app:

| Component | Notes |
| --- | --- |
| `Card` | Flat surface with border and 8px radius |
| `Panel` | Card with header, subtitle, action |
| `Btn` | Variants `accent`, `primary`, `soft`, `outline`, `ghost`, `danger`; sizes `xs`, `sm`, `md` |
| `IconBtn` | Round icon button with an `active` state |
| `Input`, `Textarea`, `Select`, `Field`, `SearchInput` | 40px fields, 12px radius |
| `Toggle`, `Segmented`, `CheckMark` | Selection controls |
| `Badge` | Tones `neutral`, `success`, `warn`, `danger`, `accent`; optional dot |
| `Avatar` | Initials with a name-hashed pastel tone |
| `EmptyState` | Icon, title, description, one action |
| `Progress` | 1.5px track, tone by state |
| `Modal` | 560px default, portal, escape + body scroll lock |
| `Drawer` | 420px default, right side, portal |
| `Popover` | 320px default, closes on outside click and escape |
| `MenuItem`, `TableShell`, `TH`, `TD` | Menus and tables |

`Logo` is separate: the supplied wordmark with the icosahedron "O" drawn in
three stroke paths. It inherits `currentColor`, so a theme switch needs no extra
asset.

## Patterns

- **Page frame**: 1500px max width, 24–32px side padding, actions at the top
  right. No page title — the active navigation item names the page.
- **Stat cards**: one number, a 12px label, one delta badge. 8px gaps.
- **List panels**: caps title, optional subtitle, one action. Rows share the
  same padding.
- **Split layout**: wide column for charts and tables, narrow column for
  summaries.
- **Scope**: every tab, filter and total applies to the active location only.

## Using the tokens in another project

Copy `src/styles.css` and import it once, then use the CSS variables. The
Tailwind `@theme` block sets the font families and radius scale, so utilities
such as `rounded-lg` and `font-display` match this system.
