"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Check, Clock, RotateCw, Trophy } from "lucide-react";
import { CARS, TRIP, carName, mileageLabel } from "@/lib/cars";
import { useTripState, useVoterName } from "@/lib/client";
import type { CarResult, TripState } from "@/lib/tally";

export default function ResultsPage() {
  const [name] = useVoterName();
  const [peek, setPeek] = useState(false);
  const { state, error, refresh } = useTripState(name, { reveal: peek, pollMs: 8000 });

  return (
    <main className="relative min-h-dvh overflow-hidden bg-gradient-to-b from-[#111111] via-[#2a2a2a] to-[#6b6b6b] px-5 pt-8 pb-12 text-white sm:min-h-[calc(100dvh-4rem)]">
      <div className="flex items-center justify-between">
        <Link href="/" aria-label="Back" className="grid size-12 place-items-center rounded-full bg-white/15">
          <ArrowLeft size={20} />
        </Link>
        <button
          onClick={refresh}
          aria-label="Refresh"
          className="grid size-12 place-items-center rounded-full bg-white/15 transition active:rotate-180"
        >
          <RotateCw size={18} />
        </button>
      </div>

      {error ? (
        <p className="mt-24 rounded-3xl bg-white/10 p-5 text-center text-sm">{error}</p>
      ) : !state ? (
        <p className="mt-40 text-center text-sm text-white/70">Counting votes…</p>
      ) : state.results ? (
        <Winner results={state.results} provisional={!state.complete} />
      ) : (
        <Waiting state={state} onPeek={() => setPeek(true)} />
      )}
    </main>
  );
}

function Waiting({ state, onPeek }: { state: TripState; onPeek: () => void }) {
  const pct = Math.min(100, (state.doneCount / state.expected) * 100);
  const missing = Math.max(0, state.expected - state.doneCount);
  return (
    <div className="rise mt-8 text-center">
      <p className="flex items-center justify-center gap-1.5 text-sm font-semibold text-white/80">
        <Clock size={15} /> Voting in progress
      </p>
      <h1 className="mt-2 text-[40px] leading-[1.05] font-extrabold tracking-tight">
        Waiting For The Squad
      </h1>

      <div className="relative mx-auto mt-8 grid size-44 place-items-center">
        <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
          <circle cx="50" cy="50" r="44" fill="none" stroke="rgb(255 255 255 / 0.15)" strokeWidth="8" />
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke="white"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${(pct / 100) * 276.5} 276.5`}
            className="transition-all duration-700"
          />
        </svg>
        <div>
          <p className="text-4xl font-extrabold">
            {state.doneCount}/{state.expected}
          </p>
          <p className="text-xs font-semibold text-white/70">friends done</p>
        </div>
      </div>

      <p className="mt-6 text-sm text-white/80">
        The winner is revealed once {missing === 1 ? "1 more friend rates" : `${missing} more friends rate`} all{" "}
        {CARS.length} cars.
      </p>

      {state.voters.length > 0 && (
        <ul className="mx-auto mt-6 max-w-xs space-y-2 text-left">
          {state.voters.map((v) => (
            <li key={v.name} className="flex items-center justify-between rounded-full bg-white/12 px-4 py-2.5 text-sm">
              <span className="font-semibold">{v.name}</span>
              {v.done ? (
                <span className="flex items-center gap-1 text-xs font-bold">
                  <Check size={14} /> Done
                </span>
              ) : (
                <span className="text-xs text-white/70">
                  {v.rated}/{CARS.length} rated
                </span>
              )}
            </li>
          ))}
        </ul>
      )}

      <Link href="/" className="mt-8 block w-full rounded-full bg-white py-4 text-sm font-bold text-ink">
        Rate the cars
      </Link>
      <button onClick={onPeek} className="mt-4 text-xs font-semibold text-white/70 underline underline-offset-4">
        Sneak peek at current standings
      </button>
    </div>
  );
}

function Winner({ results, provisional }: { results: CarResult[]; provisional: boolean }) {
  const [top, ...rest] = results;
  const hasVotes = top.count > 0;
  return (
    <div className="rise">
      <div className="mt-6 text-center">
        <p className="flex items-center justify-center gap-1.5 text-sm font-semibold text-white/85">
          <Trophy size={15} /> {provisional ? "Sneak peek · not final" : "The squad has spoken"}
        </p>
        <h1 className="mt-2 text-[40px] leading-[1.05] font-extrabold tracking-tight">
          {provisional ? "Currently Leading In The Race" : `Our Ride For ${TRIP.destination}`}
        </h1>
      </div>

      <div className="relative mt-8">
        <div className="absolute top-8 bottom-12 -left-9 w-6 rounded-r-3xl bg-white/20" />
        <div className="absolute top-8 bottom-12 -right-9 w-6 rounded-l-3xl bg-white/20" />

        <div className="relative mx-2 rounded-[30px] bg-white px-4 pt-4 pb-10 text-center text-ink">
          <span className="absolute top-4 right-4 rounded-full bg-ink px-2.5 py-1 text-xs font-bold text-white">
            {hasVotes ? `${top.average.toFixed(1)}★` : "No votes"}
          </span>
          <Image
            src={top.car.image}
            alt={carName(top.car)}
            width={1024}
            height={768}
            priority
            className="mx-auto aspect-[4/3] w-full object-contain"
          />
          <p className="text-lg font-semibold">
            {carName(top.car)} {top.car.year}
          </p>
          <p className="text-[28px] font-extrabold tracking-tight">{top.car.priceOmr} OMR</p>
          <p className="text-xs text-ink/50">
            {top.car.horsepower} hp · {mileageLabel(top.car)} · {top.count} vote{top.count === 1 ? "" : "s"}
          </p>
        </div>
        <span className="absolute -bottom-6 left-1/2 grid size-12 -translate-x-1/2 place-items-center rounded-full border-4 border-[#3a3a3a] bg-ink">
          <Trophy size={18} />
        </span>
      </div>

      <h2 className="mt-12 mb-3 text-sm font-bold tracking-wide text-white/80 uppercase">Full ranking</h2>
      <ol className="space-y-2">
        {[top, ...rest].map((r, i) => (
          <li key={r.car.id} className="flex items-center gap-3 rounded-[22px] bg-white/85 p-2.5 pr-4 text-ink backdrop-blur">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink text-xs font-bold text-white">
              {i + 1}
            </span>
            <Image
              src={r.car.image}
              alt=""
              width={160}
              height={120}
              className="h-11 w-14 shrink-0 rounded-xl bg-white object-contain"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <p className="truncate text-sm font-bold">{carName(r.car)}</p>
                <p className="text-sm font-extrabold">{r.count ? `${r.average.toFixed(1)}★` : "–"}</p>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-ink/10">
                <div className="h-full rounded-full bg-ink" style={{ width: `${(r.average / 5) * 100}%` }} />
              </div>
              <p className="mt-0.5 text-[11px] text-ink/50">
                {r.car.priceOmr} OMR · total {r.total} pts
              </p>
            </div>
          </li>
        ))}
      </ol>

      <Link href="/" className="mt-6 block w-full rounded-full bg-white py-4 text-center text-sm font-bold text-ink">
        Back to catalog
      </Link>
    </div>
  );
}
