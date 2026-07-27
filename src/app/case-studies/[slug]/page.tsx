import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASES, caseBySlug } from "@/lib/content";
import { Breadcrumb, CtaBanner } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = caseBySlug(slug);
  if (!c) return {};
  return { title: `${c.org} — Case Study`, description: c.headline };
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = caseBySlug(slug);
  if (!c) notFound();

  return (
    <>
      <section className="page-hero pb-14 pt-[70px]">
        <div className="wrap">
          <Breadcrumb items={[{ href: "/", label: "Home" }, { href: "/case-studies", label: "Case Studies" }, { label: c.org }]} />
          <Reveal>
            <span className="kicker">{c.sector} · Case study</span>
            <h1 className="mt-4 max-w-[15em] text-[clamp(34px,4.8vw,54px)]">{c.headline}</h1>
          </Reveal>
        </div>
      </section>

      <section className="pb-[76px] pt-2.5">
        <div className="wrap">
          <div className="grid gap-5 md:grid-cols-3">
            {c.results.map((r, i) => (
              <Reveal delay={i * 0.1} key={i} className="card p-[26px] text-center">
                <div className="font-mono text-[clamp(34px,4.6vw,46px)] font-medium leading-none tracking-[-0.02em] text-blue-deep tabular-nums">
                  {r.fig}
                </div>
                <div className="mt-3 text-[14px] text-muted">{r.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-hairline bg-surface py-[76px]">
        <div className="wrap grid gap-[52px] md:grid-cols-2">
          <Reveal>
            <span className="kicker">The challenge</span>
            <p className="mt-4 text-[17px] text-muted">{c.challenge}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="kicker">What changed</span>
            <p className="mt-4 text-[17px] text-muted">{c.solution}</p>
          </Reveal>
        </div>
      </section>

      {c.quote && (
        <section className="py-[76px]">
          <div className="wrap">
            <Reveal className="mx-auto max-w-[820px] text-center">
              <span className="block font-display text-[60px] leading-[0] text-blue" aria-hidden="true">“</span>
              <blockquote className="font-display text-[clamp(24px,3.4vw,34px)] font-normal leading-[1.3]">{c.quote}</blockquote>
              <p className="mt-6 font-sans text-[15px] text-muted">{c.who}</p>
            </Reveal>
          </div>
        </section>
      )}

      <CtaBanner head="Could this be your unit?" sub="Book a demo and we’ll model the same outcomes on your data." />
    </>
  );
}
