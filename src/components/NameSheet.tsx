"use client";

import { useState } from "react";
import { X } from "lucide-react";

export function NameSheet({
  friends,
  current,
  onPick,
  onClose,
}: {
  friends: string[] | null;
  current: string;
  onPick: (name: string) => void;
  onClose?: () => void;
}) {
  const [draft, setDraft] = useState(current);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 backdrop-blur-sm sm:items-center">
      <div className="rise w-full max-w-[440px] rounded-t-[34px] bg-white p-6 pb-10 sm:rounded-[34px]">
        <div className="mb-1 flex items-start justify-between">
          <h2 className="text-2xl font-extrabold tracking-tight">Who&apos;s voting?</h2>
          {onClose && (
            <button
              onClick={onClose}
              aria-label="Close"
              className="grid size-9 place-items-center rounded-full bg-mist"
            >
              <X size={18} />
            </button>
          )}
        </div>
        <p className="mb-5 text-sm text-ink/60">
          Your name is saved on this device so you can change your ratings later.
        </p>

        {friends ? (
          <div className="flex flex-wrap gap-2">
            {friends.map((f) => (
              <button
                key={f}
                onClick={() => onPick(f)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  f === current ? "bg-ink text-white" : "bg-mist hover:bg-ink/10"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (draft.trim()) onPick(draft.trim());
            }}
            className="space-y-3"
          >
            <input
              autoFocus
              value={draft}
              maxLength={30}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-full bg-mist px-5 py-3.5 text-base outline-none ring-ink/20 focus:ring-2"
            />
            <button
              disabled={!draft.trim()}
              className="w-full rounded-full bg-ink py-4 text-sm font-bold text-white disabled:opacity-40"
            >
              Start voting
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
