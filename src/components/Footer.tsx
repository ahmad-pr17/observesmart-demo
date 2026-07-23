import Link from "next/link";

const COLS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Product",
    links: [
      { href: "/products/patient-rounding", label: "Patient Rounding" },
      { href: "/products/one-to-one", label: "ObservSMART 1:1" },
      { href: "/products/environment-of-care", label: "Environment of Care" },
      { href: "/products/smartsense", label: "SMARTsense" },
      { href: "/products/observsmart360", label: "ObservSMART360" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/case-studies", label: "Case Studies" },
      { href: "/news", label: "News" },
      { href: "/pricing", label: "Pricing" },
      { href: "/learn-more", label: "Book a demo" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/tools", label: "AI Tools" },
      { href: "/roi-calculator", label: "ROI Calculator" },
      { href: "/trust", label: "Trust & Security" },
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/security-policy", label: "Security Policy" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="wrap py-14">
        <div className="grid gap-9 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <span className="text-[19px] font-bold tracking-[-0.02em] text-white">
              Observ<span className="text-brand">SMART</span>
            </span>
            <p className="mt-3.5 max-w-[24em] text-sm leading-relaxed">
              Proximity-verified patient safety by InvisALERT Solutions. Turning every safety observation into a record you can trust.
            </p>
            <p className="mt-3.5 text-[13px] leading-relaxed text-white/60">
              InvisALERT Solutions
              <br />
              21 W Washington St, Suite E&amp;F
              <br />
              West Chester, PA 19380
            </p>
          </div>
          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-[13px] font-bold uppercase tracking-[0.06em] text-white">{col.title}</h4>
              {col.links.map((l) => (
                <Link key={l.label} href={l.href} className="block py-[5px] text-[14.5px] text-white/70 transition-colors hover:text-white">
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-10 border-t border-white/10 pt-5">
          <p className="mb-3 text-[12px] text-white/50">
            Demo rebuild for evaluation and portfolio purposes. Not affiliated with, endorsed by, or an official site of InvisALERT
            Solutions. Product names, statistics, and quotes are used illustratively.
          </p>
          <div className="flex flex-wrap justify-between gap-3 text-[13px]">
            <span>© 2026 InvisALERT Solutions, Inc. Referenced for demonstration only.</span>
            <span>HITRUST Certified · HIPAA Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
