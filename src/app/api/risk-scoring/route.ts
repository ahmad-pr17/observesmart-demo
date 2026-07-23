import { buildMessages, PATIENTS, simulate, type RiskResult } from "@/lib/ai/risk-scoring";
import { runModel } from "@/lib/ai/run";

export const runtime = "nodejs";

export async function POST() {
  const { system, user } = buildMessages(PATIENTS);
  const result = await runModel<RiskResult>({ system, user, fallback: simulate(PATIENTS), maxTokens: 1500 });
  return Response.json(result);
}
