import "server-only";

export function tripFriends(): string[] | null {
  const list = (process.env.TRIP_FRIENDS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return list.length ? [...new Set(list)] : null;
}

export function expectedVoters(): number {
  const friends = tripFriends();
  if (friends) return friends.length;
  const n = Number(process.env.EXPECTED_VOTERS);
  return Number.isInteger(n) && n > 0 ? n : 3;
}
