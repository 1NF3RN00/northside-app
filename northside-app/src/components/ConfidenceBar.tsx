export function ConfidenceBar({
  label,
  score,
  contributors,
}: {
  label: string;
  score: number;
  contributors?: Record<string, number>;
}) {
  const pct = Math.round(score * 100);
  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-zinc-400">{label}</span>
        <span className="font-mono font-semibold text-emerald-400">{pct}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
        <div
          className="h-full rounded-full bg-emerald-500 transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
      {contributors && (
        <dl className="mt-3 grid grid-cols-2 gap-1 text-xs text-zinc-500">
          {Object.entries(contributors).map(([k, v]) => (
            <div key={k} className="flex justify-between gap-2">
              <dt>{k.replace(/_/g, " ")}</dt>
              <dd className="font-mono text-zinc-400">{Math.round(v * 100)}%</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
