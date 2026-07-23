import type { Metadata } from "next";
import { DemoForm } from "@/components/DemoForm";
import { Breadcrumb, TrustStrip } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Book a demo",
  description: "Request a 30-minute ObservSMART demo tailored to your units and compliance goals.",
};

const POINTS = [
  "A working walkthrough on your workflow, not a slide deck",
  "ROI framing from real deployments (~$26/patient/day)",
  "EHR-integration and stand-alone options",
];

export default function Page() {
  return (
    <>
      <section className="pt-[70px]">
        <div className="wrap">
          <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "Book a demo" }]} />
        </div>
      </section>

      <section className="pb-[76px] pt-3">
        <div className="wrap grid items-start gap-[52px] lg:grid-cols-2">
          <Reveal>
            <span className="kicker">Book a demo</span>
            <h2 className="mt-4 text-[clamp(30px,4vw,44px)]">See a proximity-verified round in about 30 minutes.</h2>
            <p className="mt-[18px] max-w-[26em] text-[18px] text-muted">
              Tell us about your units and we’ll tailor the walkthrough to your safety and compliance goals.
            </p>
            <ul className="mt-7 grid gap-3">
              {POINTS.map((p) => (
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

      <TrustStrip />
    </>
  );
}
