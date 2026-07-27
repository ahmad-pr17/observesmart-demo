import type { Metadata } from "next";
import { ExperienceDemo } from "@/components/ExperienceDemo";
import { Breadcrumb, CtaBanner, TrustStrip } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Live Demo",
  description: "See what your staff actually use — the ObservSMART rounding tablet with its proximity gate, linked live to the nurse-station dashboard.",
};

export default function ExperiencePage() {
  return (
    <>
      <section className="page-hero pb-8 pt-[70px]">
        <div className="wrap">
          <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "Live Demo" }]} />
          <Reveal>
            <span className="kicker">Interactive · for your staff</span>
            <h1 className="mt-4 max-w-[16em] text-[clamp(32px,4.4vw,50px)]">What your staff actually use.</h1>
            <p className="mt-[18px] max-w-[44em] text-[19px] text-muted">
              This is the shift-floor experience: the rounding tablet an observer carries and the nurse-station dashboard a
              charge nurse watches. <span className="font-medium text-blue-deep">Try it — a check only logs when the patient&apos;s wearable is in range, and everything you do appears live on the station view.</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-[76px]">
        <div className="wrap">
          <Reveal>
            <ExperienceDemo />
          </Reveal>
        </div>
      </section>

      <TrustStrip />

      <CtaBanner head="See it on your units." sub="Book a 30-minute walkthrough and we'll tailor it to your workflow and intervals." />
    </>
  );
}
