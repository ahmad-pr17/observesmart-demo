"use client";

import { useState } from "react";
import Link from "next/link";
import { generatePatients, type Handoff, type Patient } from "@/lib/ai/shift-handoff";
import { Icon } from "@/components/Icon";

const bandClass: Record<string, string> = {
  High: "border-alert/40 bg-alert/[0.07] text-alert",
  Elevated: "border-brand/40 bg-brand/[0.08] text-brand-deep",
  Watch: "border-blue/35 bg-blue/[0.08] text-blue-deep",
};

export default function ShiftHandoffPage() {
  const [patients] = useState<Patient[]>(() => generatePatients());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<(Handoff & { notice?: string }) | null>(null);
  const [summary, setSummary] = useState("");
  const [accepted, setAccepted] = useState(false);

  async function generate() {
    setLoading(true);
    setError(null);
    setAccepted(false);
    try {
      const res = await fetch("/api/shift-handoff", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ patients }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const data = (await res.json()) as Handoff & { notice?: string };
      setResult(data);
      setSummary(data.summary);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong generating the handoff.");
    } finally {
      setLoading(false);
    }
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
            <span>Shift Handoff</span>
          </nav>
          <span className="kicker">AI decision support</span>
          <h1 className="mt-4 max-w-[16em] text-[clamp(32px,4.4vw,48px)]">Shift-summary &amp; handoff generator</h1>
          <p className="mt-[18px] max-w-[42em] text-[19px] text-muted">
            Turns a shift&apos;s proximity-verified observation data into a plain-English handoff — a unit summary, a prioritized
            watch-list, and factual compliance flags. <span className="font-medium text-blue-deep">The charge nurse reviews and edits before accepting.</span>
          </p>
        </div>
      </section>

      <section className="pb-[80px]">
        <div className="wrap grid items-start gap-8 lg:grid-cols-[1fr_1fr]">
          {/* LEFT — data */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-sans text-[15px] font-bold uppercase tracking-[0.04em] text-muted">Shift observation data</h2>
              <span className="mono-label text-[11px]">{patients.length} patients · synthetic</span>
            </div>
            <div className="overflow-hidden rounded-[var(--radius-card)] border border-hairline bg-surface">
              <div className="max-h-[520px] overflow-auto">
                <table className="w-full border-collapse text-[13px]">
                  <thead className="sticky top-0 bg-bg">
                    <tr className="text-left font-mono text-[10.5px] uppercase tracking-[0.04em] text-muted">
                      <th className="px-3 py-2.5 font-medium">Room</th>
                      <th className="px-3 py-2.5 font-medium">Patient</th>
                      <th className="px-3 py-2.5 font-medium">Int.</th>
                      <th className="px-3 py-2.5 font-medium">Late</th>
                      <th className="px-3 py-2.5 font-medium">Missed</th>
                      <th className="px-3 py-2.5 font-medium">Precautions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {patients.map((p) => (
                      <tr key={p.room} className="border-t border-hairline">
                        <td className="px-3 py-2.5 font-mono tabular-nums text-ink">{p.room}</td>
                        <td className="px-3 py-2.5 text-ink">{p.name}</td>
                        <td className="px-3 py-2.5 font-mono text-muted">{p.interval}</td>
                        <td className={`px-3 py-2.5 font-mono tabular-nums ${p.late ? "text-brand-deep" : "text-muted"}`}>{p.late}</td>
                        <td className={`px-3 py-2.5 font-mono tabular-nums font-semibold ${p.missed ? "text-alert" : "text-muted"}`}>{p.missed}</td>
                        <td className="px-3 py-2.5 text-muted">{p.precautions.join(", ") || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <button type="button" onClick={generate} disabled={loading} className="btn btn-primary mt-4 w-full disabled:opacity-60">
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Generating…
                </>
              ) : (
                <>
                  <Icon name="signal" className="h-4 w-4" /> Generate handoff
                </>
              )}
            </button>
            {error && <p className="mt-3 rounded-[9px] border border-alert/30 bg-alert/[0.07] p-3 text-[14px] text-alert">{error}</p>}
          </div>

          {/* RIGHT — handoff */}
          <div className="lg:sticky lg:top-[90px]">
            <h2 className="mb-3 font-sans text-[15px] font-bold uppercase tracking-[0.04em] text-muted">Generated handoff</h2>
            <div className="rounded-[var(--radius-card)] border border-hairline bg-surface p-6">
              {!result && !loading && (
                <p className="py-12 text-center text-[15px] text-muted">
                  Review the shift data, then generate a handoff for the oncoming charge nurse.
                </p>
              )}
              {loading && <p className="py-12 text-center text-[15px] text-muted">Reading the shift&apos;s verified observations…</p>}

              {result && (
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.05em] ${result.source === "anthropic" ? "bg-blue/10 text-blue-deep" : "bg-hairline text-muted"}`}>
                      {result.source === "anthropic" ? "Live model" : "Simulated"}
                    </span>
                    {result.notice && <span className="text-[12px] text-muted">{result.notice}</span>}
                  </div>

                  <div>
                    <label htmlFor="summary" className="mb-2 block font-mono text-[11.5px] font-medium uppercase tracking-[0.04em] text-muted">Unit summary (editable)</label>
                    <textarea
                      id="summary"
                      value={summary}
                      onChange={(e) => { setSummary(e.target.value); setAccepted(false); }}
                      rows={5}
                      className="w-full resize-y rounded-[9px] border border-hairline bg-bg p-3.5 text-[15px] leading-relaxed text-ink focus:border-blue focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <div className="mb-2 font-mono text-[11.5px] font-medium uppercase tracking-[0.04em] text-muted">Prioritized watch-list</div>
                    <ul className="space-y-2">
                      {result.watchlist.map((w, i) => (
                        <li key={i} className="flex items-start gap-3 rounded-[9px] border border-hairline p-3">
                          <span className={`mt-0.5 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.04em] ${bandClass[w.band]}`}>{w.band}</span>
                          <span className="text-[14.5px]">
                            <strong className="font-semibold text-ink">{w.room} · {w.name}</strong>
                            <span className="text-muted"> — {w.reason}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="mb-2 font-mono text-[11.5px] font-medium uppercase tracking-[0.04em] text-muted">Compliance flags</div>
                    {result.flags.length === 0 ? (
                      <p className="rounded-[9px] border border-blue/30 bg-blue/[0.06] p-3 text-[14px] text-blue-deep">
                        All required observations completed this shift.
                      </p>
                    ) : (
                      <ul className="space-y-1.5">
                        {result.flags.map((f, i) => (
                          <li key={i} className="flex items-center gap-2.5 text-[14px]">
                            <Icon name="bell" className={`h-4 w-4 flex-none ${f.type === "missed" ? "text-alert" : "text-brand-deep"}`} />
                            <span><strong className="font-semibold text-ink">{f.room} · {f.name}</strong> <span className={f.type === "missed" ? "text-alert" : "text-muted"}>— {f.detail}</span></span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="flex items-center gap-3 border-t border-hairline pt-4">
                    <button type="button" onClick={() => setAccepted(true)} className="btn btn-primary">Accept handoff</button>
                    <button type="button" onClick={generate} className="btn btn-ghost">Regenerate</button>
                    {accepted && <span className="font-mono text-[12px] uppercase tracking-[0.04em] text-blue-deep">✓ Accepted by charge nurse</span>}
                  </div>

                  <p className="text-[12px] leading-relaxed text-muted">
                    Summarizes logged, proximity-verified observation data. Decision support only — it does not diagnose or
                    replace clinical judgment. Review and edit before accepting.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
