---
name: numberflow
description: Animate number transitions in React with @number-flow/react — fluid count-ups, live-updating stats, currency/percent readouts. Use when a number should visibly animate from one value to another (KPI tiles, counters, calculators, prices).
---

# NumberFlow (@number-flow/react)

Drop-in React component that smoothly animates between numeric values. Respects `prefers-reduced-motion`. Client-only (needs `"use client"`).

## Install
```bash
pnpm add @number-flow/react
```

## Basic usage
```tsx
"use client";
import NumberFlow from "@number-flow/react";

<NumberFlow value={value} />
```
`value` is a `number`. Whenever it changes, the digits roll to the new value.

## Formatting (Intl.NumberFormat options)
```tsx
<NumberFlow value={42705} format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }} />
<NumberFlow value={0.5} format={{ style: "percent", maximumFractionDigits: 1 }} />
<NumberFlow value={2_000_000_000} format={{ notation: "compact" }} /> {/* 2B */}
```
Also: `prefix` / `suffix` (strings framed around the number), `spinTiming` / `transformTiming` / `opacityTiming` (`EffectTiming`), `trend` (`1 | 0 | -1` to force roll direction), `willChange`.

## Count-up on scroll-into-view
NumberFlow animates on *value change*, so start at 0 and set the real value when visible:
```tsx
"use client";
import NumberFlow from "@number-flow/react";
import { useInView } from "framer-motion";
import { useRef } from "react";

function Stat({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "-60px" });
  return <span ref={ref}><NumberFlow value={seen ? target : 0} /></span>;
}
```
If `useInView` proves unreliable for above-the-fold elements, gate on a `getBoundingClientRect().top < innerHeight` check in a mount `useEffect` (same pattern as this repo's `Reveal` component).

## Gotchas
- **Non-numeric values** (e.g. `"2B+"`, `"$26–29"`, `"Real-time"`) can't animate — render those as plain text; only pass real numbers to NumberFlow.
- Split a value like `"2B+"` into `<NumberFlow value={2} />` + a plain `<span>B+</span>` suffix so the digit animates and the unit stays static.
- It's a client component — the file (or an ancestor) needs `"use client"`.
- Styling: it renders an inline-block `<span>`; size/weight/color via the parent's font styles (`tabular-nums` recommended for stable width).

## Related
Sibling packages exist for other frameworks (`@number-flow/vue`, `number-flow` vanilla). This repo uses React.
