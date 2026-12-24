"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Bell, Search, SlidersHorizontal } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";
import { CarCard } from "@/components/CarCard";
import { NameSheet } from "@/components/NameSheet";
import { CARS, TRIP, carName, type Car } from "@/lib/cars";
import { useTripState, useVoterName } from "@/lib/client";

const FILTERS: { id: string; label: string; test: (c: Car) => boolean }[] = [
  { id: "all", label: "All", test: () => true },
  { id: "electric", label: "Electric", test: (c) => c.electric },
  { id: "petrol", label: "Petrol", test: (c) => !c.electric },
  { id: "business", label: "Business", test: (c) => c.class.startsWith("Business") },
  { id: "unlimited", label: "Unlimited km", test: (c) => c.mileageKm === null },
];

const SORTS: { label: string; compare: (a: Car, b: Car) => number }[] = [
  { label: "Cheapest", compare: (a, b) => a.priceOmr - b.priceOmr },
  { label: "Most power", compare: (a, b) => b.horsepower - a.horsepower },
  { label: "Quickest", compare: (a, b) => a.zeroToHundred - b.zeroToHundred },
  { label: "Most km", compare: (a, b) => (b.mileageKm ?? 1e9) - (a.mileageKm ?? 1e9) },
];

export default function CatalogPage() {
  const [name, setName] = useVoterName();
  const { state } = useTripState(name);
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState(0);
  const [query, setQuery] = useState("");
  const [editingName, setEditingName] = useState(false);

  const cars = useMemo(() => {
    const q = query.trim().toLowerCase();
    const test = FILTERS.find((f) => f.id === filter)!.test;
    return CARS.filter((c) => test(c) && (!q || `${carName(c)} ${c.year}`.toLowerCase().includes(q))).sort(
      SORTS[sort].compare,
    );
  }, [filter, sort, query]);

  const myVotes = state?.myVotes ?? {};
  const ratedCount = Object.keys(myVotes).length;
  const showSheet = name === "" || editingName;

  return (
    <main className="px-5 pt-8 pb-32">
      <header className="mb-5 flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wide text-ink/50 uppercase">
            {TRIP.destination} · {TRIP.start} – {TRIP.end}
          </p>
          <h1 className="text-[40px] leading-tight font-extrabold tracking-tight">Catalog</h1>
        </div>
        <Link
          href="/results"
          aria-label="Results"
          className="glass relative mt-3 grid size-12 place-items-center rounded-full"
        >
          <Bell size={20} className="fill-ink" />
          {state?.complete && (
            <span className="absolute top-2.5 right-3 size-2.5 rounded-full bg-moss-500 ring-2 ring-white" />
          )}
        </Link>
      </header>

      <div className="glass mb-4 flex items-center gap-3 rounded-full px-5 py-3">
        <Search size={18} className="text-ink/60" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search"
          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-ink/40"
        />
        <button
          onClick={() => setSort((s) => (s + 1) % SORTS.length)}
          className="flex items-center gap-1.5 text-xs font-semibold"
          aria-label="Change sort order"
        >
          {SORTS[sort].label}
          <SlidersHorizontal size={18} />
        </button>
      </div>

      <div className="no-scrollbar -mx-5 mb-5 flex gap-2 overflow-x-auto px-5">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              filter === f.id ? "bg-ink text-white" : "bg-white/80 hover:bg-white"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {name && (
        <section className="glass rise mb-5 rounded-[26px] p-4">
          <div className="flex items-center justify-between text-sm">
            <p>
              Hi <span className="font-bold">{name}</span>, you&apos;ve rated{" "}
              <span className="font-bold">
                {ratedCount}/{CARS.length}
              </span>{" "}
              cars
            </p>
            {state && (
              <span className="rounded-full bg-ink px-2.5 py-1 text-[11px] font-bold text-white">
                {state.doneCount}/{state.expected} friends done
              </span>
            )}
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/10">
            <div
              className="h-full rounded-full bg-ink transition-all duration-700"
              style={{ width: `${(ratedCount / CARS.length) * 100}%` }}
            />
          </div>
          {state?.complete && (
            <Link href="/results" className="mt-3 block text-sm font-bold underline underline-offset-4">
              Everyone voted — see the winner →
            </Link>
          )}
        </section>
      )}

      {cars.length ? (
        <div className="grid grid-cols-2 gap-x-3 gap-y-4">
          {cars.map((car, i) => (
            <CarCard key={car.id} car={car} myScore={myVotes[car.id]} index={i} />
          ))}
        </div>
      ) : (
        <p className="py-16 text-center text-sm text-ink/50">No cars match that search.</p>
      )}

      <BottomNav
        ratedCount={ratedCount}
        resultsReady={!!state?.complete}
        onProfile={() => setEditingName(true)}
      />

      {showSheet && (
        <NameSheet
          friends={state?.friends ?? null}
          current={name ?? ""}
          onPick={(n) => {
            setName(n);
            setEditingName(false);
          }}
          onClose={name ? () => setEditingName(false) : undefined}
        />
      )}
    </main>
  );
}
