import Anthropic from "@anthropic-ai/sdk";
import { buildMessages, simulate, type Handoff, type Patient } from "@/lib/ai/shift-handoff";

export const runtime = "nodejs";

function extractJson(text: string): Handoff {
  // tolerate accidental code fences or leading prose
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const raw = fenced ? fenced[1] : text;
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error("no JSON object in model output");
  return JSON.parse(raw.slice(start, end + 1)) as Handoff;
}

export async function POST(req: Request) {
  let patients: Patient[];
  try {
    ({ patients } = await req.json());
    if (!Array.isArray(patients) || patients.length === 0) throw new Error("no patients");
  } catch {
    return Response.json({ error: "Invalid request: expected a non-empty patients array." }, { status: 400 });
  }

  // No key configured → deterministic simulated handoff so the demo always works.
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json(simulate(patients));
  }

  const { system, user } = buildMessages(patients);
  try {
    const client = new Anthropic();
    const resp = await client.messages.create({
      model: "claude-opus-4-8",
      max_tokens: 1000,
      system,
      messages: [{ role: "user", content: user }],
    });
    const text = resp.content.find((b) => b.type === "text");
    if (!text || text.type !== "text") throw new Error("empty model response");
    const parsed = extractJson(text.text);
    return Response.json({ ...parsed, source: "anthropic" } satisfies Handoff);
  } catch (err) {
    // Any API/parse failure: fall back to the simulated handoff, flagged so the UI can note it.
    const fallback = simulate(patients);
    return Response.json({
      ...fallback,
      source: "simulated",
      notice: `Live model unavailable (${err instanceof Error ? err.message : "error"}); showing a simulated handoff.`,
    });
  }
}
