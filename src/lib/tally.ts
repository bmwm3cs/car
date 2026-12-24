import { CARS, type Car } from "./cars";

export type Vote = { voter: string; carId: string; score: number };

export type CarResult = {
  car: Car;
  total: number;
  average: number;
  count: number;
};

export type VoterStatus = { name: string; rated: number; done: boolean };

export type TripState = {
  friends: string[] | null;
  expected: number;
  voters: VoterStatus[];
  doneCount: number;
  complete: boolean;
  myVotes: Record<string, number>;
  results: CarResult[] | null;
  storage: "supabase" | "file";
};

export function voterStatuses(votes: Vote[], friends: string[] | null): VoterStatus[] {
  const counts = new Map<string, number>();
  for (const f of friends ?? []) counts.set(f, 0);
  for (const v of votes) counts.set(v.voter, (counts.get(v.voter) ?? 0) + 1);
  return [...counts.entries()]
    .map(([name, rated]) => ({ name, rated, done: rated >= CARS.length }))
    .sort((a, b) => Number(b.done) - Number(a.done) || a.name.localeCompare(b.name));
}

export function rankCars(votes: Vote[]): CarResult[] {
  return CARS.map((car) => {
    const scores = votes.filter((v) => v.carId === car.id).map((v) => v.score);
    const total = scores.reduce((s, n) => s + n, 0);
    return { car, total, count: scores.length, average: scores.length ? total / scores.length : 0 };
  }).sort(
    (a, b) => b.average - a.average || b.total - a.total || a.car.priceOmr - b.car.priceOmr,
  );
}
