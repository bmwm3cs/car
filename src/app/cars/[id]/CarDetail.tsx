"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Heart, KeyRound, Zap } from "lucide-react";
import { NameSheet } from "@/components/NameSheet";
import { Stars, starLabel } from "@/components/Stars";
import { CARS, CHEAPEST_ID, TRIP, carName, mileageLabel, pricePerDay, type Car } from "@/lib/cars";
import { submitVote, useTripState, useVoterName } from "@/lib/client";

export function CarDetail({ car }: { car: Car }) {
  const [name, setName] = useVoterName();
  const { state, refresh } = useTripState(name);
  const saved = state?.myVotes[car.id];
  const [picked, setPicked] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [justSaved, setJustSaved] = useState(false);
  const [askName, setAskName] = useState(false);

  const score = picked ?? saved ?? 0;
  const nextCar = CARS.find((c) => c.id !== car.id && state && state.myVotes[c.id] === undefined);

  async function save(voter: string) {
    if (!score) return;
    setBusy(true);
    setError(null);
    try {
      await submitVote(voter, car.id, score);
      setJustSaved(true);
      setPicked(null);
      refresh();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const specs = [
    { label: "Horsepower", value: `${car.horsepower} hp` },
    { label: "0–100 km/h", value: `${car.zeroToHundred} s` },
    { label: "Top speed", value: `${car.maxSpeed} km/h` },
    { label: "Drive", value: car.drive },
    { label: car.electric ? "Power" : "Engine", value: car.electric ? "Electric" : `${car.engine} L` },
    { label: "Mileage", value: mileageLabel(car) },
  ];

  return (
    <main className="flex min-h-dvh flex-col sm:min-h-[calc(100dvh-4rem)]">
      <div className="relative px-5 pt-8">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="Back" className="grid size-12 place-items-center rounded-full bg-white">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex items-center gap-2 rounded-full bg-white/60 px-3 py-1.5 text-xs font-semibold">
            <span className="size-3.5 rounded-full ring-2 ring-white" style={{ background: car.colorHex }} />
            {car.color}
            <span className="text-ink/30">·</span>
            {car.year}
          </div>
          <span
            className={`grid size-12 place-items-center rounded-full ${saved ? "bg-ink text-white" : "bg-white"}`}
            aria-label={saved ? "Rated" : "Not rated yet"}
          >
            <Heart size={20} className={saved ? "fill-white" : ""} />
          </span>
        </div>

        <div className="relative mx-auto mt-4 max-w-[380px]">
          <div className="absolute inset-x-6 bottom-3 h-16 rounded-[50%] border border-white/90 bg-white/30" />
          <Image
            src={car.image}
            alt={carName(car)}
            width={1024}
            height={768}
            priority
            className="rise relative aspect-[4/3] w-full object-contain mix-blend-multiply"
          />
          <span className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-bold shadow-sm">
            {car.electric ? <Zap size={14} className="fill-ink" /> : <KeyRound size={14} />}
            {car.class}
          </span>
        </div>
      </div>

      <section className="relative mt-8 flex-1 rounded-t-[34px] bg-white px-6 pt-7 pb-10">
        <span className="absolute -top-6 right-6 grid size-12 place-items-center rounded-full bg-ink text-white">
          <KeyRound size={20} />
        </span>

        <h1 className="text-[26px] leading-tight font-extrabold tracking-tight">
          {carName(car)} {car.year}
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-ink/60">{car.tagline}</p>

        <dl className="mt-5 grid grid-cols-3 gap-2">
          {specs.map((s) => (
            <div key={s.label} className="rounded-2xl bg-mist px-3 py-2.5">
              <dt className="text-[10px] font-semibold tracking-wide text-ink/50 uppercase">{s.label}</dt>
              <dd className="text-sm font-bold">{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-xs text-ink/50">
          {car.body} · {car.transmission} · {car.seats} seats · {car.doors} doors
        </p>

        <div className="mt-5 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold text-ink/50">
              Whole trip · {TRIP.start} – {TRIP.end}
            </p>
            <div className="flex items-center gap-2">
              <span className="text-[28px] font-extrabold tracking-tight">{car.priceOmr} OMR</span>
              <span className="rounded-full bg-ink px-2 py-0.5 text-[11px] font-bold text-white">
                ~{pricePerDay(car)}/day
              </span>
            </div>
          </div>
          {car.id === CHEAPEST_ID && (
            <span className="mb-2 rounded-full bg-moss-300/60 px-2.5 py-1 text-[11px] font-bold">Cheapest</span>
          )}
        </div>

        <div className="mt-5 rounded-[24px] bg-mist p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold">{saved ? "Your rating" : "Rate this car"}</p>
            <p className="text-xs font-semibold text-ink/50">{score ? starLabel(score) : "Tap a star"}</p>
          </div>
          <div className="mt-2 flex justify-center">
            <Stars
              value={score}
              size={36}
              onChange={(n) => {
                setPicked(n);
                setJustSaved(false);
              }}
            />
          </div>
        </div>

        {error && <p className="mt-3 text-center text-sm font-semibold text-red-600">{error}</p>}

        {justSaved && picked === null ? (
          <div className="mt-4 space-y-2">
            <p className="flex items-center justify-center gap-1.5 text-sm font-bold">
              <Check size={16} /> Vote saved
            </p>
            {nextCar ? (
              <Link
                href={`/cars/${nextCar.id}`}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-4 text-sm font-bold text-white"
              >
                Next: {carName(nextCar)} <ArrowRight size={16} />
              </Link>
            ) : (
              <Link
                href="/results"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-4 text-sm font-bold text-white"
              >
                All rated — see results <ArrowRight size={16} />
              </Link>
            )}
          </div>
        ) : (
          <button
            disabled={!score || busy || (picked === null && saved !== undefined)}
            onClick={() => (name ? save(name) : setAskName(true))}
            className="mt-4 w-full rounded-full bg-ink py-4 text-sm font-bold text-white transition active:scale-[0.98] disabled:opacity-40"
          >
            {busy
              ? "Saving…"
              : !score
                ? "Pick 1–5 stars"
                : picked === null && saved !== undefined
                  ? `You gave it ${saved}★`
                  : `Vote ${score}★ for ${carName(car)}`}
          </button>
        )}
      </section>

      {askName && (
        <NameSheet
          friends={state?.friends ?? null}
          current=""
          onPick={(n) => {
            setName(n);
            setAskName(false);
            save(n);
          }}
          onClose={() => setAskName(false)}
        />
      )}
    </main>
  );
}
