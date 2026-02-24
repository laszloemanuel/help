import { calendarEventSchema } from "@/lib/schemas";

export async function POST(req: Request) {
  const body = await req.json();
  const event = calendarEventSchema.parse(body);
  return Response.json({ ok: true, event });
}
