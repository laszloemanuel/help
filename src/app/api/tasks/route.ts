import { taskInputSchema } from "@/lib/schemas";

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = taskInputSchema.parse(body);
  return Response.json({ ok: true, task: parsed });
}
