"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import type { TripState } from "./tally";

const NAME_KEY = "almaty-ride:voter";
const NAME_EVENT = "almaty-ride:voter-change";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(NAME_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(NAME_EVENT, onChange);
  };
}

export function useVoterName() {
  const name = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(NAME_KEY) ?? "",
    () => null,
  );
  const setName = useCallback((value: string) => {
    if (value) localStorage.setItem(NAME_KEY, value);
    else localStorage.removeItem(NAME_KEY);
    window.dispatchEvent(new Event(NAME_EVENT));
  }, []);
  // `null` means we're on the server / before hydration and don't know the name yet.
  return [name, setName] as const;
}

/** Lets each friend get a personal link like `/?me=Ali` that remembers who they are. */
export function useNameFromLink() {
  useEffect(() => {
    const url = new URL(window.location.href);
    const me = url.searchParams.get("me")?.trim();
    if (!me) return;
    localStorage.setItem(NAME_KEY, me.slice(0, 30));
    window.dispatchEvent(new Event(NAME_EVENT));
    url.searchParams.delete("me");
    window.history.replaceState(null, "", url);
  }, []);
}

export function useTripState(voter: string | null, opts: { reveal?: boolean; pollMs?: number } = {}) {
  const [state, setState] = useState<TripState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const refresh = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    if (voter === null) return;
    const ctrl = new AbortController();
    const params = new URLSearchParams({ voter });
    if (opts.reveal) params.set("reveal", "1");
    fetch(`/api/state?${params}`, { signal: ctrl.signal, cache: "no-store" })
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error ?? "Failed to load votes");
        setState(json);
        setError(null);
      })
      .catch((err: Error) => {
        if (err.name !== "AbortError") setError(err.message);
      });
    return () => ctrl.abort();
  }, [voter, opts.reveal, tick]);

  useEffect(() => {
    if (!opts.pollMs) return;
    const id = setInterval(refresh, opts.pollMs);
    return () => clearInterval(id);
  }, [opts.pollMs, refresh]);

  return { state, error, refresh };
}

export async function submitVote(voter: string, carId: string, score: number) {
  const res = await fetch("/api/votes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ voter, carId, score }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error ?? "Could not save your vote");
}
