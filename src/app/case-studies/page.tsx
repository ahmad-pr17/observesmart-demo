import type { Metadata } from "next";
import Link from "next/link";
import { CASES } from "@/lib/content";
import { Breadcrumb, CtaBanner } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Real outcomes from ObservSMART partners in behavioral health and acute care.",
};

export default function Page() {
  return (
    <>
      <section className="page-hero pb-14 pt-[70px]">
        <div className="wrap">
          <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "Case Studies" }]} />
          <Reveal>
            <span className="kicker">Case Studies</span>
            <h1 className="mt-4 max-w-[15em] text-[clamp(34px,4.8vw,54px)]">Outcomes that hold up to scrutiny.</h1>
            <p className="mt-[22px] max-w-[34em] text-[20px] leading-[1.5] text-muted">
              Real results from behavioral health and acute care partners —{" "}
              <span className="font-medium text-blue-deep">built on observations that could not be faked.</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-[76px]">
        <div className="wrap">
          <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
            {CASES.map((c, i) => (
              <Reveal delay={i * 0.06} key={c.slug}>
                <Link href={`/case-studies/${c.slug}`} className="group block h-full rounded-[var(--radius-card)] border border-hairline bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-blue/40 hover:shadow-[var(--shadow-soft)]">
                  <span className="mb-3 inline-block rounded-full bg-blue/10 px-[9px] py-[3px] font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-blue-deep">
                    {c.sector}
                  </span>
                  <h3 className="font-sans text-[16.5px] font-bold tracking-[-0.01em] text-ink">{c.org}</h3>
                  <p className="mt-1.5 text-[14.5px] text-muted">{c.headline}</p>
                  <span className="mt-3.5 inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-[0.04em] text-blue-deep">
                    Read the story <Icon name="arrowRight" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner head="Want the numbers for your facility?" sub="Book a demo and we’ll walk through outcomes relevant to your units." />
    </>
  );
}
