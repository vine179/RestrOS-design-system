# RESTROS Design System

The visual language of the RESTROS app: colour tokens, typography, radius, spacing, motion, React components and page patterns.

This is a standalone Vite + React + Tailwind 4 project. It has its own `package.json`.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # type-check + production build
```

## What is inside

```
src/
  main.tsx
  App.tsx            # shell, section navigation, light/dark switch
  styles.css         # the token file (same file as the app's src/index.css)
  components/
    Logo.tsx         # wordmark with icosahedron "O"
    ui.tsx           # Card, Panel, Btn, Input, Badge, Modal, Drawer, ...
  lib/
    utils.ts         # cn, avatarTone, initials, money, date helpers
  sections/
    Doc.tsx          # doc layout helpers
    Foundations.tsx  # brand, colour, typography, radius, spacing, elevation, motion
    Components.tsx   # live component gallery
    Patterns.tsx     # page frame, stat cards, list panels, split layout, rules
```

The live site shows three sections: Foundations, Components and Patterns.

## Rules

- Radius stops at 8px. Pills use 999px.
- Surfaces are flat: border, no shadow. Shadows only on layers that float (modal, drawer, popover).
- Gap between cards is 8px.
- No page titles. The active navigation item names the page.
- Colour carries meaning: green = free or paid, amber = waiting, red = problem, purple = reserved or selected.
- Every tab, filter and total applies to the active location only.

Full token tables, component list and pattern rules: [DESIGN.md](DESIGN.md).

## Use the tokens in another project

Copy `src/styles.css` and import it once, then use the CSS variables. The Tailwind `@theme` block sets the font families and the radius scale, so utilities such as `rounded-lg` and `font-display` match this system.
