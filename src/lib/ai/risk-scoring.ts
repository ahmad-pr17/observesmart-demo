// Predictive patient-risk scoring — PROOF OF CONCEPT. Qualitative bands only
// (Watch / Elevated / High), never a false-precision numeric probability.
// Every flag exposes its contributing signals. Decision support, not diagnosis.

export type Band = "High" | "Elevated" | "Watch";

export type Signals = {
  agitationTrend: "rising" | "stable" | "none";
  precautionChange: string | null; // e.g. "self-harm added 2 days ago"
  nearMisses: number; // recent near-miss events
  interval: "q15" | "q30" | "1:1";
  nightActivity: boolean; // out-of-room / restless overnight
  recent1to1: boolean; // stepped down from 1:1 recently
};

export type RiskPatient = { room: string; name: string; signals: Signals };
export type Flagged = { room: string; name: string; band: Band; signals: string[]; rationale: string; action: string };
export type RiskResult = { patients: Flagged[]; source?: "anthropic" | "simulated" };

export const PATIENTS: RiskPatient[] = [
  { room: "201", name: "Delgado", signals: { agitationTrend: "rising", precautionChange: "self-harm added 2 days ago", nearMisses: 2, interval: "q15", nightActivity: true, recent1to1: true } },
  { room: "204", name: "Novak", signals: { agitationTrend: "rising", precautionChange: null, nearMisses: 1, interval: "q15", nightActivity: true, recent1to1: false } },
  { room: "207", name: "Farouk", signals: { agitationTrend: "stable", precautionChange: "elopement added 4 days ago", nearMisses: 1, interval: "q30", nightActivity: false, recent1to1: false } },
  { room: "209", name: "Ibarra", signals: { agitationTrend: "stable", precautionChange: null, nearMisses: 0, interval: "q30", nightActivity: true, recent1to1: false } },
  { room: "212", name: "Greer", signals: { agitationTrend: "none", precautionChange: null, nearMisses: 0, interval: "q30", nightActivity: false, recent1to1: false } },
  { room: "215", name: "Mensah", signals: { agitationTrend: "rising", precautionChange: "fall risk added 1 day ago", nearMisses: 3, interval: "1:1", nightActivity: true, recent1to1: false } },
  { room: "218", name: "Larsen", signals: { agitationTrend: "stable", precautionChange: null, nearMisses: 0, interval: "q15", nightActivity: false, recent1to1: true } },
  { room: "221", name: "Osei", signals: { agitationTrend: "none", precautionChange: null, nearMisses: 0, interval: "q30", nightActivity: false, recent1to1: false } },
];

function score(s: Signals): number {
  return (
    (s.agitationTrend === "rising" ? 3 : s.agitationTrend === "stable" ? 1 : 0) +
    (s.precautionChange ? 2 : 0) +
    s.nearMisses * 2 +
    (s.nightActivity ? 1 : 0) +
    (s.recent1to1 ? 2 : 0)
  );
}

function band(n: number): Band {
  return n >= 8 ? "High" : n >= 4 ? "Elevated" : "Watch";
}

function signalList(s: Signals): string[] {
  const out: string[] = [];
  if (s.agitationTrend === "rising") out.push("Rising agitation over recent shifts");
  else if (s.agitationTrend === "stable") out.push("Persistent agitation flags");
  if (s.precautionChange) out.push(`Recent precaution change: ${s.precautionChange}`);
  if (s.nearMisses > 0) out.push(`${s.nearMisses} recent near-miss event${s.nearMisses > 1 ? "s" : ""}`);
  if (s.nightActivity) out.push("Overnight out-of-room / restlessness");
  if (s.recent1to1) out.push("Recently stepped down from 1:1");
  out.push(`Current interval: ${s.interval}`);
  return out;
}

export function buildMessages(patients: RiskPatient[]) {
  const system =
    "You are a proof-of-concept decision-SUPPORT view for ObservSMART. From per-patient observation signals, you surface which " +
    "patients show patterns historically associated with elevated near-term risk (elopement, fall, self-harm), so staff can prioritize " +
    "attention. You AUGMENT — never replace — sensor alerting and clinical judgment. Do NOT output numeric probabilities; use only the " +
    "qualitative bands Watch / Elevated / High. For each flagged patient give the contributing signals, a plain-language rationale " +
    "('this pattern resembles cases where…'), and a suggested staff action. Base everything strictly on the provided signals.";
  const user =
    "Per-patient signals (synthetic, no PHI):\n" +
    JSON.stringify(patients, null, 2) +
    "\n\nReturn ONLY valid JSON (no markdown, no code fences) matching exactly:\n" +
    `{ "patients": [{ "room": "string", "name": "string", "band": "High|Elevated|Watch", "signals": ["contributing signal", "..."], "rationale": "plain-language why", "action": "suggested staff action" }] }\n` +
    "Order most-urgent first. Include every patient.";
  return { system, user };
}

export function simulate(patients: RiskPatient[]): RiskResult {
  const flagged: Flagged[] = patients
    .map((p) => {
      const b = band(score(p.signals));
      const signals = signalList(p.signals);
      const rationale =
        b === "High"
          ? "This combination of rising agitation, a recent precaution change, and near-miss events resembles patterns that have preceded higher-acuity events. Warrants prioritized attention."
          : b === "Elevated"
            ? "Several signals are trending the wrong way. Worth closer monitoring this shift."
            : "Signals are stable; included for completeness.";
      const action =
        b === "High"
          ? "Consider increasing observation frequency and notify the charge nurse to review."
          : b === "Elevated"
            ? "Maintain current interval and reassess at next round; flag to charge nurse if signals worsen."
            : "Continue current observation plan.";
      return { room: p.room, name: p.name, band: b, signals, rationale, action };
    })
    .sort((a, b) => {
      const rank = { High: 0, Elevated: 1, Watch: 2 } as const;
      return rank[a.band] - rank[b.band];
    });
  return { patients: flagged, source: "simulated" };
}
