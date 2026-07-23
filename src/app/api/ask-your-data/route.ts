import { buildMessages, simulate, type Answer } from "@/lib/ai/ask-your-data";
import { runModel } from "@/lib/ai/run";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let question: string;
  try {
    const body = await req.json();
    question = (body.question ?? "").toString().trim();
    if (!question) throw new Error("empty question");
    if (question.length > 500) question = question.slice(0, 500);
  } catch {
    return Response.json({ error: "Invalid request: expected a non-empty question." }, { status: 400 });
  }

  const { system, user } = buildMessages(question);
  const result = await runModel<Answer>({ system, user, fallback: simulate(question) });
  return Response.json(result);
}
