"use client";

import { Star } from "lucide-react";

const LABELS = ["", "Nope", "Meh", "Okay", "Like it", "Love it"];

export function Stars({
  value,
  onChange,
  size = 30,
}: {
  value: number;
  onChange?: (v: number) => void;
  size?: number;
}) {
  return (
    <div className="flex items-center gap-1.5" role={onChange ? "radiogroup" : undefined}>
      {[1, 2, 3, 4, 5].map((n) => {
        const filled = n <= value;
        const icon = (
          <Star
            width={size}
            height={size}
            strokeWidth={1.6}
            className={filled ? "fill-ink text-ink" : "text-ink/25"}
          />
        );
        return onChange ? (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={n === value}
            aria-label={`${n} star${n > 1 ? "s" : ""} – ${LABELS[n]}`}
            onClick={() => onChange(n)}
            className="transition-transform active:scale-90"
          >
            {icon}
          </button>
        ) : (
          <span key={n}>{icon}</span>
        );
      })}
    </div>
  );
}

export function starLabel(n: number) {
  return LABELS[n] ?? "";
}
