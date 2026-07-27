---
name: embla
description: Build accessible, lightweight carousels/sliders in React with Embla Carousel. Use for testimonial rotators, logo strips, image galleries, or any horizontally-scrolling set of slides with optional autoplay, dots, and prev/next controls.
---

# Embla Carousel (embla-carousel-react)

Unstyled, dependency-free carousel. You own the markup and CSS; Embla handles dragging, snapping, and the API. Client-only.

## Install
```bash
pnpm add embla-carousel-react
# optional plugins:
pnpm add embla-carousel-autoplay
```

## Minimal carousel
```tsx
"use client";
import useEmblaCarousel from "embla-carousel-react";

export function Carousel({ slides }: { slides: React.ReactNode[] }) {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "center" });
  return (
    <div className="overflow-hidden" ref={emblaRef}>
      <div className="flex">
        {slides.map((s, i) => (
          <div key={i} className="min-w-0 flex-[0_0_100%]">{s}</div>
        ))}
      </div>
    </div>
  );
}
```
**Required CSS shape:** viewport = `overflow-hidden`; container = flex row; each slide = `flex: 0 0 <size>` and `min-width: 0`. With Tailwind: viewport `overflow-hidden`, container `flex`, slide `min-w-0 flex-[0_0_100%]` (one-per-view) or `flex-[0_0_80%]` (peek).

## Controls (prev/next + dots)
`useEmblaCarousel` returns `[ref, api]`. The api is `undefined` on first render — guard it.
```tsx
const [emblaRef, embla] = useEmblaCarousel({ loop: true });
const [selected, setSelected] = useState(0);
const [count, setCount] = useState(0);

useEffect(() => {
  if (!embla) return;
  const onSelect = () => setSelected(embla.selectedScrollSnap());
  setCount(embla.scrollSnapList().length);
  onSelect();
  embla.on("select", onSelect).on("reInit", onSelect);
  return () => { embla.off("select", onSelect); };
}, [embla]);

// buttons:
<button onClick={() => embla?.scrollPrev()}>Prev</button>
<button onClick={() => embla?.scrollNext()}>Next</button>
// dots:
{Array.from({ length: count }).map((_, i) => (
  <button key={i} aria-current={i === selected} onClick={() => embla?.scrollTo(i)} />
))}
```

## Autoplay (plugin)
```tsx
import Autoplay from "embla-carousel-autoplay";
const [emblaRef] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 5000, stopOnInteraction: false })]);
```
Respect reduced motion: don't pass the Autoplay plugin when `matchMedia('(prefers-reduced-motion: reduce)').matches`.

## Options worth knowing
`loop`, `align` (`start|center|end`), `slidesToScroll`, `dragFree`, `containScroll` (`trimSnaps` to avoid empty leading/trailing space), `duration` (snap animation).

## Gotchas
- **`api` is possibly `undefined`** on the first render — always `embla?.` or guard in effects.
- Slides need `min-w-0` or long content forces them wider than the flex basis.
- SSR/Next: it's a client component; the ref attaches after hydration — fine, just mark `"use client"`.
- Accessibility: add `aria-label` to the region and label the dot buttons ("Go to slide N"); Embla itself doesn't inject ARIA.
