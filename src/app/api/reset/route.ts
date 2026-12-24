import { clearVotes } from "@/lib/store";

export async function POST(request: Request) {
  const { key } = ((await request.json().catch(() => ({}))) ?? {}) as { key?: string };
  const adminKey = process.env.ADMIN_KEY;

  if (!adminKey || key !== adminKey) {
    return Response.json({ error: "Wrong admin key." }, { status: 401 });
  }
  try {
    await clearVotes();
    return Response.json({ ok: true });
  } catch (err) {
    return Response.json({ error: (err as Error).message }, { status: 500 });
  }
}
