import { z } from "zod";
const workspaceSchema = z.object({ name: z.string().min(2), timezone: z.string().default("Europe/Budapest") });

export async function POST(req: Request) {
  const body = await req.json();
  const workspace = workspaceSchema.parse(body);
  return Response.json({ ok: true, workspace });
}
