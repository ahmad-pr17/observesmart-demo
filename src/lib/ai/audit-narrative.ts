// Audit / compliance narrative generator — synthetic aggregated metrics over a
// selectable date range, prompt, and a deterministic simulated fallback.

export type RangeKey = "7d" | "30d" | "quarter";
export const RANGES: { key: RangeKey; label: string; days: number }[] = [
  { key: "7d", label: "Last 7 days", days: 7 },
  { key: "30d", label: "Last 30 days", days: 30 },
  { key: "quarter", label: "This quarter (90 days)", days: 90 },
];

export type UnitMetric = { unit: string; observations: number; onTimeRate: number; late: number; missed: number };
export type Metrics = {
  rangeLabel: string;
  totalObservations: number;
  onTimeRate: number; // 0..100
  late: number;
  missed: number;
  oneToOneAdherence: number; // 0..100
  eocCompletion: number; // 0..100
  units: UnitMetric[];
};

export type AuditResult = {
  narrative: string;
  areas: string[];
  source?: "anthropic" | "simulated";
};

function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const UNITS = ["Adult Acute A", "Adult Acute B", "Adolescent", "Geriatric Psych", "Crisis Stabilization"];

export function metricsFor(key: RangeKey): Metrics {
  const range = RANGES.find((r) => r.key === key) ?? RANGES[1];
  const rand = mulberry32(range.days * 7919);
  const units: UnitMetric[] = UNITS.map((unit) => {
    const observations = Math.round((range.days * (18 + rand() * 22)) / 1) * 4;
    const onTimeRate = Math.round((95 + rand() * 4.8) * 10) / 10;
    const late = Math.round(observations * (1 - onTimeRate / 100) * (0.6 + rand() * 0.4));
    const missed = rand() < 0.5 ? Math.round(observations * (1 - onTimeRate / 100) * 0.1) : 0;
    return { unit, observations, onTimeRate, late, missed };
  });
  const totalObservations = units.reduce((s, u) => s + u.observations, 0);
  const late = units.reduce((s, u) => s + u.late, 0);
  const missed = units.reduce((s, u) => s + u.missed, 0);
  const onTimeRate = Math.round((1 - (late + missed) / totalObservations) * 1000) / 10;
  return {
    rangeLabel: range.label,
    totalObservations,
    onTimeRate,
    late,
    missed,
    oneToOneAdherence: Math.round((97 + rand() * 2.7) * 10) / 10,
    eocCompletion: Math.round((96 + rand() * 3.5) * 10) / 10,
    units,
  };
}

export function buildMessages(m: Metrics) {
  const system =
    "You are a compliance-documentation assistant for ObservSMART (HITRUST-certified, HIPAA-compliant patient-safety platform). " +
    "You draft formal, factual compliance narratives for a Joint Commission / state survey binder from aggregated observation metrics. " +
    "State only what the metrics support; never fabricate or round beyond the figures given. You describe DOCUMENTED COMPLIANCE with " +
    "observation protocols — you do not certify clinical quality. Precise, professional tone; no overstatement or marketing language.";
  const user =
    `Aggregated proximity-verified observation metrics for ${m.rangeLabel} (synthetic, no PHI):\n\n` +
    JSON.stringify(m, null, 2) +
    "\n\nReturn ONLY valid JSON (no markdown, no code fences) matching exactly:\n" +
    `{
  "narrative": "2-3 short paragraphs of formal survey-ready prose citing the figures (total observations, on-time rate, late, missed, 1:1 adherence, environment-of-care completion, and per-unit performance)",
  "areas": ["short, specific area to address, one per string — units below 99% on-time or with any missed observations"]
}`;
  return { system, user };
}

const pct = (n: number) => `${n.toFixed(1)}%`;
const num = (n: number) => n.toLocaleString("en-US");

export function simulate(m: Metrics): AuditResult {
  const narrative =
    `Over ${m.rangeLabel.toLowerCase()}, ObservSMART recorded ${num(m.totalObservations)} proximity-verified patient ` +
    `safety observations across ${m.units.length} units, with an overall on-time completion rate of ${pct(m.onTimeRate)}. ` +
    `${num(m.late)} observations were logged late and ${num(m.missed)} were missed. Continuous (1:1) observation adherence was ` +
    `${pct(m.oneToOneAdherence)} and environment-of-care round completion was ${pct(m.eocCompletion)}.\n\n` +
    `Because each observation is validated by physical proximity between staff device and patient wearable, the figures above ` +
    `reflect completions that occurred at the bedside rather than self-attested entries. Per-unit on-time performance ranged from ` +
    `${pct(Math.min(...m.units.map((u) => u.onTimeRate)))} to ${pct(Math.max(...m.units.map((u) => u.onTimeRate)))}. ` +
    `This narrative describes documented compliance with observation protocols for the period and does not certify clinical quality of care.`;

  const areas = m.units
    .filter((u) => u.onTimeRate < 99 || u.missed > 0)
    .map(
      (u) =>
        `${u.unit}: ${pct(u.onTimeRate)} on-time` +
        (u.missed > 0 ? `, ${u.missed} missed observation${u.missed > 1 ? "s" : ""}` : "") +
        (u.late > 0 ? `, ${u.late} late` : "") +
        " — review interval scheduling and staffing.",
    );

  return { narrative, areas, source: "simulated" };
}
