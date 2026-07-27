import Link from "next/link";
import { notFound } from "next/navigation";
import { marketBySlug, productBySlug, type Product } from "@/lib/content";
import { Breadcrumb, CtaBanner, FeatureList, SectionHead } from "./ui";
import { CapabilityGrid } from "./CapabilityGrid";
import { Reveal } from "./Reveal";

export function MarketView({ slug }: { slug: string }) {
  const m = marketBySlug(slug);
  if (!m) notFound();
  const products = m.products.map(productBySlug).filter(Boolean) as Product[];

  return (
    <>
      <section className="page-hero pb-14 pt-[70px]">
        <div className="wrap">
          <Breadcrumb items={[{ href: "/", label: "Home" }, { label: m.label }]} />
          <Reveal>
            <span className="kicker">{m.kicker}</span>
            <h1 className="mt-4 max-w-[15em] text-[clamp(34px,4.8vw,54px)]">{m.headline}</h1>
            <p className="mt-[22px] max-w-[34em] text-[20px] leading-[1.5] text-muted">
              {m.intro} <span className="font-medium text-blue-deep">{m.introAccent}</span>
            </p>
            <div className="mt-8">
              <Link href="/learn-more" className="btn btn-primary">Book a demo</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-hairline bg-surface py-[76px]">
        <div className="wrap">
          <SectionHead kicker="The safety challenge" title="Where a missed check does the most damage." />
          <FeatureList features={m.challenges} cols={2} />
        </div>
      </section>

      <section className="py-[76px]">
        <div className="wrap">
          <SectionHead kicker="Capabilities" title="Everything this setting needs, on one verified platform." />
          <CapabilityGrid products={products} />
        </div>
      </section>

      <CtaBanner head={`Built for ${m.label.toLowerCase()}.`} sub="See how proximity verification changes the shift on your units." />
    </>
  );
}
