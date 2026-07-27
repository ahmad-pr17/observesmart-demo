---
name: lucide
description: Use the lucide-react icon library — 1000+ consistent, tree-shakeable SVG icons. Use when adding or replacing UI icons in a React/Next.js app; icons inherit currentColor and size via className.
---

# lucide-react

Large, consistent open-source icon set as individual React components. Tree-shakeable (only imported icons ship). Icons stroke with `currentColor` and default to 24×24 / `strokeWidth={2}`.

## Install
```bash
pnpm add lucide-react
```

## Usage
```tsx
import { ShieldCheck, ArrowRight } from "lucide-react";

<ShieldCheck className="h-5 w-5 text-blue" />
<ArrowRight strokeWidth={1.75} className="h-4 w-4" />
```
- **Color:** icons use `currentColor` → set with a `text-*` class.
- **Size:** either the `size` prop (`size={20}`) OR a `className` with `h-*/w-*` (Tailwind CSS width/height overrides the SVG's width/height attributes). Prefer className for consistency with the rest of the UI.
- **Weight:** `strokeWidth` prop (default 2). `absoluteStrokeWidth` keeps stroke visually constant across sizes.
- **Accessibility:** decorative icons — pass `aria-hidden`. Meaningful icons — pass `aria-label` and drop `aria-hidden`.

## Central-mapping pattern (recommended for this repo)
Keep one `Icon` wrapper so call sites use stable names and swapping an icon is one line. This repo's `src/components/Icon.tsx` maps its `IconName` union → lucide components:
```tsx
import type { LucideProps } from "lucide-react";
import { Clock, ShieldCheck, Radio, Bell, Flag /* … */ } from "lucide-react";

const MAP = { clock: Clock, shieldCheck: ShieldCheck, signal: Radio, bell: Bell, flag: Flag /* … */ } as const;
export type IconName = keyof typeof MAP;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const C = MAP[name];
  return <C aria-hidden {...props} />;
}
// call sites unchanged: <Icon name="shieldCheck" className="h-5 w-5 text-blue" />
```

## Finding the right name
Icon names are PascalCase (`ArrowRight`, `HeartPulse`, `BedDouble`). Browse at lucide.dev/icons. If an import doesn't exist, the build errors with the missing export — pick the nearest real name (e.g. `Signal`/`Radio`/`RadioTower` for a proximity/signal glyph, `Footprints` for wandering/elopement, `Brain` for memory care, `Droplet` for waterproof, `Waves` for recovery).

## Gotchas
- **Version drift:** some icons are renamed/added across releases. Don't assume an exact name — verify against the installed version (grep the package's export map) or let the compiler flag a bad import, then fix.
- Don't import the whole library (`import * as Icons`) — that defeats tree-shaking; import named icons.
- lucide has no fill variants; it's stroke-only. For a filled look, wrap in a colored background chip (as this repo's icon badges do).
