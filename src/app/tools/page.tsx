import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, CtaBanner } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Icon, type IconName } from "@/components/Icon";

export const metadata: Metadata = {
  title: "AI Tools",
  description: "ObservSMART AI decision-support prototypes — shift handoff, audit narrative, ask-your-data, and predictive risk scoring.",
};

const TOOLS: { href: string; icon: IconName; name: string; desc: string; tag?: string }[] = [
  { href: "/tools/shift-handoff", icon: "list", name: "Shift-summary & handoff", desc: "Turn a shift's proximity-verified observations into a plain-English handoff — unit summary, watch-list, compliance flags." },
  { href: "/tools/audit-narrative", icon: "clipboard", name: "Audit & compliance narrative", desc: "Generate a survey-ready compliance narrative and summary from a selectable date range of observation data." },
  { href: "/tools/ask-your-data", icon: "signal", name: "Ask-your-data analytics", desc: "Ask plain-English questions of your observation data and get answers grounded in what was logged." },
  { href: "/tools/risk-scoring", icon: "flag", name: "Predictive risk scoring", desc: "Surface patients whose patterns resemble elevated near-term risk, with the signals behind each flag.", tag: "Proof of concept" },
];

export default function ToolsPage() {
  return (
    <>
      <section className="page-hero pb-14 pt-[70px]">
        <div className="wrap">
          <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "AI Tools" }]} />
          <Reveal>
            <span className="kicker">AI decision support</span>
            <h1 className="mt-4 max-w-[15em] text-[clamp(34px,4.8vw,54px)]">Turning verified data into action.</h1>
            <p className="mt-[22px] max-w-[38em] text-[20px] leading-[1.5] text-muted">
              Working prototypes that read the data ObservSMART already collects and help a human act on it.{" "}
              <span className="font-medium text-blue-deep">Every one is decision support — a human stays in the loop, and none touch real-time safety alerting.</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-[76px]">
        <div className="wrap">
          <div className="grid gap-[18px] sm:grid-cols-2">
            {TOOLS.map((t, i) => (
              <Reveal delay={i * 0.06} key={t.href}>
                <Link href={t.href} className="group flex h-full flex-col rounded-[var(--radius-card)] border border-hairline bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-blue/40 hover:shadow-[var(--shadow-soft)]">
                  <span className="mb-4 grid h-10 w-10 place-items-center rounded-[10px] bg-blue/[0.09] text-blue">
                    <Icon name={t.icon} className="h-5 w-5" />
                  </span>
                  {t.tag && <span className="mb-2 inline-block w-fit rounded-full bg-brand/10 px-[9px] py-[3px] font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-brand-deep">{t.tag}</span>}
                  <h2 className="font-sans text-[19px] font-bold tracking-[-0.01em] text-ink">{t.name}</h2>
                  <p className="mt-2 flex-1 text-[15px] text-muted">{t.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-[0.04em] text-blue-deep">
                    Open tool <Icon name="arrowRight" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 max-w-[52em] text-[13px] leading-relaxed text-muted">
            These prototypes use synthetic data only (no PHI). When no model key is configured they return a realistic simulated result so the flow is always demonstrable. The AI reads data ObservSMART already collects and helps a human act on it — it never makes clinical decisions and never touches real-time sensor safety alerting.
          </p>
        </div>
      </section>

      <CtaBanner head="Want these on your data?" sub="Book a demo and we'll walk through the AI roadmap for your organization." />
    </>
  );
}
