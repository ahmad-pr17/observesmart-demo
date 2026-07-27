import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Security Policy",
  description: "Security Policy for ObservSMART by InvisALERT Solutions.",
};

export default function Page() {
  return (
    <>
      <section className="page-hero pb-14 pt-[70px]">
        <div className="wrap">
          <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "Security Policy" }]} />
          <Reveal>
            <span className="kicker">Legal</span>
            <h1 className="mt-4 text-[clamp(34px,4.8vw,54px)]">Security Policy</h1>
          </Reveal>
        </div>
      </section>
      <section className="pb-[76px]">
        <div className="wrap prose-b max-w-[46em]">
          <p>ObservSMART is built for regulated healthcare environments. It is HITRUST certified and HIPAA compliant, with real-time compliance monitoring and 24/7 support.</p>
          <p>This placeholder stands in for a full security policy covering data encryption, access controls, breach response, and vendor assessment. A production deployment would detail those controls here.</p>
          <p>Report a security concern to InvisALERT Solutions, 21 W Washington St, Suite E&amp;F, West Chester, PA 19380.</p>
        </div>
      </section>
    </>
  );
}
