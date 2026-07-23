// Shift-handoff generator — types, synthetic (non-PHI) data, prompt, and a
// deterministic simulated fallback used when no ANTHROPIC_API_KEY is set.

export type Interval = "q15" | "q30" | "1:1";
export type Band = "High" | "Elevated" | "Watch";

export type Patient = {
  room: string;
  name: string;
  interval: Interval;
  completed: number;
  late: number;
  missed: number;
  precautions: string[];
  note: string;
};

export type Watch = { room: string; name: string; band: Band; reason: string };
export type Flag = { room: string; name: string; type: "late" | "missed"; detail: string };
export type Handoff = { summary: string; watchlist: Watch[]; flags: Flag[]; source?: "anthropic" | "simulated" };

// tiny deterministic RNG so server and client render identical synthetic data
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const FIRST = ["Alcott", "Bianchi", "Cho", "Delgado", "Ellison", "Farouk", "Greer", "Hahn", "Ibarra", "Jensen", "Koval", "Larsen", "Mensah", "Novak", "Osei", "Petrov", "Quinn", "Rossi"];
const PRECAUTIONS = ["fall", "elopement", "self-harm"];
const NOTES = [
  "Calm through the shift.",
  "Increasing agitation late afternoon.",
  "Declined evening medication.",
  "Family visit, settled after.",
  "Requested to leave the unit twice.",
  "Sleeping, no concerns.",
  "New admission, orienting to unit.",
  "Step-down from 1:1 this shift.",
];

export function generatePatients(seed = 20260723): Patient[] {
  const rand = mulberry32(seed);
  const pick = <T,>(arr: T[]) => arr[Math.floor(rand() * arr.length)];
  const count = 14;
  const out: Patient[] = [];
  for (let i = 0; i < count; i++) {
    const interval: Interval = rand() < 0.15 ? "1:1" : rand() < 0.5 ? "q15" : "q30";
    const target = interval === "1:1" ? 96 : interval === "q15" ? 32 : 16;
    const missed = rand() < 0.18 ? Math.floor(rand() * 2) + 1 : 0;
    const late = rand() < 0.3 ? Math.floor(rand() * 3) + 1 : 0;
    const precautions: string[] = [];
    PRECAUTIONS.forEach((p) => { if (rand() < 0.3) precautions.push(p); });
    out.push({
      room: `${2}${String(i + 1).padStart(2, "0")}`,
      name: pick(FIRST),
      interval,
      completed: target - missed - Math.floor(rand() * 2),
      late,
      missed,
      precautions,
      note: pick(NOTES),
    });
  }
  return out;
}

export function buildMessages(patients: Patient[]) {
  const system =
    "You are a documentation assistant for ObservSMART, a proximity-verified patient-safety platform. " +
    "You summarize logged, proximity-verified observation data into a shift handoff for a charge nurse. " +
    "You provide decision SUPPORT only: you summarize what the data shows and never diagnose, never instruct care, " +
    "and never replace clinical judgment. Base every statement strictly on the provided data; do not invent details.";

  const user =
    "Here is this shift's proximity-verified observation data (synthetic, no PHI):\n\n" +
    JSON.stringify(patients, null, 2) +
    "\n\nReturn ONLY valid JSON (no markdown, no code fences) matching exactly this shape:\n" +
    `{
  "summary": "one paragraph describing the unit this shift — census, how many on 1:1, overall compliance",
  "watchlist": [{ "room": "string", "name": "string", "band": "High|Elevated|Watch", "reason": "why this patient warrants attention, from the data only" }],
  "flags": [{ "room": "string", "name": "string", "type": "late|missed", "detail": "factual statement of the late/missed observations" }]
}\n` +
    "Rank the watchlist most-urgent first. Only include flags for patients with late or missed observations. " +
    "State compliance issues factually without alarm.";

  return { system, user };
}

// Deterministic fallback that mirrors the requested structure.
export function simulate(patients: Patient[]): Handoff {
  const census = patients.length;
  const onOneToOne = patients.filter((p) => p.interval === "1:1").length;
  const totalLate = patients.reduce((s, p) => s + p.late, 0);
  const totalMissed = patients.reduce((s, p) => s + p.missed, 0);

  const summary =
    `${census} patients on the unit this shift, ${onOneToOne} on continuous 1:1 observation. ` +
    (totalMissed === 0
      ? "All required proximity-verified observations were completed. "
      : `${totalMissed} observation${totalMissed > 1 ? "s were" : " was"} missed and ${totalLate} logged late. `) +
    "Precaution flags and status changes are summarized below; this reflects logged data and does not replace clinical judgment.";

  const score = (p: Patient) =>
    p.missed * 100 + (p.interval === "1:1" ? 40 : 0) + p.precautions.length * 15 + p.late * 5 +
    (/agitation|leave the unit|declined/i.test(p.note) ? 20 : 0);

  const watchlist: Watch[] = patients
    .filter((p) => p.missed > 0 || p.precautions.length > 0 || p.interval === "1:1" || /agitation|leave the unit/i.test(p.note))
    .sort((a, b) => score(b) - score(a))
    .slice(0, 6)
    .map((p) => {
      const s = score(p);
      const band: Band = s >= 100 ? "High" : s >= 40 ? "Elevated" : "Watch";
      const bits: string[] = [];
      if (p.missed > 0) bits.push(`${p.missed} missed observation${p.missed > 1 ? "s" : ""}`);
      if (p.interval === "1:1") bits.push("on 1:1");
      if (p.precautions.length) bits.push(`${p.precautions.join(" / ")} precaution`);
      if (/agitation/i.test(p.note)) bits.push("rising agitation noted");
      if (/leave the unit/i.test(p.note)) bits.push("attempted to leave unit");
      return { room: p.room, name: p.name, band, reason: bits.join("; ") || "monitor per interval" };
    });

  const flags: Flag[] = patients
    .filter((p) => p.late > 0 || p.missed > 0)
    .map((p) => ({
      room: p.room,
      name: p.name,
      type: p.missed > 0 ? ("missed" as const) : ("late" as const),
      detail:
        (p.missed > 0 ? `${p.missed} missed` : "") +
        (p.missed > 0 && p.late > 0 ? ", " : "") +
        (p.late > 0 ? `${p.late} late` : "") +
        ` on ${p.interval} interval`,
    }));

  return { summary, watchlist, flags, source: "simulated" };
}
