import type { Metadata } from "next";
import { CapabilityGrid } from "@/components/CapabilityGrid";
import { Breadcrumb, CtaBanner, TrustStrip } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "How We Help",
  description: "Every ObservSMART capability, on one proximity-verified platform.",
};

export default function Page() {
  return (
    <>
      <section className="page-hero pb-14 pt-[70px]">
        <div className="wrap">
          <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "How We Help" }]} />
          <Reveal>
            <span className="kicker">Capabilities</span>
            <h1 className="mt-4 max-w-[15em] text-[clamp(34px,4.8vw,54px)]">One platform for every safety workflow on the unit.</h1>
            <p className="mt-[22px] max-w-[34em] text-[20px] leading-[1.5] text-muted">
              Every capability runs on the same proximity-verified foundation, and integrates with any EHR —{" "}
              <span className="font-medium text-blue-deep">or stands alone.</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-[76px]">
        <div className="wrap">
          <CapabilityGrid />
        </div>
      </section>

      <TrustStrip />

      <CtaBanner head="Not sure where to start?" sub="Tell us about your units and we’ll map the right capabilities to your goals." />
    </>
  );
}
