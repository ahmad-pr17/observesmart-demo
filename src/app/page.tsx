import Link from "next/link";
import { HeroDevices } from "@/components/HeroDevices";
import { ProofBand } from "@/components/ProofBand";
import { CapabilityGrid } from "@/components/CapabilityGrid";
import { DemoForm } from "@/components/DemoForm";
import { TrustStrip } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Testimonials } from "@/components/Testimonials";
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
      {/* HERO — glossy, dark, 3D device cluster */}
      <section className="relative overflow-hidden bg-ink pb-[110px] pt-[88px] text-white">
        {/* animated background glow */}
        <div className="glow-blob glow-anim" style={{ width: 560, height: 560, left: -140, top: -160, background: "radial-gradient(circle, rgba(28,127,196,.4), transparent 70%)" }} />
        <div className="glow-blob glow-anim" style={{ width: 460, height: 460, right: -100, bottom: -180, background: "radial-gradient(circle, rgba(240,130,0,.22), transparent 70%)", animationDelay: "2s" }} />
        {/* faint gauge line motif */}
        <div className="pointer-events-none absolute inset-x-0 top-[70px] h-3 opacity-[0.15]" style={{ background: "repeating-linear-gradient(to right, rgba(255,255,255,.6) 0 1px, transparent 1px 22px)", maskImage: "linear-gradient(90deg, transparent, #000 20%, #000 80%, transparent)" }} />

        <div className="wrap relative z-10 grid items-center gap-16 lg:grid-cols-[1.02fr_0.98fr]">
          <Reveal>
            <span className="inline-flex items-center gap-3 font-mono text-[12.5px] uppercase tracking-[0.08em] text-sky">
              <span className="h-[1.5px] w-[26px] bg-brand" /> The observation that can&apos;t be faked
            </span>
            <h1 className="mt-6 text-[clamp(40px,5.4vw,64px)] text-white">
              Patient safety rounds, <span className="text-sky">verified by proximity</span> — not by a signature.
            </h1>
            <p className="mt-[22px] max-w-[32em] text-[19px] text-white/70">
              A safety observation only records when staff are physically within range of the patient. No more falsified or
              “pencil-whipped” rounds — the single biggest failure point in inpatient monitoring, closed.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link href="/learn-more" className="btn btn-primary">Book a demo</Link>
              <Link href="/experience" className="btn border border-white/25 text-white transition-colors hover:border-white/50 hover:bg-white/10">Try the live demo</Link>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-3 font-mono text-[12px] uppercase tracking-[0.05em] text-white/55">
              <span className="inline-flex items-center gap-2 font-medium">
                <Icon name="shieldCheck" className="h-[15px] w-[15px] text-sky" /> HITRUST Certified
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-2 font-medium">
                <Icon name="shield" className="h-[15px] w-[15px] text-sky" /> HIPAA Compliant
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-2 font-medium">
                <Icon name="check" className="h-[15px] w-[15px] text-sky" /> 2B+ verified observations
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <HeroDevices />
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

      {/* EXPLAINER VIDEO */}
      <section className="pb-[76px]">
        <div className="wrap">
          <div className="mx-auto mb-8 max-w-[34em] text-center">
            <span className="kicker justify-center">See it in motion</span>
            <h2 className="mt-4 text-[clamp(28px,3.6vw,40px)]">A verified check, start to finish.</h2>
          </div>
          <Reveal className="mx-auto max-w-[960px]">
            <video
              className="w-full rounded-[20px] border border-hairline shadow-[var(--shadow-soft)]"
              src="/proximity.mp4"
              poster="/proximity-poster.png"
              autoPlay
              muted
              loop
              playsInline
              aria-label="Animation: a staff device and a patient wearable confirm proximity, and the safety observation is verified and logged."
            />
          </Reveal>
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

      {/* TESTIMONIALS */}
      <section className="py-[76px]">
        <div className="wrap">
          <Reveal>
            <Testimonials />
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
