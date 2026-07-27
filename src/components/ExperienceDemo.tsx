"use client";

import NumberFlow from "@number-flow/react";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "./Icon";

type Interval = "q15" | "q30";
type Patient = {
  id: string;
  room: string;
  name: string;
  interval: Interval;
  precautions: { label: string; icon: IconName }[];
  dueIn: number; // seconds until next required check
  missed: boolean;
  lastCheck: string | null;
};

type Event = { id: number; kind: "verified" | "missed" | "assist"; text: string; time: string };

const RESET: Record<Interval, number> = { q15: 78, q30: 132 };

const INITIAL: Patient[] = [
  { id: "p1", room: "201", name: "Alcott", interval: "q15", precautions: [], dueIn: 44, missed: false, lastCheck: "3:31 PM" },
  { id: "p2", room: "202", name: "Rivera", interval: "q15", precautions: [{ label: "self-harm", icon: "shieldCheck" }], dueIn: 16, missed: false, lastCheck: "3:30 PM" },
  { id: "p3", room: "203", name: "Chen", interval: "q30", precautions: [{ label: "fall", icon: "bed" }], dueIn: 96, missed: false, lastCheck: "3:19 PM" },
  { id: "p4", room: "204", name: "Okafor", interval: "q15", precautions: [{ label: "elopement", icon: "run" }], dueIn: 7, missed: false, lastCheck: "3:29 PM" },
  { id: "p5", room: "205", name: "Delgado", interval: "q30", precautions: [], dueIn: 140, missed: false, lastCheck: "3:12 PM" },
  { id: "p6", room: "206", name: "Novak", interval: "q15", precautions: [{ label: "self-harm", icon: "shieldCheck" }, { label: "fall", icon: "bed" }], dueIn: 62, missed: false, lastCheck: "3:33 PM" },
];

const mmss = (s: number) => {
  const sign = s < 0 ? "-" : "";
  const a = Math.abs(s);
  return `${sign}${Math.floor(a / 60)}:${String(a % 60).padStart(2, "0")}`;
};
const nowLabel = () =>
  new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

function statusOf(p: Patient): { tone: "ok" | "soon" | "over"; label: string } {
  if (p.missed || p.dueIn <= 0) return { tone: "over", label: "Overdue — missed" };
  if (p.dueIn <= 20) return { tone: "soon", label: `Due in ${mmss(p.dueIn)}` };
  return { tone: "ok", label: `Verified ${p.lastCheck}` };
}
const toneDot: Record<string, string> = { ok: "bg-blue", soon: "bg-brand", over: "bg-alert" };
const toneText: Record<string, string> = { ok: "text-blue-deep", soon: "text-brand-deep", over: "text-alert" };

