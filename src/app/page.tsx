import Link from "next/link";
import { ProximityDiagram } from "@/components/ProximityDiagram";
import { ProofBand } from "@/components/ProofBand";
import { CapabilityGrid } from "@/components/CapabilityGrid";
import { DemoForm } from "@/components/DemoForm";
import { TrustStrip } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { MARKETS_SERVED } from "@/lib/content";

const STEPS = [
  { n: 1, problem: true, title: "The gap", body: "Paper and tap-to-log systems can’t prove a staff member was actually present. Falsified rounds pass every audit — until an incident proves otherwise." },
  { n: 2, problem: false, title: "Proximity as proof", body: "Patients wear a tamper-resistant Bluetooth beacon; staff carry a tablet. The observation will not record unless the two are within a set distance of each other." },
  { n: 3, problem: false, title: "A record you can trust", body: "Every logged check is a validated one. Compliance dashboards, alerts, and escalations all build on data that reflects what genuinely happened at the bedside." },
];

const CTA_POINTS = [
  "A working walkthrough on your workflow, not a slide deck",
  "ROI framing from real deployments (~$26/patient/day)",
  "EHR-integration and stand-alone options",
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="pb-[68px] pt-[74px]">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <span className="inline-flex items-center gap-3 font-mono text-[12.5px] uppercase tracking-[0.08em] text-blue-deep">
              <span className="h-[1.5px] w-[26px] bg-brand" /> The observation that can&apos;t be faked
            </span>
            <h1 className="mt-6 text-[clamp(38px,5.2vw,60px)]">
              Patient safety rounds, <span className="text-blue">verified by proximity</span> — not by a signature.
            </h1>
            <p className="mt-[22px] max-w-[30em] text-[19px] text-muted">
              A safety observation only records when staff are physically within range of the patient. No more falsified or
              “pencil-whipped” rounds — the single biggest failure point in inpatient monitoring, closed.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link href="/learn-more" className="btn btn-primary">Book a demo</Link>
              <Link href="#mechanism" className="btn btn-ghost">See how it works</Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-[12px] uppercase tracking-[0.05em] text-muted">
              <span className="inline-flex items-center gap-2 font-medium">
                <Icon name="shieldCheck" className="h-[15px] w-[15px] text-blue" /> HITRUST Certified
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-2 font-medium">
                <Icon name="shield" className="h-[15px] w-[15px] text-blue" /> HIPAA Compliant
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <ProximityDiagram />
          </Reveal>
        </div>
      </section>

      {/* MECHANISM */}
      <section id="mechanism" className="py-[76px]">
        <div className="wrap">
          <div className="mb-11 max-w-[34em]">
            <span className="kicker">The problem &amp; the mechanism</span>
            <h2 className="mt-4 text-[clamp(28px,3.6vw,40px)]">The failure mode everyone knows about, finally designed out.</h2>
            <p className="mt-4 text-[18px] text-muted">
              Interval safety checks are only as good as their honesty. When they’re logged from the nurses’ station instead of the
              bedside, the record looks perfect and the patient is unwatched.
            </p>
          </div>
          <div className="grid gap-[22px] md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal delay={i * 0.1} key={s.n} className="card p-7">
                <div
                  className={`mb-[18px] grid h-[34px] w-[34px] place-items-center rounded-full border font-display text-[15px] font-semibold ${
                    s.problem ? "border-alert/30 text-alert" : "border-blue/30 text-blue"
                  }`}
                >
                  {s.n}
                </div>
                <h3 className="text-[21px]">{s.title}</h3>
                <p className="mt-2.5 text-[15.5px] text-muted">{s.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="pb-[76px]">
        <div className="wrap">
          <ProofBand />
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="py-[76px]">
        <div className="wrap">
          <div className="mb-11 max-w-[34em]">
            <span className="kicker">How we help</span>
            <h2 className="mt-4 text-[clamp(28px,3.6vw,40px)]">One platform for every safety workflow on the unit.</h2>
            <p className="mt-4 text-[18px] text-muted">
              Each capability runs on the same proximity-verified foundation, and integrates with any EHR — or stands alone.
            </p>
          </div>
          <CapabilityGrid />
        </div>
      </section>

      {/* MARKETS SERVED */}
      <section className="border-y border-hairline bg-surface py-[76px]">
        <div className="wrap">
          <div className="mx-auto mb-11 max-w-[34em] text-center">
            <span className="kicker justify-center">Markets served</span>
            <h2 className="mt-4 text-[clamp(28px,3.6vw,40px)]">Built for every setting where a missed check matters.</h2>
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {MARKETS_SERVED.map((m, i) => (
              <Reveal delay={Math.min(i * 0.05, 0.3)} key={m.label} className="flex items-center gap-3 rounded-[9px] border border-hairline bg-bg p-[18px] text-[15px] font-medium">
                <Icon name={m.icon} className="h-[18px] w-[18px] flex-none text-blue" />
                {m.label}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-[76px]">
        <div className="wrap">
          <Reveal className="mx-auto max-w-[820px] text-center">
            <span className="block font-display text-[60px] leading-[0] text-blue" aria-hidden="true">“</span>
            <blockquote className="font-display text-[clamp(24px,3.4vw,34px)] font-normal leading-[1.3]">
              Rogers has seen a 50% reduction of inpatient incidents since implementation.
            </blockquote>
            <p className="mt-6 font-sans text-[15px] text-muted">
              <strong className="font-semibold text-ink">Adam El-Ali</strong> · VP, Clinical Technology Systems · Rogers Behavioral Health
            </p>
          </Reveal>
        </div>
      </section>

      <TrustStrip />

      {/* FINAL CTA */}
      <section className="py-[84px]">
        <div className="wrap grid items-start gap-[52px] lg:grid-cols-2">
          <Reveal>
            <span className="kicker">Book a demo</span>
            <h2 className="mt-4 text-[clamp(30px,4vw,44px)]">See a proximity-verified round in about 30 minutes.</h2>
            <p className="mt-[18px] max-w-[26em] text-[18px] text-muted">
              Tell us about your units and we’ll tailor the walkthrough to your safety and compliance goals.
            </p>
            <ul className="mt-7 grid gap-3">
              {CTA_POINTS.map((p) => (
                <li key={p} className="flex items-center gap-3 text-[15.5px]">
                  <Icon name="check" strokeWidth={2.2} className="h-[18px] w-[18px] flex-none text-blue" />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.12}>
            <DemoForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
