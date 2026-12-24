import Image from "next/image";
import Link from "next/link";
import { Heart, Zap } from "lucide-react";
import { carName, mileageLabel, type Car } from "@/lib/cars";

export function CarCard({ car, myScore, index }: { car: Car; myScore?: number; index: number }) {
  const rated = myScore !== undefined;
  return (
    <Link
      href={`/cars/${car.id}`}
      className="rise group relative block pb-5"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="rounded-[26px] bg-white px-3 pt-3 pb-7 text-center shadow-[0_10px_30px_-18px_rgb(20_30_15/0.35)] transition group-hover:-translate-y-0.5">
        <div className="relative">
          <span className="absolute -top-1 -right-1 z-10 rounded-full bg-ink px-2 py-0.5 text-[10px] font-bold text-white">
            {car.mileageKm === null ? "∞ km" : mileageLabel(car)}
          </span>
          {car.electric && (
            <span className="absolute -top-1 -left-1 z-10 grid size-5 place-items-center rounded-full bg-moss-300 text-ink">
              <Zap size={11} className="fill-ink" />
            </span>
          )}
          <Image
            src={car.image}
            alt={carName(car)}
            width={400}
            height={300}
            className="mx-auto aspect-[4/3] w-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <p className="mt-1 text-sm font-semibold">{carName(car)}</p>
        <p className="text-xl font-extrabold tracking-tight">
          {car.priceOmr} <span className="text-xs font-bold text-ink/50">OMR</span>
        </p>
      </div>
      <span
        className={`absolute bottom-0 left-1/2 grid size-11 -translate-x-1/2 place-items-center rounded-full border-4 border-[#e4e7e1] transition ${
          rated ? "bg-ink text-white" : "bg-white text-ink"
        }`}
        aria-label={rated ? `You rated ${myScore} stars` : "Not rated yet"}
      >
        {rated ? (
          <span className="text-xs font-extrabold">{myScore}★</span>
        ) : (
          <Heart size={17} strokeWidth={2} />
        )}
      </span>
    </Link>
  );
}
