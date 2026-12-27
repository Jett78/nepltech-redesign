import React from "react";

const bar = "animate-pulse rounded bg-zinc-200";

export function TableSkeleton({
  rows = 6,
  cols = 5,
}: {
  rows?: number;
  cols?: number;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
      <div className="flex items-center justify-between border-b border-zinc-100 px-4 py-3">
        <div className={`${bar} h-4 w-36`} />
        <div className={`${bar} h-8 w-48`} />
      </div>
      <div className="flex gap-4 border-b border-zinc-100 px-4 py-3">
        {Array.from({ length: cols }).map((_, i) => (
          <div key={i} className={`${bar} h-3 flex-1`} />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, r) => (
        <div
          key={r}
          className="flex items-center gap-4 border-b border-zinc-50 px-4 py-3 last:border-b-0"
        >
          {Array.from({ length: cols }).map((_, c) => (
            <div key={c} className="flex-1">
              <div className={`${bar} h-3.5 ${c === 0 ? "w-3/4" : "w-1/2"}`} />
              {c === 0 && <div className={`${bar} mt-1.5 h-3 w-1/2`} />}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function CardGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-zinc-200 bg-white p-4"
        >
          <div className={`${bar} h-40 w-full rounded-xl`} />
          <div className={`${bar} mt-4 h-4 w-2/3`} />
          <div className={`${bar} mt-2 h-3 w-full`} />
          <div className={`${bar} mt-1.5 h-3 w-4/5`} />
          <div className={`${bar} mt-4 h-8 w-24`} />
        </div>
      ))}
    </div>
  );
}

export function OverviewSkeleton() {
  return (
    <div>
      <div className="mb-6 rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8">
        <div className={`${bar} h-3 w-40`} />
        <div className={`${bar} mt-3 h-7 w-64`} />
        <div className={`${bar} mt-2 h-4 w-80 max-w-full`} />
        <div className="mt-5 flex flex-wrap gap-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className={`${bar} h-16 w-32 rounded-2xl`} />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-zinc-200 bg-white p-4"
          >
            <div className={`${bar} h-3 w-24`} />
            <div className={`${bar} mt-3 h-7 w-16`} />
            <div className={`${bar} mt-2 h-3 w-20`} />
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {Array.from({ length: 2 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-zinc-200 bg-white p-4"
          >
            <div className={`${bar} h-4 w-40`} />
            <div className={`${bar} mt-4 h-48 w-full rounded-xl`} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function FormSkeleton() {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4">
      <div className={`${bar} h-4 w-44`} />
      <div className={`${bar} mt-2 h-3 w-72 max-w-full`} />
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i}>
            <div className={`${bar} h-3 w-24`} />
            <div className={`${bar} mt-2 h-10 w-full rounded-md`} />
          </div>
        ))}
      </div>
      <div className={`${bar} mt-6 h-10 w-32`} />
    </div>
  );
}
