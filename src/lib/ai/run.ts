import Anthropic from "@anthropic-ai/sdk";

export function extractJson<T>(text: string): T {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const raw = fenced ? fenced[1] : text;
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error("no JSON object in model output");
  return JSON.parse(raw.slice(start, end + 1)) as T;
}

type Meta = { source: "anthropic" | "simulated"; notice?: string };

/**
 * Calls Claude server-side with the given prompt and returns parsed JSON.
 * If no ANTHROPIC_API_KEY is set — or the call/parse fails — returns `fallback`
 * (the deterministic simulated result) so the demo always works.
 */
export async function runModel<T>({
  system,
  user,
  fallback,
  maxTokens = 1000,
}: {
  system: string;
  user: string;
  fallback: T;
  maxTokens?: number;
}): Promise<T & Meta> {
  if (!process.env.ANTHROPIC_API_KEY) {
    return { ...fallback, source: "simulated" };
  }
  try {
    const client = new Anthropic();
    const resp = await client.messages.create({
      model: "claude-opus-4-8",
      max_tokens: maxTokens,
      system,
      messages: [{ role: "user", content: user }],
    });
    const block = resp.content.find((b) => b.type === "text");
    if (!block || block.type !== "text") throw new Error("empty model response");
    return { ...extractJson<T>(block.text), source: "anthropic" };
  } catch (err) {
    return {
      ...fallback,
      source: "simulated",
      notice: `Live model unavailable (${err instanceof Error ? err.message : "error"}); showing a simulated result.`,
    };
  }
}
