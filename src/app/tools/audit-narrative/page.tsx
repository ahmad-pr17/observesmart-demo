"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { metricsFor, RANGES, type AuditResult, type RangeKey } from "@/lib/ai/audit-narrative";
import { Icon } from "@/components/Icon";

function Stat({ label, value, alert }: { label: string; value: string; alert?: boolean }) {
  return (
    <div className="rounded-[var(--radius-card)] border border-hairline bg-surface p-4">
      <div className={`font-mono text-[26px] font-medium tabular-nums leading-none ${alert ? "text-alert" : "text-ink"}`}>{value}</div>
      <div className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.05em] text-muted">{label}</div>
    </div>
  );
}

export default function AuditNarrativePage() {
  const [range, setRange] = useState<RangeKey>("30d");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<(AuditResult & { notice?: string }) | null>(null);
  const [narrative, setNarrative] = useState("");
  const [copied, setCopied] = useState(false);

  const m = useMemo(() => metricsFor(range), [range]);

  async function generate() {
    setLoading(true);
    setError(null);
    setCopied(false);
    try {
      const res = await fetch("/api/audit-narrative", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ range }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const data = (await res.json()) as AuditResult & { notice?: string };
      setResult(data);
      setNarrative(data.narrative);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function copy() {
    const text = narrative + (result?.areas.length ? "\n\nAreas to address:\n" + result.areas.map((a) => `• ${a}`).join("\n") : "");
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <>
      <section className="page-hero pb-8 pt-[70px]">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 font-mono text-[12px] uppercase tracking-[0.05em] text-muted">
            <Link href="/" className="hover:text-blue-deep">Home</Link>
            <span className="opacity-50">/</span>
            <span>AI Tools</span>
            <span className="opacity-50">/</span>
            <span>Audit Narrative</span>
          </nav>
          <span className="kicker">AI decision support</span>
          <h1 className="mt-4 max-w-[16em] text-[clamp(32px,4.4vw,48px)]">Audit &amp; compliance narrative generator</h1>
          <p className="mt-[18px] max-w-[42em] text-[19px] text-muted">
            Turns a date range of proximity-verified compliance data into a survey-ready narrative and a clean summary.{" "}
            <span className="font-medium text-blue-deep">A draft for the compliance team to review — it documents compliance, it does not certify clinical quality.</span>
          </p>
        </div>
      </section>

      <section className="pb-[80px]">
        <div className="wrap">
          {/* controls */}
          <div className="mb-6 flex flex-wrap items-end gap-4">
            <div>
              <label htmlFor="range" className="mb-2 block font-mono text-[11.5px] font-medium uppercase tracking-[0.04em] text-muted">Reporting period</label>
              <select
                id="range"
                value={range}
                onChange={(e) => { setRange(e.target.value as RangeKey); setResult(null); }}
                className="rounded-[9px] border border-hairline bg-surface px-3.5 py-2.5 text-[15px] text-ink focus:border-blue focus:outline-none"
              >
                {RANGES.map((r) => <option key={r.key} value={r.key}>{r.label}</option>)}
              </select>
            </div>
            <button type="button" onClick={generate} disabled={loading} className="btn btn-primary disabled:opacity-60">
              {loading ? (<><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Generating…</>) : (<><Icon name="clipboard" className="h-4 w-4" /> Generate audit narrative</>)}
            </button>
          </div>

          {/* metric cards */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            <Stat label="Observations" value={m.totalObservations.toLocaleString("en-US")} />
            <Stat label="On-time rate" value={`${m.onTimeRate.toFixed(1)}%`} />
            <Stat label="Late" value={m.late.toLocaleString("en-US")} />
            <Stat label="Missed" value={m.missed.toLocaleString("en-US")} alert={m.missed > 0} />
            <Stat label="1:1 adherence" value={`${m.oneToOneAdherence.toFixed(1)}%`} />
            <Stat label="EoC completion" value={`${m.eocCompletion.toFixed(1)}%`} />
          </div>

          {/* per-unit bars */}
          <div className="mt-8 rounded-[var(--radius-card)] border border-hairline bg-surface p-6">
            <div className="mb-4 font-mono text-[11.5px] font-medium uppercase tracking-[0.04em] text-muted">On-time rate by unit</div>
            <div className="space-y-3">
              {m.units.map((u) => (
                <div key={u.unit} className="grid grid-cols-[minmax(120px,180px)_1fr_auto] items-center gap-4">
                  <span className="text-[14px] text-ink">{u.unit}</span>
                  <span className="h-2.5 overflow-hidden rounded-full bg-bg">
                    <span className={`block h-full rounded-full ${u.missed > 0 ? "bg-alert" : u.onTimeRate < 99 ? "bg-brand" : "bg-blue"}`} style={{ width: `${u.onTimeRate}%` }} />
                  </span>
                  <span className="font-mono text-[13px] tabular-nums text-muted">{u.onTimeRate.toFixed(1)}%</span>
                </div>
              ))}
            </div>
          </div>

          {error && <p className="mt-4 rounded-[9px] border border-alert/30 bg-alert/[0.07] p-3 text-[14px] text-alert">{error}</p>}

          {/* narrative */}
          {result && (
            <div className="mt-8 rounded-[var(--radius-card)] border border-hairline bg-surface p-6">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.05em] ${result.source === "anthropic" ? "bg-blue/10 text-blue-deep" : "bg-hairline text-muted"}`}>
                    {result.source === "anthropic" ? "Live model" : "Simulated"}
                  </span>
                  {result.notice && <span className="text-[12px] text-muted">{result.notice}</span>}
                </div>
                <button type="button" onClick={copy} className="btn btn-ghost !py-2 !text-[13px]">{copied ? "Copied ✓" : "Copy"}</button>
              </div>

              <label htmlFor="narr" className="mb-2 block font-mono text-[11.5px] font-medium uppercase tracking-[0.04em] text-muted">Survey narrative (editable)</label>
              <textarea id="narr" value={narrative} onChange={(e) => setNarrative(e.target.value)} rows={10} className="w-full resize-y rounded-[9px] border border-hairline bg-bg p-4 text-[15px] leading-relaxed text-ink focus:border-blue focus:bg-white focus:outline-none" />

              <div className="mt-5">
                <div className="mb-2 font-mono text-[11.5px] font-medium uppercase tracking-[0.04em] text-muted">Areas to address</div>
                {result.areas.length === 0 ? (
                  <p className="rounded-[9px] border border-blue/30 bg-blue/[0.06] p-3 text-[14px] text-blue-deep">No units fell below the on-time threshold this period.</p>
                ) : (
                  <ul className="space-y-1.5">
                    {result.areas.map((a, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-[14.5px] text-ink">
                        <Icon name="flag" className="mt-0.5 h-4 w-4 flex-none text-brand-deep" /> {a}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <p className="mt-5 border-t border-hairline pt-4 text-[12px] leading-relaxed text-muted">
                Draft for the compliance team to review. States only what the aggregated data supports; describes documented compliance with observation protocols and does not certify clinical quality of care.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
