import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, CtaBanner, FeatureList } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import type { Feature } from "@/lib/content";

export const metadata: Metadata = {
  title: "Trust & Security",
  description: "ObservSMART is HITRUST certified and HIPAA compliant, engineered for regulated behavioral health and acute care environments.",
};

const CONTROLS: Feature[] = [
  { icon: "shieldCheck", title: "HITRUST CSF certified", desc: "Independently validated against the healthcare industry’s benchmark security framework." },
  { icon: "shield", title: "HIPAA compliant", desc: "Administrative, physical, and technical safeguards for protected health information." },
  { icon: "link", title: "Encryption in transit & at rest", desc: "Patient and observation data is encrypted end to end." },
  { icon: "users", title: "Role-based access & audit logging", desc: "Least-privilege access, with every action attributable and time-stamped." },
  { icon: "signal", title: "Real-time monitoring", desc: "Platform health and compliance are monitored continuously." },
  { icon: "bell", title: "Defined breach response", desc: "A documented process for detection, notification, and remediation." },
  { icon: "gear", title: "Secure EHR / EMR integration", desc: "Interfaces are scoped, authenticated, and least-privilege by design." },
  { icon: "clock", title: "24/7 support", desc: "Round-the-clock support for the environments that never close." },
];

const BADGES = [
  { icon: "shieldCheck", label: "HITRUST Certified" },
  { icon: "shield", label: "HIPAA Compliant" },
  { icon: "link", label: "Encrypted end to end" },
  { icon: "signal", label: "24/7 Monitored" },
] as const;

export default function Page() {
  return (
    <>
      <section className="page-hero pb-14 pt-[70px]">
        <div className="wrap">
          <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "Trust & Security" }]} />
          <Reveal>
            <span className="kicker">Trust &amp; Security</span>
            <h1 className="mt-4 max-w-[15em] text-[clamp(34px,4.8vw,54px)]">Built for the most regulated environments in care.</h1>
            <p className="mt-[22px] max-w-[34em] text-[20px] leading-[1.5] text-muted">
              ObservSMART handles sensitive patient-safety data every minute of every shift.{" "}
              <span className="font-medium text-blue-deep">It is engineered, certified, and operated to earn that trust.</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {BADGES.map((b) => (
                <span key={b.label} className="inline-flex items-center gap-2 rounded-full border border-blue/25 bg-blue/[0.08] px-3.5 py-2 font-mono text-[12px] uppercase tracking-[0.04em] text-blue-deep">
                  <Icon name={b.icon} className="h-4 w-4 text-blue" />
                  {b.label}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-hairline bg-surface py-[76px]">
        <div className="wrap grid items-start gap-[52px] lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="kicker">Controls</span>
            <h2 className="mb-5 mt-4 text-[clamp(24px,3vw,32px)]">The safeguards behind the platform.</h2>
            <p className="text-[16px] text-muted">
              ObservSMART is the flagship product of InvisALERT Solutions, purpose-built for behavioral health and acute care. Security is
              not a layer on top — it is how the product records a trustworthy observation in the first place.
            </p>
          </div>
          <FeatureList features={CONTROLS} />
        </div>
      </section>

      <section className="py-[76px]">
        <div className="wrap prose-b max-w-[46em]">
          <h2 className="!mt-0">Certifications</h2>
          <p>
            <strong>HITRUST CSF certification</strong> validates ObservSMART against a harmonized set of healthcare security and privacy
            requirements. <strong>HIPAA compliance</strong> governs how protected health information is stored, transmitted, and accessed.
          </p>
          <h2>Your data</h2>
          <p>
            Observation data belongs to your organization. It is encrypted in transit and at rest, access is role-based and logged, and
            integrations with your EHR are scoped to the minimum necessary. For specifics, see our{" "}
            <Link href="/privacy-policy">Privacy Policy</Link> and <Link href="/security-policy">Security Policy</Link>.
          </p>
          <h3>Reporting a concern</h3>
          <p>Security questions or disclosures can be directed to InvisALERT Solutions, 21 W Washington St, Suite E&amp;F, West Chester, PA 19380.</p>
        </div>
      </section>

      <CtaBanner head="Need our security documentation?" sub="Book a demo and our team will share the details your review requires." />
    </>
  );
}
