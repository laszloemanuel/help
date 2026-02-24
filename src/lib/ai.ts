import { aiParseRequestSchema, aiResultSchema } from "./schemas";

export async function parseWithAI(payload: unknown) {
  const parsed = aiParseRequestSchema.parse(payload);
  const text = parsed.text.toLowerCase();
  const maybeEvent = /holnap|meeting|találkozó|calendar/.test(text);

  const result = maybeEvent
    ? {
        type: "event",
        confidence: 0.74,
        questions: text.includes("hány") ? ["Pontosan mikor kezdődjön?"] : [],
        event: {
          title: parsed.text,
          timezone: "Europe/Budapest"
        }
      }
    : {
        type: "task",
        confidence: 0.82,
        questions: [],
        task: {
          title: parsed.text,
          workspaceId: parsed.workspaceId,
          labels: []
        }
      };

  return aiResultSchema.parse(result);
}
