"use client";

import { useState } from "react";
import Link from "next/link";
import { EXAMPLES, type Answer } from "@/lib/ai/ask-your-data";
import { Icon } from "@/components/Icon";

type Turn = { question: string; answer?: Answer & { notice?: string }; pending?: boolean; error?: string };

export default function AskYourDataPage() {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);

  async function ask(question: string) {
    const q = question.trim();
    if (!q || busy) return;
    setInput("");
    setBusy(true);
    const idx = turns.length;
    setTurns((t) => [...t, { question: q, pending: true }]);
    try {
      const res = await fetch("/api/ask-your-data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const data = (await res.json()) as Answer & { notice?: string };
      setTurns((t) => t.map((turn, i) => (i === idx ? { ...turn, pending: false, answer: data } : turn)));
    } catch (e) {
      setTurns((t) => t.map((turn, i) => (i === idx ? { ...turn, pending: false, error: e instanceof Error ? e.message : "error" } : turn)));
    } finally {
      setBusy(false);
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
            <span>Ask Your Data</span>
          </nav>
          <span className="kicker">AI decision support</span>
          <h1 className="mt-4 max-w-[16em] text-[clamp(32px,4.4vw,48px)]">Ask-your-data analytics assistant</h1>
          <p className="mt-[18px] max-w-[42em] text-[19px] text-muted">
            Plain-English questions over your logged observation data — the &ldquo;data into action&rdquo; layer.{" "}
            <span className="font-medium text-blue-deep">Operational &amp; compliance analytics only; answers come from logged data and should be verified.</span>
          </p>
        </div>
      </section>

      <section className="pb-[80px]">
        <div className="wrap max-w-[840px]">
          <div className="rounded-[var(--radius-card)] border border-hairline bg-surface">
            {/* transcript */}
            <div className="max-h-[440px] min-h-[220px] space-y-5 overflow-auto p-6">
              {turns.length === 0 && (
                <div className="py-8 text-center">
                  <p className="text-[15px] text-muted">Ask a question about the unit&apos;s observation data, or try an example below.</p>
                </div>
              )}
              {turns.map((t, i) => (
                <div key={i} className="space-y-2.5">
                  <div className="flex justify-end">
                    <span className="max-w-[80%] rounded-2xl rounded-br-sm bg-blue px-4 py-2.5 text-[14.5px] text-white">{t.question}</span>
                  </div>
                  <div className="flex justify-start">
                    <div className="max-w-[88%] rounded-2xl rounded-bl-sm border border-hairline bg-bg px-4 py-3">
                      {t.pending && <span className="text-[14px] text-muted">Reading the logged data…</span>}
                      {t.error && <span className="text-[14px] text-alert">{t.error}</span>}
                      {t.answer && (
                        <>
                          <p className="text-[14.5px] leading-relaxed text-ink">{t.answer.answer}</p>
                          {t.answer.rows && t.answer.rows.data.length > 0 && (
                            <div className="mt-3 overflow-x-auto rounded-[8px] border border-hairline bg-surface">
                              <table className="w-full border-collapse text-[13px]">
                                <thead>
                                  <tr className="text-left font-mono text-[10.5px] uppercase tracking-[0.04em] text-muted">
                                    {t.answer.rows.columns.map((c) => <th key={c} className="px-3 py-2 font-medium">{c}</th>)}
                                  </tr>
                                </thead>
                                <tbody>
                                  {t.answer.rows.data.map((row, r) => (
                                    <tr key={r} className="border-t border-hairline">
                                      {row.map((cell, c) => <td key={c} className={`px-3 py-2 ${c === 0 ? "font-mono text-ink" : "text-muted"}`}>{cell}</td>)}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}
                          {t.answer.note && <p className="mt-2 text-[12.5px] text-muted">{t.answer.note}</p>}
                          <div className="mt-2 flex items-center gap-2">
                            <span className={`inline-flex items-center rounded-full px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.05em] ${t.answer.source === "anthropic" ? "bg-blue/10 text-blue-deep" : "bg-hairline text-muted"}`}>
                              {t.answer.source === "anthropic" ? "Live model" : "Simulated"}
                            </span>
                            {t.answer.notice && <span className="text-[11px] text-muted">{t.answer.notice}</span>}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* input */}
            <div className="border-t border-hairline p-4">
              <div className="flex gap-2.5">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") ask(input); }}
                  placeholder="Ask about on-time rates, late observations, precaution flags…"
                  className="flex-1 rounded-[9px] border border-hairline bg-bg px-3.5 py-2.5 text-[15px] text-ink focus:border-blue focus:bg-white focus:outline-none"
                />
                <button type="button" onClick={() => ask(input)} disabled={busy || !input.trim()} className="btn btn-primary disabled:opacity-60">
                  <Icon name="arrowRight" className="h-4 w-4" /> Ask
                </button>
              </div>
            </div>
          </div>

          {/* example chips */}
          <div className="mt-4 flex flex-wrap gap-2">
            {EXAMPLES.map((ex) => (
              <button key={ex} type="button" onClick={() => ask(ex)} disabled={busy} className="rounded-full border border-hairline bg-surface px-3.5 py-2 text-[13px] text-blue-deep transition-colors hover:border-blue/40 disabled:opacity-60">
                {ex}
              </button>
            ))}
          </div>

          <p className="mt-5 text-[12px] leading-relaxed text-muted">
            Answers are generated from logged, proximity-verified observation data and should be verified before action. This assistant provides operational and compliance analytics only — not clinical advice.
          </p>
        </div>
      </section>
    </>
  );
}
