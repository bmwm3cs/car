import Link from "next/link";
import { CarFront, Trophy, UserRound } from "lucide-react";

export function BottomNav({
  ratedCount,
  resultsReady,
  onProfile,
}: {
  ratedCount: number;
  resultsReady: boolean;
  onProfile: () => void;
}) {
  return (
    <nav className="fixed inset-x-0 bottom-5 z-40 flex justify-center gap-2">
      <Link
        href="/"
        aria-label="Catalog"
        className="grid size-14 place-items-center rounded-full bg-ink text-white shadow-lg"
      >
        <CarFront size={22} />
      </Link>
      <div className="glass flex items-center gap-1 rounded-full bg-white/80 px-2">
        <span className="relative grid size-11 place-items-center" aria-label={`${ratedCount} cars rated`}>
          <span className="text-sm font-extrabold">★</span>
          <span className="absolute top-1.5 right-1 grid size-4 place-items-center rounded-full bg-ink text-[9px] font-bold text-white">
            {ratedCount}
          </span>
        </span>
        <Link href="/results" aria-label="Results" className="relative grid size-11 place-items-center">
          <Trophy size={20} />
          {resultsReady && (
            <span className="absolute top-2 right-2 size-2 rounded-full bg-moss-500 ring-2 ring-white" />
          )}
        </Link>
        <button onClick={onProfile} aria-label="Change name" className="grid size-11 place-items-center">
          <UserRound size={20} />
        </button>
      </div>
    </nav>
  );
}
