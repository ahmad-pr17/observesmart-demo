"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";

type Slide =
  | { kind: "quote"; text: string; who: string }
  | { kind: "stat"; fig: string; text: string; who: string };

const SLIDES: Slide[] = [
  {
    kind: "quote",
    text: "Rogers has seen a 50% reduction of inpatient incidents since implementation.",
    who: "Adam El-Ali · VP, Clinical Technology Systems · Rogers Behavioral Health",
  },
  {
    kind: "stat",
    fig: "50%",
    text: "fewer orders for 1:1 observation — roughly $26–29 net savings per patient day.",
    who: "Beacon Behavioral Health",
  },
  {
    kind: "stat",
    fig: "100%",
    text: "compliance with patient safety checks after implementation.",
    who: "Houston Methodist",
  },
];

export function Testimonials() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "center" });
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setSelected(embla.selectedScrollSnap());
    onSelect();
    embla.on("select", onSelect).on("reInit", onSelect);
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla]);

  // Gentle auto-advance (skip when the user prefers reduced motion).
  useEffect(() => {
    if (!embla) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => embla.scrollNext(), 6000);
    return () => clearInterval(id);
  }, [embla]);

  return (
    <div className="mx-auto max-w-[880px]">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {SLIDES.map((s, i) => (
            <div key={i} className="min-w-0 flex-[0_0_100%] px-4">
              <div className="mx-auto max-w-[760px] text-center">
                {s.kind === "quote" ? (
                  <>
                    <span className="block font-display text-[60px] leading-[0] text-blue" aria-hidden="true">“</span>
                    <blockquote className="font-display text-[clamp(24px,3.4vw,34px)] font-normal leading-[1.3]">{s.text}</blockquote>
                  </>
                ) : (
                  <>
                    <div className="font-mono text-[clamp(46px,7vw,68px)] font-medium leading-none tracking-[-0.02em] text-blue-deep tabular-nums">{s.fig}</div>
                    <p className="mx-auto mt-4 max-w-[24em] font-display text-[clamp(20px,2.6vw,26px)] font-normal leading-[1.3]">{s.text}</p>
                  </>
                )}
                <p className="mt-6 font-sans text-[15px] text-muted">
                  {s.kind === "quote" ? (
                    <>
                      <strong className="font-semibold text-ink">{s.who.split(" · ")[0]}</strong>
                      {s.who.includes(" · ") ? ` · ${s.who.split(" · ").slice(1).join(" · ")}` : ""}
                    </>
                  ) : (
                    <strong className="font-semibold text-ink">{s.who}</strong>
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex justify-center gap-2.5" role="tablist" aria-label="Testimonials">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === selected}
            onClick={() => embla?.scrollTo(i)}
            className={`h-2 rounded-full transition-all ${i === selected ? "w-6 bg-blue" : "w-2 bg-hairline hover:bg-muted/40"}`}
          />
        ))}
      </div>
    </div>
  );
}
