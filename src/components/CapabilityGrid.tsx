import Link from "next/link";
import { PRODUCTS, type Product } from "@/lib/content";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

function oneLine(p: Product) {
  return `${p.promise} ${p.promiseAccent}`;
}

export function CapabilityGrid({ products = PRODUCTS }: { products?: Product[] }) {
  return (
    <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p, i) => (
        <Reveal delay={Math.min(i * 0.05, 0.35)} key={p.slug}>
          <Link
            href={`/products/${p.slug}`}
            className={`group block h-full rounded-[var(--radius-card)] border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue/40 hover:shadow-[var(--shadow-soft)] ${
              p.tag ? "border-blue/25 bg-gradient-to-b from-blue/[0.05] to-blue/[0.02]" : "border-hairline bg-surface"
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
        </Reveal>
      ))}
    </div>
  );
}
