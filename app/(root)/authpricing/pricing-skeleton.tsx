const SkeletonCard = () => {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-secondarymain/15 bg-white p-7">
      <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-secondarymain/30 via-[#3E7CB1]/30 to-primarymain/30" />

      {/* category icon + label */}
      <div className="mb-4 flex items-center gap-3">
        <div className="h-11 w-11 rounded-xl bg-secondarymain/10" />
        <div className="h-3 w-28 rounded-full bg-zinc-200" />
      </div>

      {/* name + description */}
      <div className="h-6 w-3/4 rounded-md bg-zinc-200" />
      <div className="mb-5 mt-3 space-y-2">
        <div className="h-3.5 w-full rounded-full bg-zinc-100" />
        <div className="h-3.5 w-2/3 rounded-full bg-zinc-100" />
      </div>

      {/* price */}
      <div className="flex items-baseline gap-2">
        <div className="h-4 w-9 rounded bg-zinc-200" />
        <div className="h-9 w-32 rounded-md bg-zinc-200" />
        <div className="h-3.5 w-14 rounded-full bg-zinc-100" />
      </div>

      {/* delivery / revisions / support box */}
      <div className="mt-5 space-y-2.5 rounded-2xl bg-[#F2F7F9] px-4 py-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex items-center gap-2.5">
            <div className="h-4 w-4 rounded bg-secondarymain/15" />
            <div className="h-3.5 w-16 rounded-full bg-zinc-200" />
            <div className="h-3.5 w-20 rounded-full bg-zinc-300/70" />
          </div>
        ))}
      </div>

      {/* what's included */}
      <div className="mb-3.5 mt-6 h-3 w-32 rounded-full bg-zinc-200" />
      <div className="space-y-2.5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-2.5">
            <div className="h-5 w-5 flex-none rounded-full bg-secondarymain/10" />
            <div
              className="h-3.5 rounded-full bg-zinc-100"
              style={{ width: `${88 - i * 9}%` }}
            />
          </div>
        ))}
      </div>

      {/* buttons */}
      <div className="mt-auto pt-7">
        <div className="h-12 w-full rounded-xl bg-secondarymain/25" />
        <div className="mt-2.5 flex gap-2.5">
          <div className="h-11 flex-1 rounded-xl border border-secondarymain/15 bg-zinc-50" />
          <div className="h-11 w-12 flex-none rounded-xl border border-emerald-200 bg-emerald-50" />
        </div>
      </div>
    </div>
  );
};

export const PricingSkeleton = () => {
  return (
    <div className="w-full animate-pulse">
      {/* filter tabs */}
      <div className="mb-12 flex justify-center">
        <div className="inline-flex gap-1 rounded-full border border-secondarymain/15 bg-white p-1.5">
          <div className="h-10 w-36 rounded-full bg-secondarymain/25" />
          <div className="h-10 w-44 rounded-full bg-zinc-100" />
          <div className="h-10 w-40 rounded-full bg-zinc-100" />
        </div>
      </div>

      {/* cards */}
      <div className="grid items-stretch justify-center gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, idx) => (
          <SkeletonCard key={idx} />
        ))}
      </div>

      {/* compare table hint */}
      <div className="mt-20">
        <div className="mx-auto h-7 w-72 rounded-md bg-zinc-200" />
        <div className="mx-auto mt-3 h-3.5 w-56 rounded-full bg-zinc-100" />
        <div className="mt-9 overflow-hidden rounded-[1.4rem] border border-secondarymain/15 bg-white">
          <div className="h-14 bg-gradient-to-r from-[#0B2E5C]/25 to-secondarymain/25" />
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="flex gap-6 border-t border-zinc-100 px-5 py-4"
            >
              <div className="h-3.5 w-28 flex-none rounded-full bg-zinc-200" />
              <div className="h-3.5 w-full rounded-full bg-zinc-100" />
              <div className="h-3.5 w-full rounded-full bg-zinc-100" />
              <div className="h-3.5 w-full rounded-full bg-zinc-100" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
