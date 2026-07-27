import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, CtaBanner, TrustStrip } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Pricing",
  description: "ObservSMART pricing is tailored per organization; every plan includes proximity-verified safety observations.",
};

const PLANS = [
  {
    name: "Rounding",
    desc: "The proximity-verification core for interval safety checks.",
    sub: "per unit / billed annually",
    featured: false,
    feats: ["Patient Rounding & Nurse Rounds", "Proximity-verified observations", "Customizable intervals (q15/q30…)", "Real-time compliance dashboard", "Late / missed escalation", "HITRUST certified & HIPAA compliant", "Standard support"],
  },
  {
    name: "Complete Safety Platform",
    desc: "Every safety workflow on one verified foundation.",
    sub: "tailored to your census",
    featured: true,
    feats: ["Everything in Rounding", "ObservSMART 1:1 (2:1–4:1 ratios)", "Environment of Care & fire-life-safety", "Vitals, Assessments & Protocols", "EHR / EMR integration", "Supervisory escalation workflows", "Priority support & onboarding"],
  },
  {
    name: "Enterprise + AI",
    desc: "Event detection and AI decision-support at system scale.",
    sub: "multi-facility agreements",
    featured: false,
    feats: ["Everything in Complete", "SMARTsense & ObservSMART360 detection", "AI decision-support suite (roadmap)", "Single sign-on (SSO) & custom integration", "Dedicated customer success manager", "Custom reporting & data export", "24/7 enterprise support"],
  },
];

export default function Page() {
  return (
    <>
      <section className="page-hero pb-14 pt-[70px]">
        <div className="wrap">
          <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "Pricing" }]} />
          <Reveal>
            <span className="kicker">Pricing</span>
            <h1 className="mt-4 max-w-[15em] text-[clamp(34px,4.8vw,54px)]">Pricing that scales with your units.</h1>
            <p className="mt-[22px] max-w-[34em] text-[20px] leading-[1.5] text-muted">
              ObservSMART is priced per organization, based on your units, census, and the capabilities you need.{" "}
              <span className="font-medium text-blue-deep">Every plan includes the proximity guarantee.</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-[76px] pt-5">
        <div className="wrap">
          <div className="grid items-stretch gap-5 lg:grid-cols-3">
            {PLANS.map((plan, i) => (
              <Reveal delay={i * 0.08} key={plan.name}>
                <div
                  className={`relative flex h-full flex-col rounded-[var(--radius-card)] border bg-surface p-[30px_28px] ${
                    plan.featured ? "border-brand shadow-[0_10px_40px_rgba(240,130,0,0.12)]" : "border-hairline"
                  }`}
                >
                  {plan.featured && (
                    <span className="absolute -top-3 left-7 rounded-full bg-brand px-3 py-[5px] font-mono text-[10.5px] font-medium uppercase tracking-[0.06em] text-white">
                      Most chosen
                    </span>
                  )}
                  <h3 className="font-sans text-[20px] font-bold tracking-[-0.01em]">{plan.name}</h3>
                  <p className="mt-2 min-h-[3em] text-[14.5px] text-muted">{plan.desc}</p>
                  <div className="mb-0.5 mt-5 font-mono text-[26px] font-medium">Custom</div>
                  <div className="text-[13px] text-muted">{plan.sub}</div>
                  <ul className="my-[22px] grid gap-3">
                    {plan.feats.map((ft) => (
                      <li key={ft} className="grid grid-cols-[auto_1fr] items-start gap-2.5 text-[14.5px]">
                        <Icon name="check" className="mt-[3px] h-4 w-4 text-blue" />
                        <span>{ft}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/learn-more"
                    className={`btn mt-auto w-full ${plan.featured ? "btn-primary" : "btn-ghost"}`}
                  >
                    Book a demo
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-[26px] text-center text-[12.5px] text-muted">
            Figures are shown as “Custom” because ObservSMART pricing is tailored to each organization — book a demo for a quote scoped to your facility.
          </p>
        </div>
      </section>

      <TrustStrip />

      <section className="py-[76px]">
        <div className="wrap max-w-[900px] text-center">
          <Reveal>
            <span className="kicker justify-center">Worth it, measurably</span>
            <h2 className="mt-4 text-[clamp(28px,3.6vw,40px)]">Most partners fund ObservSMART from 1:1 savings alone.</h2>
            <p className="mx-auto mt-4 max-w-[40em] text-[18px] text-muted">
              Reducing reliance on constant observation saves roughly $26–$29 net per patient day. Estimate your number in under a minute.
            </p>
            <Link href="/roi-calculator" className="btn btn-primary mt-7">Open the ROI calculator</Link>
          </Reveal>
        </div>
      </section>

      <CtaBanner head="Ready for a scoped quote?" sub="Tell us about your facility and we’ll put real numbers to it." />
    </>
  );
}
