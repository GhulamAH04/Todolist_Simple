"use client";

export default function TodoStats({
  total,
  done,
  labels,
}: {
  total: number;
  done: number;
  labels: {
    total: string;
    completed: string;
    progress: string;
  };
}) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div className="grid gap-3 md:grid-cols-3">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <p className="text-xs text-white/60">{labels.total}</p>
        <p className="mt-1 text-2xl font-semibold text-white">{total}</p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <p className="text-xs text-white/60">{labels.completed}</p>
        <p className="mt-1 text-2xl font-semibold text-white">{done}</p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <p className="text-xs text-white/60">{labels.progress}</p>
        <div className="mt-2">
          <div className="h-2 w-full rounded-full bg-white/10">
            <div
              className="h-2 rounded-full bg-sky-400/80"
              style={{width: `${pct}%`}}
            />
          </div>
          <p className="mt-2 text-sm text-white/80">{pct}%</p>
        </div>
      </div>
    </div>
  );
}
