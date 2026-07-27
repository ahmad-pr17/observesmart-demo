import type { Metadata } from "next";
import { ROICalculator } from "@/components/ROICalculator";
import { Breadcrumb, CtaBanner } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "ROI Calculator",
  description: "Estimate the annual savings from reducing 1:1 observation with ObservSMART.",
};

export default function Page() {
  return (
    <>
      <section className="page-hero pb-14 pt-[70px]">
        <div className="wrap">
          <Breadcrumb items={[{ href: "/", label: "Home" }, { href: "/pricing", label: "Pricing" }, { label: "ROI Calculator" }]} />
          <Reveal>
            <span className="kicker">ROI Calculator</span>
            <h1 className="mt-4 max-w-[15em] text-[clamp(34px,4.8vw,54px)]">What is verified 1:1 reduction worth to you?</h1>
            <p className="mt-[22px] max-w-[34em] text-[20px] leading-[1.5] text-muted">
              Partners cut orders for constant observation by up to 50%.{" "}
              <span className="font-medium text-blue-deep">Move the sliders to estimate your annual savings.</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-[76px] pt-3.5">
        <div className="wrap">
          <ROICalculator />
        </div>
      </section>

      <CtaBanner head="See these numbers on your real data." sub="Book a demo and we’ll validate the estimate against your units." />
    </>
  );
}
