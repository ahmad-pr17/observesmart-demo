import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import { Reveal } from "./Reveal";
import { TRUST_STRIP, type Feature } from "@/lib/content";

export function Accent({ children }: { children: ReactNode }) {
  return <span className="text-blue">{children}</span>;
}

export function Breadcrumb({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 font-mono text-[12px] uppercase tracking-[0.05em] text-muted">
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && <span className="opacity-50">/</span>}
          {it.href ? (
            <Link href={it.href} className="text-muted transition-colors hover:text-blue-deep">
              {it.label}
            </Link>
          ) : (
            <span>{it.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function PageHero({
  kicker,
  title,
  promise,
  promiseAccent,
  crumb,
  children,
  actions,
}: {
  kicker: string;
  title: ReactNode;
  promise?: string;
  promiseAccent?: string;
  crumb?: { href?: string; label: string }[];
  children?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <section className="page-hero pt-[70px] pb-14">
      <div className="wrap">
        {crumb && <Breadcrumb items={crumb} />}
        <Reveal>
          <span className="kicker">{kicker}</span>
          <h1 className="mt-4 max-w-[15em] text-[clamp(34px,4.8vw,54px)]">{title}</h1>
          {promise && (
            <p className="mt-[22px] max-w-[34em] text-[20px] leading-[1.5] text-muted">
              {promise} {promiseAccent && <span className="font-medium text-blue-deep">{promiseAccent}</span>}
            </p>
          )}
          {children}
          {actions && <div className="mt-8 flex flex-wrap gap-3.5">{actions}</div>}
        </Reveal>
      </div>
    </section>
  );
}

export function SectionHead({
  kicker,
  title,
  lede,
  center,
}: {
  kicker: string;
  title: ReactNode;
  lede?: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-11 max-w-[34em] ${center ? "mx-auto text-center" : ""}`}>
      <span className={`kicker ${center ? "justify-center" : ""}`}>{kicker}</span>
      <h2 className="mt-4 text-[clamp(28px,3.6vw,40px)]">{title}</h2>
      {lede && <p className={`mt-4 text-[18px] text-muted ${center ? "mx-auto" : ""}`}>{lede}</p>}
    </div>
  );
}

export function FeatureList({ features, cols = 1 }: { features: Feature[]; cols?: 1 | 2 }) {
  return (
    <div className={`grid gap-x-9 ${cols === 2 ? "sm:grid-cols-2" : ""}`}>
      {features.map((f, i) => (
        <Reveal
          as="div"
          delay={Math.min(i * 0.05, 0.3)}
          key={f.title + i}
          className="grid grid-cols-[auto_1fr] items-start gap-3.5 border-b border-hairline py-[15px] last:border-b-0"
        >
          <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-[9px] bg-blue/[0.09] text-blue">
            <Icon name={f.icon} className="h-[18px] w-[18px]" />
          </span>
          <span>
            <span className="block font-semibold text-[15.5px] text-ink">{f.title}</span>
            <span className="mt-0.5 block text-[14.5px] text-muted">{f.desc}</span>
          </span>
        </Reveal>
      ))}
    </div>
  );
}

export function ProofPoint({ fig, text, src }: { fig: string; text: string; src: string }) {
  return (
    <div className="grid items-center gap-5 rounded-[var(--radius-card)] border border-blue/25 bg-blue/[0.05] p-7 sm:grid-cols-[auto_1fr] sm:gap-[22px]">
      <div className="font-mono text-[clamp(34px,5vw,46px)] font-medium leading-none tracking-[-0.02em] text-blue-deep tabular-nums">
        {fig}
      </div>
      <div className="text-[15.5px] text-ink">
        {text}
        <span className="mt-1.5 block font-mono text-[12px] uppercase tracking-[0.03em] text-muted">{src}</span>
      </div>
    </div>
  );
}

export function CtaBanner({ head, sub }: { head: string; sub: string }) {
  return (
    <section className="border-t border-hairline bg-surface py-[84px]">
      <div className="wrap">
        <Reveal className="mx-auto max-w-[40em] text-center">
          <span className="kicker justify-center">Book a demo</span>
          <h2 className="mt-4 text-[clamp(28px,3.6vw,40px)]">{head}</h2>
          <p className="mx-auto mb-7 mt-4 text-[18px] text-muted">{sub}</p>
          <Link href="/learn-more" className="btn btn-primary">
            Book a demo
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function TrustStrip() {
  return (
    <div className="border-y border-hairline bg-surface">
      <div className="wrap flex flex-wrap justify-center gap-x-10 gap-y-3.5 py-[26px]">
        {TRUST_STRIP.map((t) => (
          <span key={t.label} className="inline-flex items-center gap-2.5 text-[14.5px] font-medium text-ink">
            <Icon name={t.icon} className="h-[17px] w-[17px] text-blue" />
            {t.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function IconBadge({ name }: { name: IconName }) {
  return (
    <span className="mb-4 grid h-10 w-10 place-items-center rounded-[10px] bg-blue/[0.09] text-blue">
      <Icon name={name} className="h-5 w-5" />
    </span>
  );
}
