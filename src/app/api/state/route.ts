import type { NextRequest } from "next/server";
import { expectedVoters, tripFriends } from "@/lib/config";
import { listVotes, storageKind } from "@/lib/store";
import { rankCars, voterStatuses, type TripState } from "@/lib/tally";

export async function GET(request: NextRequest) {
  const voter = request.nextUrl.searchParams.get("voter")?.trim() ?? "";
  const reveal = request.nextUrl.searchParams.get("reveal") === "1";

  try {
    const votes = await listVotes();
    const friends = tripFriends();
    const expected = expectedVoters();
    const voters = voterStatuses(votes, friends);
    const doneCount = voters.filter((v) => v.done).length;
    const complete = doneCount >= expected;

    const myVotes: Record<string, number> = {};
    for (const v of votes) if (v.voter === voter) myVotes[v.carId] = v.score;

    const state: TripState = {
      friends,
      expected,
      voters,
      doneCount,
      complete,
      myVotes,
      results: complete || reveal ? rankCars(votes) : null,
      storage: storageKind(),
    };
    return Response.json(state, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    return Response.json({ error: (err as Error).message }, { status: 500 });
  }
}
