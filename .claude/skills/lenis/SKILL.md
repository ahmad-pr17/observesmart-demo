---
name: lenis
description: Add smooth scrolling and scroll-linked motion to a React/Next.js app with Lenis. Use when the site should have buttery inertial scrolling, or when driving scroll-progress animations. Pairs with Framer Motion / GSAP.
---

# Lenis (smooth scroll)

Lightweight smooth-scroll library. In React use the `lenis/react` entry (`ReactLenis` provider + `useLenis` hook). Respect `prefers-reduced-motion` (disable there).

## Install
```bash
pnpm add lenis
```

## Next.js App Router setup
Lenis touches the `window`, so the provider must live in a **client** component. Wrap the app once, near the root.

```tsx
// src/components/SmoothScroll.tsx
"use client";
import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}
```
```tsx
// src/app/layout.tsx  (RootLayout stays a Server Component)
import { SmoothScroll } from "@/components/SmoothScroll";
// ...
<body>
  <SmoothScroll>{/* Nav, main, Footer */}</SmoothScroll>
</body>
```
`root` makes Lenis hijack the document scroll (what you want for a page). Without `root` it scrolls a wrapper element instead.

## Recommended CSS
Import the stylesheet once (e.g. in `globals.css` or the layout):
```css
@import "lenis/dist/lenis.css";
```
It sets the `html.lenis` height/scroll-behavior rules Lenis needs. If you don't import it, add them manually:
```css
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }
.lenis.lenis-stopped { overflow: clip; }
```

## Reduced motion
```tsx
options={{ lerp: 0.1, smoothWheel: true, syncTouch: false }}
```
Lenis honors `prefers-reduced-motion` by default (falls back to native scroll). To be explicit, gate the provider: if `window.matchMedia('(prefers-reduced-motion: reduce)').matches`, render children without `ReactLenis`.

## Reacting to scroll
```tsx
"use client";
import { useLenis } from "lenis/react";
const lenis = useLenis(({ scroll, progress }) => {
  // called every frame with scroll position + progress
});
// Programmatic scroll (anchor links):
lenis?.scrollTo("#section", { offset: -88 });
```

## Gotchas
- **Anchor links / `scroll-margin-top`:** with `root` Lenis, in-page `#hash` links still work, but if you have a sticky header, either keep CSS `scroll-margin-top` on targets or use `lenis.scrollTo(target, { offset })`.
- **Framer Motion `useScroll`** works alongside Lenis (both read `window` scroll) — no extra wiring needed.
- Don't also set `html { scroll-behavior: smooth }` — it fights Lenis; the Lenis CSS sets it to `auto`.
- Keep the provider high in the tree and mount it once; multiple `root` Lenis instances conflict.