export function ExperienceDemo() {
  const [patients, setPatients] = useState<Patient[]>(INITIAL);
  const [selectedId, setSelectedId] = useState("p2");
  const [inRange, setInRange] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [onTime, setOnTime] = useState(214);
  const [missedCount, setMissedCount] = useState(3);
  const [feed, setFeed] = useState<Event[]>([]);
  const [assist, setAssist] = useState<string | null>(null);
  const evtId = useRef(0);

  const selected = patients.find((p) => p.id === selectedId)!;
  const compliance = Math.round((onTime / (onTime + missedCount)) * 1000) / 10;

  const pushEvent = useCallback((kind: Event["kind"], text: string) => {
    evtId.current += 1;
    setFeed((f) => [{ id: evtId.current, kind, text, time: nowLabel() }, ...f].slice(0, 6));
  }, []);

  // live timer: tick down due counters; flag missed once when a check lapses
  useEffect(() => {
    const t = setInterval(() => {
      setPatients((prev) =>
        prev.map((p) => {
          const dueIn = p.dueIn - 1;
          if (dueIn <= 0 && !p.missed) {
            setMissedCount((m) => m + 1);
            pushEvent("missed", `Room ${p.room} · ${p.name} — observation missed (${p.interval})`);
            return { ...p, dueIn, missed: true };
          }
          return { ...p, dueIn };
        }),
      );
    }, 1000);
    return () => clearInterval(t);
  }, [pushEvent]);

  function selectPatient(id: string) {
    setSelectedId(id);
    setInRange(false);
    setConnecting(false);
  }

  function approach() {
    if (inRange || connecting) return;
    setConnecting(true);
    setTimeout(() => {
      setConnecting(false);
      setInRange(true);
    }, 900);
  }

  function logCheck(disposition: string) {
    if (!inRange) return;
    const p = selected;
    setPatients((prev) =>
      prev.map((x) => (x.id === p.id ? { ...x, dueIn: RESET[x.interval], missed: false, lastCheck: nowLabel() } : x)),
    );
    setOnTime((n) => n + 1);
    pushEvent("verified", `Room ${p.room} · ${p.name} — ${disposition} · proximity-verified`);
    setInRange(false);
  }

  function requestAssistance() {
    const p = selected;
    setAssist(`Assistance requested at Room ${p.room} · ${p.name}`);
    pushEvent("assist", `Room ${p.room} · ${p.name} — assistance requested`);
    setTimeout(() => setAssist(null), 6000);
  }

  const queue = [...patients].sort((a, b) => a.dueIn - b.dueIn);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      {/* ============ STAFF TABLET ============ */}
      <div>
        <div className="mb-3 flex items-center gap-2 mono-label text-[11px]">
          <Icon name="clock" className="h-3.5 w-3.5 text-blue" /> Staff tablet · rounding
        </div>
        <div className="rounded-[26px] border border-ink/15 bg-ink p-3 shadow-[var(--shadow-lift)]">
          <div className="overflow-hidden rounded-[16px] bg-bg">
            {/* device status bar */}
            <div className="flex items-center justify-between bg-surface px-4 py-2.5 text-[12px] text-muted">
              <span className="font-mono">Adult Acute · Unit A</span>
              <span className="inline-flex items-center gap-1.5 font-mono">
                <span className="h-1.5 w-1.5 rounded-full bg-blue" /> Connected
              </span>
            </div>

            <div className="grid gap-3 p-4 sm:grid-cols-[1fr_1.1fr]">
              {/* queue */}
              <div>
                <div className="mb-2 mono-label text-[10.5px]">Rounding queue</div>
                <div className="space-y-1.5">
                  {queue.map((p) => {
                    const st = statusOf(p);
                    const active = p.id === selectedId;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => selectPatient(p.id)}
                        className={`flex w-full items-center gap-2.5 rounded-[10px] border p-2.5 text-left transition-colors ${
                          active ? "border-blue/50 bg-blue/[0.06]" : "border-hairline bg-surface hover:border-blue/30"
                        }`}
                      >
                        <span className={`h-2 w-2 flex-none rounded-full ${toneDot[st.tone]}`} />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13.5px] font-semibold text-ink">{p.room} · {p.name}</span>
                          <span className={`block font-mono text-[11px] ${toneText[st.tone]}`}>{st.label}</span>
                        </span>
                        <span className="font-mono text-[10.5px] text-muted">{p.interval}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* selected patient + proximity gate */}
              <div className="rounded-[12px] border border-hairline bg-surface p-4">
                <div className="flex items-baseline justify-between">
                  <div>
                    <div className="text-[16px] font-bold text-ink">{selected.room} · {selected.name}</div>
                    <div className="font-mono text-[11px] text-muted">{selected.interval} interval · last {selected.lastCheck ?? "—"}</div>
                  </div>
                </div>
                {selected.precautions.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {selected.precautions.map((pc) => (
                      <span key={pc.label} className="inline-flex items-center gap-1 rounded-full border border-alert/25 bg-alert/[0.06] px-2 py-0.5 text-[10.5px] font-medium text-alert">
                        <Icon name={pc.icon} className="h-3 w-3" /> {pc.label}
                      </span>
                    ))}
                  </div>
                )}

                {/* proximity status */}
                <div
                  className={`mt-4 flex items-center gap-2.5 rounded-[10px] border p-3 font-mono text-[12px] transition-colors ${
                    inRange ? "border-blue/40 bg-blue/[0.08] text-blue-deep" : "border-hairline bg-bg text-muted"
                  }`}
                >
                  <motion.span
                    className={`h-2.5 w-2.5 rounded-full ${inRange ? "bg-blue" : "bg-muted/40"}`}
                    animate={connecting ? { scale: [1, 1.6, 1] } : { scale: 1 }}
                    transition={{ repeat: connecting ? Infinity : 0, duration: 0.7 }}
                  />
                  {connecting ? "Detecting wearable…" : inRange ? "In range — you may log this check" : "Out of range — move closer to log"}
                </div>

                {!inRange ? (
                  <button type="button" onClick={approach} disabled={connecting} className="btn btn-ghost mt-3 w-full disabled:opacity-60">
                    <Icon name="signal" className="h-4 w-4" /> {connecting ? "Detecting…" : "Approach patient"}
                  </button>
                ) : (
                  <div className="mt-3">
                    <div className="mb-1.5 mono-label text-[10px]">Record observation</div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {["Resting", "Calm", "Agitated", "Off unit"].map((d) => (
                        <button key={d} type="button" onClick={() => logCheck(d)} className="btn btn-primary !py-2 !text-[13px]">
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <button type="button" onClick={requestAssistance} className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-alert/40 py-2 text-[13px] font-semibold text-alert transition-colors hover:bg-alert/[0.06]">
                  <Icon name="bell" className="h-4 w-4" /> Request assistance
                </button>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-3 text-[12.5px] leading-relaxed text-muted">
          The <strong className="font-semibold text-ink">Log</strong> action only unlocks when the tablet detects the patient&apos;s wearable in range — a check can&apos;t be recorded from the nurses&apos; station. That&apos;s the observation that can&apos;t be faked.
        </p>
      </div>

      {/* ============ NURSE STATION ============ */}
      <div>
        <div className="mb-3 flex items-center gap-2 mono-label text-[11px]">
          <Icon name="building" className="h-3.5 w-3.5 text-blue" /> Nurse station · live unit view
        </div>
        <div className="rounded-[16px] border border-hairline bg-surface p-5 shadow-[var(--shadow-soft)]">
          {/* compliance header */}
          <div className="flex items-end justify-between border-b border-hairline pb-4">
            <div>
              <div className="mono-label text-[10.5px]">Unit on-time compliance</div>
              <div className="font-mono text-[40px] font-medium leading-none tabular-nums text-ink">
                <NumberFlow value={compliance} suffix="%" />
              </div>
            </div>
            <div className="text-right font-mono text-[11px] text-muted">
              <div><span className="tabular-nums text-blue-deep">{onTime}</span> on-time</div>
              <div><span className="tabular-nums text-alert">{missedCount}</span> missed</div>
            </div>
          </div>

          {/* assistance banner */}
          <AnimatePresence>
            {assist && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: "auto", marginTop: 16 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                className="flex items-center gap-2.5 overflow-hidden rounded-[10px] border border-alert/40 bg-alert/[0.08] px-3.5 py-2.5 text-[13px] font-semibold text-alert"
              >
                <Icon name="bell" className="h-4 w-4 flex-none" /> {assist}
              </motion.div>
            )}
          </AnimatePresence>

          {/* patient grid */}
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {patients.map((p) => {
              const st = statusOf(p);
              return (
                <div key={p.id} className={`rounded-[10px] border p-2.5 ${st.tone === "over" ? "border-alert/40 bg-alert/[0.05]" : "border-hairline bg-bg"}`}>
                  <div className="flex items-center gap-1.5">
                    <span className={`h-2 w-2 rounded-full ${toneDot[st.tone]}`} />
                    <span className="text-[12.5px] font-semibold text-ink">{p.room}</span>
                    <span className="truncate text-[12px] text-muted">{p.name}</span>
                  </div>
                  <div className={`mt-1 font-mono text-[10.5px] ${toneText[st.tone]}`}>{st.label}</div>
                </div>
              );
            })}
          </div>

          {/* activity feed */}
          <div className="mt-5">
            <div className="mb-2 mono-label text-[10.5px]">Activity &amp; alerts</div>
            <div className="min-h-[120px] space-y-1.5">
              <AnimatePresence initial={false}>
                {feed.length === 0 && <p className="text-[13px] text-muted">Log a check or request assistance to see live events here.</p>}
                {feed.map((e) => (
                  <motion.div
                    key={e.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-start gap-2.5 text-[12.5px]"
                  >
                    <Icon
                      name={e.kind === "verified" ? "check" : "bell"}
                      className={`mt-0.5 h-3.5 w-3.5 flex-none ${e.kind === "verified" ? "text-blue" : "text-alert"}`}
                    />
                    <span className={e.kind === "verified" ? "text-ink" : "text-alert"}>{e.text}</span>
                    <span className="ml-auto flex-none font-mono text-[10.5px] text-muted">{e.time}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
        <p className="mt-3 text-[12.5px] leading-relaxed text-muted">
          Everything the tablet logs flows here in real time — supervisors see compliance, late/missed escalations, and assistance requests as they happen. Try logging a check on the left, or let a timer lapse to watch a missed-observation alert fire.
        </p>
      </div>
    </div>
  );
}
