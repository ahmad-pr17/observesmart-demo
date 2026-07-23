import { buildMessages, metricsFor, simulate, type RangeKey } from "@/lib/ai/audit-narrative";
import { runModel } from "@/lib/ai/run";

export const runtime = "nodejs";

const VALID: RangeKey[] = ["7d", "30d", "quarter"];

export async function POST(req: Request) {
  let range: RangeKey;
  try {
    const body = await req.json();
    range = body.range;
    if (!VALID.includes(range)) throw new Error("bad range");
  } catch {
    return Response.json({ error: "Invalid request: expected range of 7d | 30d | quarter." }, { status: 400 });
  }

  const metrics = metricsFor(range);
  const { system, user } = buildMessages(metrics);
  const result = await runModel({ system, user, fallback: simulate(metrics) });
  return Response.json(result);
}
