"use client";

import NumberFlow from "@number-flow/react";
import { useMemo, useState } from "react";

function Slider({
  id, label, min, max, step, value, unit, hint, onChange,
}: {
  id: string; label: string; min: number; max: number; step: number; value: number; unit: string; hint: string; onChange: (v: number) => void;
}) {
  return (
    <div className="mb-6 last:mb-0">
      <div className="mb-2.5 flex items-baseline justify-between font-mono text-[12px] uppercase tracking-[0.04em] text-muted">
        <label htmlFor={id}>{label}</label>
        <span className="text-[15px] font-semibold text-blue-deep">
          {value}
          {unit}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(+e.target.value)}
        className="h-1.5 w-full cursor-pointer [accent-color:var(--color-brand)]"
      />
      <div className="mt-[7px] text-[12.5px] text-muted">{hint}</div>
    </div>
  );
}


export function ROICalculator() {
  const [census, setCensus] = useState(60);
  const [pct, setPct] = useState(15);
  const [cost, setCost] = useState(26);

  const { annual, daily, avoided } = useMemo(() => {
    const avoided = census * (pct / 100) * 0.5;
    const daily = avoided * cost;
    return { annual: daily * 365, daily, avoided };
  }, [census, pct, cost]);

  return (
    <div className="grid items-start gap-11 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="card rounded-[var(--radius-card)] p-[30px]">
        <Slider id="census" label="Average daily census" min={10} max={400} step={5} value={census} unit=" beds"
          hint="Patients under observation across your units on a typical day." onChange={setCensus} />
        <Slider id="pct" label="Share of census on 1:1" min={0} max={40} step={1} value={pct} unit="%"
          hint="Percent of patients currently on constant (1:1) observation." onChange={setPct} />
        <Slider id="cost" label="Net savings per 1:1 day avoided" min={20} max={35} step={1} value={cost} unit=" $"
          hint="Published range from case studies is $26–$29 per patient day." onChange={setCost} />
      </div>

      <div className="rounded-[var(--radius-card)] bg-ink p-[34px_30px] text-center text-white lg:sticky lg:top-[90px]">
        <div className="font-mono text-[12px] uppercase tracking-[0.08em] text-white/60">Estimated annual savings</div>
        <div className="mt-2 font-mono text-[clamp(42px,6.5vw,62px)] font-medium leading-[1.05] tracking-[-0.03em] tabular-nums">
          <span className="text-[0.5em] text-sky">$</span>
          <NumberFlow value={Math.round(annual)} />
        </div>
        <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-2 text-left">
          <div className="border-t border-white/15 pt-3.5">
            <div className="font-mono text-[22px] tabular-nums"><NumberFlow value={Math.round(daily)} prefix="$" /></div>
            <div className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.05em] text-white/60">Savings / day</div>
          </div>
          <div className="border-t border-white/15 pt-3.5">
            <div className="font-mono text-[22px] tabular-nums"><NumberFlow value={Math.round(avoided * 10) / 10} /></div>
            <div className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.05em] text-white/60">1:1 days avoided / day</div>
          </div>
        </div>
        <p className="mt-[22px] text-left text-[12.5px] leading-[1.6] text-white/50">
          Estimate only. Assumes a 50% reduction in 1:1 orders — the result reported by Beacon Behavioral Health — applied to your
          inputs. Not a guarantee; actual results vary by unit, acuity, and staffing.
        </p>
      </div>
    </div>
  );
}
