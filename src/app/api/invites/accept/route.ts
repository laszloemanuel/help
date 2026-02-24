import { z } from "zod";
const acceptSchema = z.object({ inviteToken: z.string().min(10) });

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = acceptSchema.parse(body);
  return Response.json({ ok: true, accepted: parsed.inviteToken.slice(0, 6) });
}
