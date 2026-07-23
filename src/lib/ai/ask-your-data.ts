// Natural-language analytics assistant — answers strictly from a small,
// in-component synthetic dataset. Simulated fallback pattern-matches common
// questions; the model path is instructed to answer only from the data.

export type Rows = { columns: string[]; data: string[][] };
export type Answer = { answer: string; rows?: Rows | null; note?: string; source?: "anthropic" | "simulated" };

export const DATASET = {
  period: "this month (March 2026)",
  units: [
    { unit: "Unit A", onTimeRate: 99.2, note: "" },
    { unit: "Unit B", onTimeRate: 97.6, note: "highest elopement-risk census" },
    { unit: "Step-down", onTimeRate: 98.9, note: "moved from q30 to q15 on Mar 3; on-time rate was 96.1% in the prior 30 days" },
    { unit: "Adolescent", onTimeRate: 99.5, note: "" },
  ],
  staff: [
    { name: "R. Alcott", unit: "Unit B", lateObservations: 14 },
    { name: "M. Delgado", unit: "Unit A", lateObservations: 9 },
    { name: "S. Farouk", unit: "Step-down", lateObservations: 6 },
    { name: "J. Hahn", unit: "Adolescent", lateObservations: 3 },
    { name: "T. Osei", unit: "Unit B", lateObservations: 11 },
  ],
  patients: [
    { room: "B-204", name: "Ibarra", unit: "Unit B", precaution: "elopement" },
    { room: "B-209", name: "Larsen", unit: "Unit B", precaution: "elopement" },
    { room: "B-212", name: "Novak", unit: "Unit B", precaution: "self-harm" },
    { room: "A-101", name: "Greer", unit: "Unit A", precaution: "fall" },
    { room: "S-301", name: "Petrov", unit: "Step-down", precaution: "elopement" },
  ],
};

export const EXAMPLES = [
  "Which staff had the most late observations this month?",
  "Show elopement-risk patients on Unit B",
  "Did on-time rates improve after we moved the step-down unit to q15?",
  "What's the average on-time rate across units?",
];

export function buildMessages(question: string) {
  const system =
    "You are an operational analytics assistant for ObservSMART (patient-safety compliance platform). " +
    "Answer ONLY from the provided dataset. If the data cannot answer the question, say so plainly and suggest what it can report. " +
    "Never invent figures. This is OPERATIONAL / COMPLIANCE analytics only — it is not clinical advice. If asked for a clinical " +
    "judgment (diagnosis, treatment, medication, discharge, prognosis), decline and redirect to what the data can report.";
  const user =
    "Dataset (synthetic, no PHI):\n" +
    JSON.stringify(DATASET, null, 2) +
    `\n\nQuestion: ${question}\n\n` +
    "Return ONLY valid JSON (no markdown, no code fences) matching exactly:\n" +
    `{ "answer": "a short prose answer grounded in the data", "rows": { "columns": ["..."], "data": [["..."]] } | null, "note": "optional caveat" }`;
  return { system, user };
}

const clinical = /(diagnos|treat|medicat|prescrib|discharge|prognos|should (we|i) (medicate|sedate|restrain)|clinical(ly)? (safe|appropriate))/i;

export function simulate(question: string): Answer {
  const q = question.toLowerCase();

  if (clinical.test(q)) {
    return {
      answer:
        "That's a clinical judgment, which is outside what this assistant does. I can report operational and compliance analytics — " +
        "observation on-time rates, late/missed counts by staff or unit, and precaution-flag counts. Try one of those.",
      rows: null,
      source: "simulated",
    };
  }

  if (/(staff|nurse|observer|who).*(late|most)|late.*(staff|nurse|observer)/.test(q)) {
    const sorted = [...DATASET.staff].sort((a, b) => b.lateObservations - a.lateObservations);
    return {
      answer: `${sorted[0].name} (${sorted[0].unit}) had the most late observations ${DATASET.period} with ${sorted[0].lateObservations}, followed by ${sorted[1].name} with ${sorted[1].lateObservations}.`,
      rows: { columns: ["Staff", "Unit", "Late observations"], data: sorted.map((s) => [s.name, s.unit, String(s.lateObservations)]) },
      source: "simulated",
    };
  }

  if (/elopement/.test(q)) {
    const unitMatch = q.match(/unit ([ab])/);
    let pts = DATASET.patients.filter((p) => p.precaution === "elopement");
    if (unitMatch) pts = pts.filter((p) => p.unit.toLowerCase() === `unit ${unitMatch[1]}`);
    if (pts.length === 0) return { answer: "No elopement-risk patients match that filter in the logged data.", rows: null, source: "simulated" };
    return {
      answer: `${pts.length} patient${pts.length > 1 ? "s" : ""} flagged elopement-risk${unitMatch ? ` on Unit ${unitMatch[1].toUpperCase()}` : ""}.`,
      rows: { columns: ["Room", "Patient", "Unit", "Precaution"], data: pts.map((p) => [p.room, p.name, p.unit, p.precaution]) },
      source: "simulated",
    };
  }

  if (/(on-time|on time).*(improve|q15|step-down|step down)|step-?down.*(q15|improve)/.test(q)) {
    return {
      answer:
        "Yes. After the step-down unit moved from q30 to q15 on Mar 3, its on-time rate rose to 98.9% this month, up from 96.1% in the prior 30 days — a 2.8-point improvement.",
      rows: { columns: ["Unit", "Prior 30 days", "This month"], data: [["Step-down", "96.1%", "98.9%"]] },
      source: "simulated",
    };
  }

  if (/average|mean|across (all )?units/.test(q)) {
    const avg = DATASET.units.reduce((s, u) => s + u.onTimeRate, 0) / DATASET.units.length;
    return {
      answer: `The average on-time observation rate across the ${DATASET.units.length} units is ${avg.toFixed(1)}% ${DATASET.period}.`,
      rows: { columns: ["Unit", "On-time rate"], data: DATASET.units.map((u) => [u.unit, `${u.onTimeRate}%`]) },
      source: "simulated",
    };
  }

  return {
    answer:
      "The logged data can't answer that directly. It covers observation on-time rates by unit, late-observation counts by staff, and precaution flags by patient. Try one of the example questions.",
    rows: null,
    source: "simulated",
  };
}
