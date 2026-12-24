import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Vote } from "./tally";

const SUPABASE_URL = projectOrigin(process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL);
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

// supabase-js appends /rest/v1 itself, so a pasted "RESTful endpoint" URL must be cut back to the origin.
function projectOrigin(raw: string | undefined) {
  const value = raw?.trim();
  if (!value) return undefined;
  try {
    return new URL(value.includes("://") ? value : `https://${value}`).origin;
  } catch {
    return value;
  }
}

let client: SupabaseClient | null = null;
function supabase() {
  if (!SUPABASE_URL || !SUPABASE_KEY) return null;
  client ??= createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });
  return client;
}

export const storageKind = () => (supabase() ? "supabase" : "file") as "supabase" | "file";

// Serverless hosts have a read-only, per-instance filesystem, so the file store is local-dev only.
function assertFileStoreAllowed() {
  if (process.env.VERCEL) {
    throw new Error(
      "Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in your Vercel project settings.",
    );
  }
}

const FILE = path.join(process.cwd(), ".data", "votes.json");

async function readFile(): Promise<Vote[]> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8")) as Vote[];
  } catch {
    return [];
  }
}

async function writeFile(votes: Vote[]) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(votes, null, 2));
}

export async function listVotes(): Promise<Vote[]> {
  const db = supabase();
  if (!db) {
    assertFileStoreAllowed();
    return readFile();
  }
  const { data, error } = await db.from("votes").select("voter, car_id, score");
  if (error) throw new Error(error.message);
  return data.map((r) => ({ voter: r.voter, carId: r.car_id, score: r.score }));
}

export async function saveVote(vote: Vote) {
  const db = supabase();
  if (!db) {
    assertFileStoreAllowed();
    const votes = (await readFile()).filter(
      (v) => !(v.voter === vote.voter && v.carId === vote.carId),
    );
    await writeFile([...votes, vote]);
    return;
  }
  const { error } = await db.from("votes").upsert(
    { voter: vote.voter, car_id: vote.carId, score: vote.score, updated_at: new Date().toISOString() },
    { onConflict: "voter,car_id" },
  );
  if (error) throw new Error(error.message);
}

export async function clearVotes() {
  const db = supabase();
  if (!db) {
    assertFileStoreAllowed();
    await writeFile([]);
    return;
  }
  const { error } = await db.from("votes").delete().neq("voter", "");
  if (error) throw new Error(error.message);
}
