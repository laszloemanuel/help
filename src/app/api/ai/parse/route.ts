import { parseWithAI } from "@/lib/ai";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = await parseWithAI(body);
    return Response.json(parsed);
  } catch (error) {
    return Response.json({ error: "Értelmezési hiba", detail: String(error) }, { status: 400 });
  }
}
