import { getCar } from "@/lib/cars";
import { tripFriends } from "@/lib/config";
import { saveVote } from "@/lib/store";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    voter?: unknown;
    carId?: unknown;
    score?: unknown;
  } | null;

  const voter = typeof body?.voter === "string" ? body.voter.trim() : "";
  const carId = typeof body?.carId === "string" ? body.carId : "";
  const score = Number(body?.score);

  if (!voter || voter.length > 30) {
    return Response.json({ error: "Please enter your name (max 30 characters)." }, { status: 400 });
  }
  const friends = tripFriends();
  if (friends && !friends.includes(voter)) {
    return Response.json({ error: "That name is not on the trip list." }, { status: 403 });
  }
  if (!getCar(carId)) {
    return Response.json({ error: "Unknown car." }, { status: 400 });
  }
  if (!Number.isInteger(score) || score < 1 || score > 5) {
    return Response.json({ error: "Score must be between 1 and 5." }, { status: 400 });
  }

  try {
    await saveVote({ voter, carId, score });
    return Response.json({ ok: true });
  } catch (err) {
    return Response.json({ error: (err as Error).message }, { status: 500 });
  }
}
