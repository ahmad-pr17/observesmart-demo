import type { Metadata } from "next";
import { ProofBand } from "@/components/ProofBand";
import { Breadcrumb, CtaBanner } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description: "InvisALERT Solutions built ObservSMART to end falsified patient observations. HITRUST certified, HIPAA compliant.",
};

const ABOUT_STATS = [
  { value: 2, suffix: "B+", caption: "validated patient observations" },
  { value: 425, suffix: "+", caption: "healthcare organizations served" },
  { value: 30, suffix: "yrs", caption: "combined founder experience in behavioral health" },
];

export default function Page() {
  return (
    <>
      <section className="page-hero pb-14 pt-[70px]">
        <div className="wrap">
          <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "About" }]} />
          <Reveal>
            <span className="kicker">About</span>
            <h1 className="mt-4 max-w-[15em] text-[clamp(34px,4.8vw,54px)]">We designed out the falsified observation.</h1>
            <p className="mt-[22px] max-w-[34em] text-[20px] leading-[1.5] text-muted">
              ObservSMART was built by people who lived the problem —{" "}
              <span className="font-medium text-blue-deep">and refused to accept a safety record that couldn’t be trusted.</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-[76px]">
        <div className="wrap prose-b max-w-[46em]">
          <p>
            ObservSMART is the flagship product of <strong>InvisALERT Solutions, Inc.</strong>, based in West Chester, Pennsylvania. It
            was founded by two behavioral-health professionals with more than 30 years of combined experience, who kept seeing the same
            failure on inpatient units: safety observations that were signed for but never truly performed.
          </p>
          <p>
            Their answer was deceptively simple. Give the patient a tamper-resistant Bluetooth wearable, give staff a tablet, and make
            the observation <strong>impossible to record unless the two are physically together.</strong> Presence stops being a claim
            and becomes a measurement.
          </p>
          <h2>Proof, not promises</h2>
          <p>
            Since then, ObservSMART has logged more than two billion validated observations across 425–500+ healthcare organizations.
            Partners have reported a 50% reduction in orders for 1:1 observation, a 50% reduction in inpatient incidents, and 100%
            compliance with patient safety checks — documented in case studies with Beacon Behavioral Health, Rogers Behavioral Health,
            and Houston Methodist.
          </p>
        </div>
      </section>

      <section className="pb-[76px]">
        <div className="wrap">
          <ProofBand stats={ABOUT_STATS} />
        </div>
      </section>

      <section className="border-y border-hairline bg-surface py-[76px]">
        <div className="wrap prose-b max-w-[46em]">
          <h2 className="!mt-0">Trust is the product</h2>
          <p>
            ObservSMART is <strong>HITRUST certified</strong> and <strong>HIPAA compliant</strong>. It integrates with any EHR or EMR,
            and can stand alone where needed. The platform is backed by real-time compliance monitoring and 24/7 support.
          </p>
          <h3>Contact</h3>
          <p>
            InvisALERT Solutions
            <br />
            21 W Washington St, Suite E&amp;F
            <br />
            West Chester, PA 19380
          </p>
        </div>
      </section>

      <CtaBanner head="See it on your units." sub="Book a 30-minute walkthrough with our team." />
    </>
  );
}
