import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for ObservSMART by InvisALERT Solutions.",
};

export default function Page() {
  return (
    <>
      <section className="page-hero pb-14 pt-[70px]">
        <div className="wrap">
          <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "Privacy Policy" }]} />
          <Reveal>
            <span className="kicker">Legal</span>
            <h1 className="mt-4 text-[clamp(34px,4.8vw,54px)]">Privacy Policy</h1>
          </Reveal>
        </div>
      </section>
      <section className="pb-[76px]">
        <div className="wrap prose-b max-w-[46em]">
          <p>ObservSMART is HIPAA compliant and HITRUST certified. This placeholder describes how InvisALERT Solutions handles information collected through this site and the ObservSMART platform.</p>
          <p>This demo build does not collect or transmit personal data. Demo-request fields are validated in the browser only and are not sent anywhere. A production deployment would document data collection, use, retention, and your rights in full here.</p>
          <p>For questions, contact InvisALERT Solutions, 21 W Washington St, Suite E&amp;F, West Chester, PA 19380.</p>
        </div>
      </section>
    </>
  );
}
