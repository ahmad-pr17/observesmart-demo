import type { Metadata } from "next";
import { Breadcrumb, CtaBanner } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "News",
  description: "Notes on patient safety, compliance, and turning verified data into action.",
};

const ARTICLES = [
  { tag: "Analysis", title: "Turning Healthcare Analytics into Action", desc: "We collect enormous volumes of safety data — the next frontier is closing the gap between insight and action at the bedside." },
  { tag: "Milestone", title: "2 Billion Validated Observations", desc: "ObservSMART passes a milestone that exists because every one of those checks was verified by proximity, not signature." },
  { tag: "Case study", title: "Reducing Reliance on 1:1 Observation", desc: "How tighter, verified intervals let partners safely step down from costly constant observation — without adding risk." },
];

export default function Page() {
  return (
    <>
      <section className="page-hero pb-14 pt-[70px]">
        <div className="wrap">
          <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "News" }]} />
          <Reveal>
            <span className="kicker">News</span>
            <h1 className="mt-4 max-w-[15em] text-[clamp(34px,4.8vw,54px)]">What we’re learning from two billion observations.</h1>
            <p className="mt-[22px] max-w-[34em] text-[20px] leading-[1.5] text-muted">
              Notes on patient safety, compliance, and turning verified data into action.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-[76px]">
        <div className="wrap">
          <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.map((a, i) => (
              <Reveal delay={i * 0.06} key={a.title}>
                <a href="#" className="group block h-full rounded-[var(--radius-card)] border border-hairline bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-blue/40 hover:shadow-[var(--shadow-soft)]">
                  <span className="mb-3 inline-block rounded-full bg-blue/10 px-[9px] py-[3px] font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-blue-deep">
                    {a.tag}
                  </span>
                  <h3 className="font-sans text-[16.5px] font-bold tracking-[-0.01em] text-ink">{a.title}</h3>
                  <p className="mt-1.5 text-[14.5px] text-muted">{a.desc}</p>
                  <span className="mt-3.5 inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-[0.04em] text-blue-deep">
                    Read <Icon name="arrowRight" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner head="Want the full picture?" sub="Book a demo and we’ll walk your team through the data behind these stories." />
    </>
  );
}
