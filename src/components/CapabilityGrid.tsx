import Link from "next/link";
import { PRODUCTS, type Product } from "@/lib/content";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { TiltCard } from "./TiltCard";

function oneLine(p: Product) {
  return `${p.promise} ${p.promiseAccent}`;
}

export function CapabilityGrid({ products = PRODUCTS }: { products?: Product[] }) {
  return (
    <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p, i) => (
        <Reveal delay={Math.min(i * 0.05, 0.35)} key={p.slug}>
          <TiltCard>
          <Link
            href={`/products/${p.slug}`}
            className={`group relative block h-full overflow-hidden rounded-[var(--radius-card)] border p-6 shadow-[var(--shadow-soft)] transition-[border-color,box-shadow] duration-200 hover:border-blue/40 hover:shadow-[var(--shadow-lift)] ${
              p.tag ? "border-blue/25 bg-gradient-to-b from-blue/[0.06] to-blue/[0.01]" : "border-hairline bg-gradient-to-b from-white to-[#f5f8fc]"
            }`}
          >
            {p.tag ? (
              <span className="mb-3 inline-block rounded-full bg-blue/10 px-[9px] py-[3px] font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-blue-deep">
                {p.tag}
              </span>
            ) : (
              <span className="mb-4 grid h-10 w-10 place-items-center rounded-[10px] bg-blue/[0.09] text-blue">
                <Icon name={p.features[0].icon} className="h-5 w-5" />
              </span>
            )}
            <h3 className="font-sans text-[16.5px] font-bold tracking-[-0.01em] text-ink">{p.name}</h3>
            <p className="mt-1.5 text-[14.5px] text-muted">{oneLine(p)}</p>
            <span className="mt-3.5 inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-[0.04em] text-blue-deep">
              Explore
              <Icon name="arrowRight" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
          </TiltCard>
        </Reveal>
      ))}
    </div>
  );
}
