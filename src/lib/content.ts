import type { IconName } from "@/components/Icon";

export const NAV = [
  { href: "/behavioral-health", label: "Behavioral Health" },
  { href: "/acute-care", label: "Acute Care" },
  { href: "/how-we-help", label: "How We Help" },
  { href: "/experience", label: "Live Demo" },
  { href: "/tools", label: "AI Tools" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export type Feature = { icon: IconName; title: string; desc: string };
export type Proof = { fig: string; text: string; src: string };

export type Product = {
  slug: string;
  name: string;
  market: string;
  tag?: string;
  promise: string;
  promiseAccent: string;
  how: { title: string; desc: string }[];
  features: Feature[];
  proof: Proof;
};

export const PRODUCTS: Product[] = [
  {
    slug: "patient-rounding", name: "Patient Rounding", market: "Patient safety",
    promise: "Proximity-verified interval safety checks that",
    promiseAccent: "cannot be logged from the nurses’ station.",
    how: [
      { title: "Patient wears a beacon", desc: "A tamper-resistant Bluetooth wearable stays with the patient — lightweight, waterproof, antimicrobial." },
      { title: "Staff carry a tablet", desc: "Each observation is scheduled at your interval: q15, q30, or any cadence your units require." },
      { title: "Proximity confirms presence", desc: "The check records only when the tablet and beacon are within the set distance — so every logged round is a real one." },
    ],
    features: [
      { icon: "clock", title: "Customizable intervals", desc: "q15, q30 and beyond, per unit and per patient." },
      { icon: "flag", title: "Risk flags", desc: "Fall, elopement and self-harm precautions surface on every round." },
      { icon: "signal", title: "Day / night proximity", desc: "Set different in-range distances for daytime and overnight." },
      { icon: "drop", title: "Durable wearable", desc: "Waterproof, antimicrobial, easy to clean, comfortable to wear." },
      { icon: "battery", title: "12-month battery", desc: "Reusable beacons with a full year of battery life." },
      { icon: "list", title: "Priority ordering", desc: "Observations present in order of clinical priority." },
    ],
    proof: { fig: "100%", text: "Compliance with patient safety checks after implementation.", src: "Houston Methodist" },
  },
  {
    slug: "one-to-one", name: "ObservSMART 1:1", market: "Highest-risk monitoring",
    promise: "Continuous monitoring for your highest-risk patients —",
    promiseAccent: "with tighter intervals that cut costly 1:1 reliance.",
    how: [
      { title: "Continuous proximity", desc: "The observer’s presence is verified continuously, not just at interval marks." },
      { title: "Flexible ratios", desc: "Supports 2:1, 3:1 and 4:1 coverage, plus tighter q3/q5/q7 intervals as a safe step-down from constant 1:1." },
      { title: "Active safeguards", desc: "Real-time alerts fire the moment an observer drifts out of range, falls behind, or appears to fall asleep." },
    ],
    features: [
      { icon: "users", title: "2:1 / 3:1 / 4:1 ratios", desc: "One observer can safely cover multiple high-acuity patients." },
      { icon: "clock", title: "Tighter intervals", desc: "q3 / q5 / q7 options reduce reliance on full constant observation." },
      { icon: "signal", title: "Out-of-proximity alert", desc: "Immediate warning when the observer leaves the set range." },
      { icon: "bell", title: "Late / missed alert", desc: "Escalates the instant an observation slips." },
      { icon: "eyeOff", title: "Observer-asleep alert", desc: "Detects and flags a sitter who has stopped responding." },
      { icon: "shieldCheck", title: "Supervisory escalation", desc: "Missed or out-of-range events route to the charge nurse." },
    ],
    proof: { fig: "50%", text: "Reduction in orders for 1:1 observation, saving roughly $26–$29 net per patient day.", src: "Beacon Behavioral Health" },
  },
  {
    slug: "nurse-rounds", name: "Nurse Rounds", market: "Nursing workflow",
    promise: "Proximity-verified nursing rounds,",
    promiseAccent: "documented at the bedside — not remembered later.",
    how: [
      { title: "Verified presence", desc: "Rounds record only when the nurse is with the patient, same proximity guarantee as safety checks." },
      { title: "Structured at the point of care", desc: "Capture what matters on each round in a consistent, auditable format." },
      { title: "Escalation built in", desc: "Missed or late rounds escalate automatically to the right person." },
    ],
    features: [
      { icon: "signal", title: "Proximity verification", desc: "Every nursing round is confirmed at the bedside." },
      { icon: "list", title: "Custom round types", desc: "Configure the fields and cadence each unit needs." },
      { icon: "clipboard", title: "Point-of-care capture", desc: "Document in the moment, tied to the verified record." },
      { icon: "bell", title: "Missed-round escalation", desc: "Supervisors are alerted when a round is skipped." },
    ],
    proof: { fig: "2B+", text: "Validated observations logged across the platform to date.", src: "ObservSMART, Sept 2025" },
  },
  {
    slug: "environment-of-care", name: "Environment of Care", market: "Facility safety",
    promise: "Safety and fire-life-safety rounds,",
    promiseAccent: "verified and escalated on schedule.",
    how: [
      { title: "Scheduled rounds", desc: "Environment-of-care and fire-life-safety rounds run on the cadence your accreditation requires." },
      { title: "Verified completion", desc: "Location-aware verification confirms the round actually happened where it should." },
      { title: "Automatic escalation", desc: "A missed EoC or fire-life-safety round escalates before it becomes a survey finding." },
    ],
    features: [
      { icon: "building", title: "Environment-of-care rounds", desc: "Keep safety walkthroughs consistent and documented." },
      { icon: "flag", title: "Fire-life-safety rounds", desc: "Track the checks surveyors ask about most." },
      { icon: "clock", title: "Scheduled verification", desc: "Rounds are timed and confirmed, not estimated." },
      { icon: "bell", title: "Missed-round escalation", desc: "Gaps route to a responsible owner in real time." },
    ],
    proof: { fig: "2B+", text: "Validated observations logged across the platform to date.", src: "ObservSMART, Sept 2025" },
  },
  {
    slug: "vitals", name: "Vitals Documentation", market: "Point of care",
    promise: "Capture patient vitals at the point of care,",
    promiseAccent: "tied to the same verified record.",
    how: [
      { title: "Bedside capture", desc: "Record vitals on the tablet the moment they’re taken." },
      { title: "Structured fields", desc: "Consistent entry reduces transcription error and rework." },
      { title: "One record", desc: "Vitals live alongside observations, so the patient’s picture stays whole." },
    ],
    features: [
      { icon: "pulse", title: "Bedside entry", desc: "Capture vitals where and when they happen." },
      { icon: "list", title: "Structured fields", desc: "Standardized inputs across staff and shifts." },
      { icon: "link", title: "Unified record", desc: "Vitals connect to the observation history." },
      { icon: "shieldCheck", title: "Audit-ready", desc: "Every entry is time-stamped and attributable." },
    ],
    proof: { fig: "2B+", text: "Validated observations logged across the platform to date.", src: "ObservSMART, Sept 2025" },
  },
  {
    slug: "assessments", name: "Assessments", market: "Clinical documentation",
    promise: "Structured patient assessments,",
    promiseAccent: "standardized across every unit.",
    how: [
      { title: "Consistent forms", desc: "Deploy the same assessment structure everywhere, so nothing depends on memory." },
      { title: "Completed in context", desc: "Assessments sit beside observations and vitals on the same device." },
      { title: "Trackable", desc: "Completion and timing are recorded for review and audit." },
    ],
    features: [
      { icon: "clipboard", title: "Standardized assessments", desc: "One structure across staff, shifts and units." },
      { icon: "list", title: "Configurable content", desc: "Tailor fields to your protocols." },
      { icon: "link", title: "Tied to the record", desc: "Assessments connect to the patient’s full history." },
      { icon: "shieldCheck", title: "Audit-ready", desc: "Time-stamped and attributable by default." },
    ],
    proof: { fig: "425+", text: "Healthcare organizations rely on ObservSMART nationwide.", src: "InvisALERT Solutions" },
  },
  {
    slug: "protocols", name: "Protocols", market: "Compliance workflow",
    promise: "Protocol-compliance workflows that",
    promiseAccent: "keep every step accountable.",
    how: [
      { title: "Codify the protocol", desc: "Turn your written protocol into a guided, trackable workflow." },
      { title: "Verify each step", desc: "Steps that require presence use the same proximity verification." },
      { title: "Surface the gaps", desc: "Incomplete or out-of-sequence steps are flagged, not buried." },
    ],
    features: [
      { icon: "gear", title: "Guided workflows", desc: "Protocols become repeatable, checkable steps." },
      { icon: "signal", title: "Verified steps", desc: "Presence-critical steps confirm staff were there." },
      { icon: "flag", title: "Exception flags", desc: "Missed or out-of-order steps surface immediately." },
      { icon: "shieldCheck", title: "Accountable record", desc: "Every step is attributable and time-stamped." },
    ],
    proof: { fig: "425+", text: "Healthcare organizations rely on ObservSMART nationwide.", src: "InvisALERT Solutions" },
  },
  {
    slug: "smartsense", name: "SMARTsense", market: "Event-driven detection", tag: "Event-driven detection",
    promise: "Camera-free AI event detection for rooms and bathrooms —",
    promiseAccent: "no extra staff, no privacy trade-off.",
    how: [
      { title: "Sensor, not camera", desc: "SMARTsense detects events using sensors and AI — with no camera in the room or bathroom." },
      { title: "Detects the risky moments", desc: "It recognizes falls, out-of-bed events, patient-to-patient proximity, harm, and leaving the room at night." },
      { title: "Augments your staff", desc: "Detection happens automatically, so it adds awareness without adding headcount." },
    ],
    features: [
      { icon: "bed", title: "Falls & out-of-bed", desc: "Catches the events that most often precede injury." },
      { icon: "users", title: "Patient-to-patient proximity", desc: "Flags contact that shouldn’t be happening." },
      { icon: "shieldCheck", title: "Harm detection", desc: "Surfaces potential self-harm or altercation events." },
      { icon: "door", title: "Out-of-room at night", desc: "Knows when a patient leaves the room overnight." },
      { icon: "eyeOff", title: "Camera-free", desc: "Full-room and bathroom coverage with no privacy trade-off." },
      { icon: "users", title: "No added staffing", desc: "Automated detection, no extra observers required." },
    ],
    proof: { fig: "2B+", text: "Validated observations underpin the platform SMARTsense extends.", src: "ObservSMART, Sept 2025" },
  },
  {
    slug: "observsmart360", name: "ObservSMART360", market: "Event-driven detection", tag: "Event-driven detection",
    promise: "Continuous-streaming event detection",
    promiseAccent: "across the whole unit.",
    how: [
      { title: "Always-on streaming", desc: "ObservSMART360 continuously watches for defined events rather than waiting for an interval." },
      { title: "Location-aware", desc: "Geo-location and room awareness mean events are placed, not just noticed." },
      { title: "Prioritized response", desc: "Detected events feed the same alerting and escalation your team already uses." },
    ],
    features: [
      { icon: "bed", title: "Out-of-bed & falls", desc: "Detects events and their duration." },
      { icon: "run", title: "Elopement", desc: "Flags a patient attempting to leave the unit." },
      { icon: "pin", title: "Geo-location", desc: "Places events in space, not just in time." },
      { icon: "door", title: "Wrong-room & out-of-room", desc: "Knows when a patient is somewhere they shouldn’t be." },
      { icon: "signal", title: "Continuous streaming", desc: "Detection runs constantly, not on a schedule." },
      { icon: "bell", title: "Unified alerting", desc: "Events route into existing escalation paths." },
    ],
    proof: { fig: "2B+", text: "Validated observations underpin the platform ObservSMART360 extends.", src: "ObservSMART, Sept 2025" },
  },
];

export const productBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export type Market = {
  slug: string; label: string; kicker: string; headline: string; intro: string; introAccent: string;
  challenges: Feature[]; products: string[];
};

export const MARKETS: Market[] = [
  {
    slug: "behavioral-health", label: "Behavioral Health", kicker: "Behavioral Health",
    headline: "Proximity-verified safety for behavioral health units.",
    intro: "On behavioral health units the risk is constant and the documentation has to be beyond question.",
    introAccent: "ObservSMART makes every safety check verifiable.",
    challenges: [
      { icon: "run", title: "Elopement risk", desc: "Patients attempting to leave the unit undetected." },
      { icon: "shieldCheck", title: "Self-harm precautions", desc: "High-acuity patients who need reliable, frequent checks." },
      { icon: "users", title: "Costly 1:1 coverage", desc: "Constant observation strains staffing and budgets." },
      { icon: "flag", title: "Falsified rounds", desc: "Checks signed for but never truly performed." },
    ],
    products: ["patient-rounding", "one-to-one", "nurse-rounds", "environment-of-care", "vitals", "assessments", "protocols", "smartsense", "observsmart360"],
  },
  {
    slug: "acute-care", label: "Acute Care", kicker: "Acute Care",
    headline: "Proximity-verified safety for acute care settings.",
    intro: "In acute care, missed checks and falls carry immediate clinical and compliance cost.",
    introAccent: "ObservSMART proves the check happened.",
    challenges: [
      { icon: "bed", title: "Patient falls", desc: "The events that most often lead to injury and liability." },
      { icon: "clock", title: "Missed safety checks", desc: "Gaps that only surface after something goes wrong." },
      { icon: "building", title: "Survey readiness", desc: "Evidence that rounds were completed on time, in-proximity." },
      { icon: "run", title: "Elopement & wandering", desc: "Especially in ED, long-term and memory care." },
    ],
    products: ["patient-rounding", "one-to-one", "nurse-rounds", "environment-of-care", "vitals", "protocols", "smartsense", "observsmart360"],
  },
];

export const marketBySlug = (slug: string) => MARKETS.find((m) => m.slug === slug);

export const MARKETS_SERVED: { icon: IconName; label: string }[] = [
  { icon: "heart", label: "Behavioral Health" },
  { icon: "cross", label: "Crisis Stabilization" },
  { icon: "waves", label: "Substance Recovery" },
  { icon: "home", label: "Residential" },
  { icon: "hospital", label: "Emergency Dept" },
  { icon: "building", label: "Acute Care" },
  { icon: "clock", label: "Long-Term Care" },
  { icon: "memory", label: "Skilled / Memory Care" },
];

export type CaseStudy = {
  slug: string; org: string; sector: string; headline: string;
  results: { fig: string; label: string }[];
  challenge: string; solution: string; quote?: string; who?: string;
};

export const CASES: CaseStudy[] = [
  {
    slug: "beacon", org: "Beacon Behavioral Health", sector: "Behavioral Health",
    headline: "Beacon safely stepped down from costly 1:1 observation.",
    results: [
      { fig: "50%", label: "fewer orders for 1:1 observation" },
      { fig: "$26–29", label: "net savings per patient day" },
      { fig: "2:1–4:1", label: "flexible coverage ratios enabled" },
    ],
    challenge: "Constant (1:1) observation is the most expensive form of monitoring on a behavioral health unit, and it was being ordered more often than acuity strictly required — largely because there was no trustworthy way to safely reduce it.",
    solution: "With proximity-verified 1:1 and tighter q3/q5/q7 intervals, Beacon could step selected patients down from constant observation to flexible ratios without losing the assurance that an observer was genuinely present. Out-of-proximity, late, and observer-asleep alerts backed every step-down.",
  },
  {
    slug: "rogers", org: "Rogers Behavioral Health", sector: "Behavioral Health",
    headline: "Rogers cut inpatient incidents in half after implementation.",
    results: [
      { fig: "50%", label: "reduction in inpatient incidents" },
      { fig: "100%", label: "proximity-verified observations" },
      { fig: "Real-time", label: "unit-level monitoring" },
    ],
    challenge: "Inpatient incidents are the sharpest measure of whether safety observations are actually happening. Rogers needed observations that could be trusted — not just documented.",
    solution: "Proximity verification made every logged round a real one, and the nursing-station dashboard surfaced late or missed observations before they became incidents. The reliability of the record changed staff behavior and outcomes together.",
    quote: "Rogers has seen a 50% reduction of inpatient incidents since implementation.",
    who: "Adam El-Ali · VP, Clinical Technology Systems · Rogers Behavioral Health",
  },
  {
    slug: "houston", org: "Houston Methodist", sector: "Acute Care",
    headline: "Houston Methodist reached 100% compliance with patient safety checks.",
    results: [
      { fig: "100%", label: "compliance with patient safety checks" },
      { fig: "Acute care", label: "multi-unit deployment" },
      { fig: "EHR-integrated", label: "into existing workflow" },
    ],
    challenge: "In acute care, a single missed safety check carries immediate clinical and regulatory cost — and proving that checks happened on time is a constant administrative burden.",
    solution: "Because observations only record in-proximity, compliance stopped being a matter of trust and became a matter of record. Real-time dashboards and escalation kept completion at 100%, with evidence ready for any survey.",
  },
];

export const caseBySlug = (slug: string) => CASES.find((c) => c.slug === slug);

export const TRUST_STRIP: { icon: IconName; label: string }[] = [
  { icon: "shieldCheck", label: "HITRUST Certified" },
  { icon: "shield", label: "HIPAA Compliant" },
  { icon: "clock", label: "Real-time Compliance" },
  { icon: "cross", label: "24/7 Support" },
  { icon: "link", label: "EHR Integration" },
];
