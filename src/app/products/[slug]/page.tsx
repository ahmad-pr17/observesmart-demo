import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, productBySlug } from "@/lib/content";
import { Breadcrumb, CtaBanner, FeatureList, ProofPoint } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) return {};
  return { title: p.name, description: `${p.promise} ${p.promiseAccent}` };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) notFound();

  return (
    <>
      <section className="page-hero pb-14 pt-[70px]">
        <div className="wrap">
          <Breadcrumb items={[{ href: "/", label: "Home" }, { href: "/how-we-help", label: "How We Help" }, { label: p.name }]} />
          <Reveal>
            <span className="kicker">{p.tag ?? p.market}</span>
            <h1 className="mt-4 max-w-[15em] text-[clamp(34px,4.8vw,54px)]">{p.name}</h1>
            <p className="mt-[22px] max-w-[34em] text-[20px] leading-[1.5] text-muted">
              {p.promise} <span className="font-medium text-blue-deep">{p.promiseAccent}</span>
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link href="/learn-more" className="btn btn-primary">Book a demo</Link>
              <Link href="/how-we-help" className="btn btn-ghost">All capabilities</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-hairline bg-surface py-[76px]">
        <div className="wrap grid items-start gap-[52px] lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="kicker">How it works</span>
            <h2 className="mb-6 mt-4 text-[clamp(24px,3vw,32px)]">Verified where it matters — at the bedside.</h2>
            <FeatureList features={p.features} />
          </div>
          <Reveal delay={0.1} className="card p-[30px]">
            <h3 className="mb-[18px] font-sans text-[15px] font-bold">The mechanism, step by step</h3>
            <ol className="grid gap-[18px]">
              {p.how.map((h, i) => (
                <li key={i} className="grid grid-cols-[auto_1fr] items-start gap-[15px]">
                  <span className="grid h-7 w-7 place-items-center rounded-full border border-blue/30 font-mono text-[13px] text-blue">
                    {i + 1}
                  </span>
                  <span>
                    <strong className="block font-sans text-[15px] font-semibold text-ink">{h.title}</strong>
                    <span className="text-[15px] text-muted">{h.desc}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="py-[76px]">
        <div className="wrap max-w-[900px]">
          <Reveal>
            <ProofPoint fig={p.proof.fig} text={p.proof.text} src={p.proof.src} />
          </Reveal>
        </div>
      </section>

      <CtaBanner head={`See ${p.name} on your workflow.`} sub="A 30-minute walkthrough tailored to your units and intervals." />
    </>
  );
}
