import type { ReactNode } from "react";
import { CountUp } from "./CountUp";
import { Reveal } from "./Reveal";

type Stat = { value: number; prefix?: string; suffix?: string; caption: ReactNode };

const HOME_STATS: Stat[] = [
  { value: 2, suffix: "B+", caption: "validated patient observations logged" },
  { value: 50, suffix: "%", caption: <>fewer orders for 1:1 observation<br />— Beacon Behavioral Health</> },
  { value: 50, suffix: "%", caption: <>fewer inpatient incidents<br />— Rogers Behavioral Health</> },
];

const gaugeStyle: React.CSSProperties = {
  height: 14,
  marginBottom: 30,
  background:
    "repeating-linear-gradient(to right, rgba(255,255,255,.28) 0 1px, transparent 1px 15px), linear-gradient(rgba(255,255,255,.16), rgba(255,255,255,.16)) left bottom / 100% 1px no-repeat",
  WebkitMaskImage: "linear-gradient(to bottom, transparent 0, #000 100%)",
  maskImage: "linear-gradient(to bottom, transparent 0, #000 100%)",
};

export function ProofBand({
  stats = HOME_STATS,
  trusted = "Trusted by 500+ healthcare organizations nationwide",
}: {
  stats?: Stat[];
  trusted?: string;
}) {
  return (
    <div className="rounded-[22px] bg-ink px-11 pb-10 pt-[46px] text-white">
      <p className="mb-[34px] text-center font-mono text-[12.5px] uppercase tracking-[0.08em] text-white/60">{trusted}</p>
      <div style={gaugeStyle} aria-hidden="true" />
      <div className="grid gap-8 md:grid-cols-3">
        {stats.map((s, i) => (
          <Reveal
            delay={i * 0.12}
            key={i}
            className={`text-center md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-white/10 ${
              i > 0 ? "border-t border-white/10 pt-7 md:border-t-0 md:pt-0" : ""
            }`}
          >
            <div className="font-mono text-[clamp(40px,5.4vw,58px)] font-medium leading-none tracking-[-0.02em] tabular-nums">
              <CountUp value={s.value} prefix={s.prefix} />
              <span className="text-[0.58em] text-sky">{s.suffix}</span>
            </div>
            <div className="mx-auto mt-3.5 text-[14.5px] leading-[1.5] text-white/70">{s.caption}</div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
