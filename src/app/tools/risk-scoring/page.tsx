"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { type Band, type RiskResult } from "@/lib/ai/risk-scoring";
import { Icon } from "@/components/Icon";

const bandStyle: Record<Band, string> = {
  High: "border-alert/40 bg-alert/[0.06]",
  Elevated: "border-brand/40 bg-brand/[0.05]",
  Watch: "border-hairline bg-surface",
};
const bandTag: Record<Band, string> = {
  High: "bg-alert text-white",
  Elevated: "bg-brand text-white",
  Watch: "bg-blue/10 text-blue-deep",
};

type Override = "acknowledged" | "dismissed";

export default function RiskScoringPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<(RiskResult & { notice?: string }) | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [overrides, setOverrides] = useState<Record<string, Override>>({});

  async function run() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/risk-scoring", { method: "POST" });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      setResult((await res.json()) as RiskResult & { notice?: string });
    } catch (e) {
      setError(e instanceof Error ? e.message : "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { run(); }, []);

  return (
    <>
      <section className="page-hero pb-6 pt-[70px]">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 font-mono text-[12px] uppercase tracking-[0.05em] text-muted">
            <Link href="/" className="hover:text-blue-deep">Home</Link>
            <span className="opacity-50">/</span>
            <span>AI Tools</span>
            <span className="opacity-50">/</span>
            <span>Risk Scoring</span>
          </nav>
          <span className="kicker">AI decision support · Proof of concept</span>
          <h1 className="mt-4 max-w-[16em] text-[clamp(32px,4.4vw,48px)]">Predictive patient-risk scoring</h1>
          <p className="mt-[18px] max-w-[42em] text-[19px] text-muted">
            Surfaces patients whose observation patterns resemble those historically associated with elevated near-term risk, so
            staff can prioritize attention. <span className="font-medium text-blue-deep">It augments — never replaces — sensor alerting and clinical judgment.</span>
          </p>
        </div>
      </section>

      {/* POC disclaimer banner */}
      <section className="pb-8">
        <div className="wrap">
          <div className="flex items-start gap-3 rounded-[var(--radius-card)] border border-brand/40 bg-brand/[0.06] p-5">
            <Icon name="flag" className="mt-0.5 h-5 w-5 flex-none text-brand-deep" />
            <div className="text-[14px] leading-relaxed text-ink">
              <strong className="font-semibold">Proof of concept — not for clinical use.</strong> This view uses qualitative bands (Watch / Elevated / High), never a numeric probability presented as clinical fact.
              A production version would require clinical validation on historical data, a bias/fairness review across demographics, and a regulatory assessment (a risk-prediction tool that influences care may be regulated as clinical decision-support software).
            </div>
          </div>
        </div>
      </section>

      <section className="pb-[80px]">
        <div className="wrap max-w-[900px]">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-sans text-[15px] font-bold uppercase tracking-[0.04em] text-muted">Prioritized patients</h2>
            <button type="button" onClick={run} disabled={loading} className="btn btn-ghost !py-2 !text-[13px] disabled:opacity-60">
              {loading ? "Analyzing…" : "Re-run"}
            </button>
          </div>

          {error && <p className="rounded-[9px] border border-alert/30 bg-alert/[0.07] p-3 text-[14px] text-alert">{error}</p>}
          {loading && !result && <p className="py-12 text-center text-[15px] text-muted">Analyzing observation patterns…</p>}

          {result && (
            <>
              {result.notice && <p className="mb-3 text-[12px] text-muted">{result.notice}</p>}
              <ul className="space-y-2.5">
                {result.patients.map((p) => {
                  const isOpen = open === p.room;
                  const ov = overrides[p.room];
                  return (
                    <li key={p.room} className={`rounded-[var(--radius-card)] border ${bandStyle[p.band]} ${ov ? "opacity-60" : ""}`}>
                      <button type="button" onClick={() => setOpen(isOpen ? null : p.room)} className="flex w-full items-center gap-3 p-4 text-left">
                        <span className={`rounded-full px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.05em] ${bandTag[p.band]}`}>{p.band}</span>
                        <span className="flex-1">
                          <strong className="font-semibold text-ink">Room {p.room} · {p.name}</strong>
                          <span className="ml-2 text-[13px] text-muted">{p.signals.length} contributing signals</span>
                        </span>
                        {ov && <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-muted">{ov} — override recorded</span>}
                        <Icon name="arrowRight" className={`h-4 w-4 text-muted transition-transform ${isOpen ? "rotate-90" : ""}`} />
                      </button>

                      {isOpen && (
                        <div className="border-t border-hairline/70 px-4 pb-4 pt-3">
                          <div className="mb-3">
                            <div className="mb-1.5 font-mono text-[10.5px] uppercase tracking-[0.05em] text-muted">Why this flag (contributing signals)</div>
                            <ul className="grid gap-1 sm:grid-cols-2">
                              {p.signals.map((s, i) => (
                                <li key={i} className="flex items-start gap-2 text-[13.5px] text-ink">
                                  <Icon name="signal" className="mt-0.5 h-3.5 w-3.5 flex-none text-blue" /> {s}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <p className="mb-1 text-[14px] text-ink"><span className="font-semibold">Rationale:</span> <span className="text-muted">{p.rationale}</span></p>
                          <p className="mb-3 text-[14px] text-ink"><span className="font-semibold">Suggested action:</span> <span className="text-muted">{p.action}</span></p>
                          <div className="flex items-center gap-2.5 border-t border-hairline/70 pt-3">
                            <button type="button" onClick={() => setOverrides((o) => ({ ...o, [p.room]: "acknowledged" }))} className="btn btn-ghost !py-2 !text-[13px]">Acknowledge</button>
                            <button type="button" onClick={() => setOverrides((o) => ({ ...o, [p.room]: "dismissed" }))} className="btn btn-ghost !py-2 !text-[13px]">Dismiss flag</button>
                            <span className="ml-1 text-[12px] text-muted">A clinician can override any flag; the override is recorded.</span>
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 flex items-center gap-2">
                <span className={`inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.05em] ${result.source === "anthropic" ? "bg-blue/10 text-blue-deep" : "bg-hairline text-muted"}`}>
                  {result.source === "anthropic" ? "Live model" : "Simulated"}
                </span>
              </div>

              <p className="mt-5 text-[12px] leading-relaxed text-muted">
                Decision support only: this does not diagnose, does not predict outcomes with certainty, and does not replace clinical assessment. Every flag shows its contributing signals so staff can judge it, and any flag can be dismissed or acknowledged.
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
