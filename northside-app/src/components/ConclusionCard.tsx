export function ConclusionCard({
  signalType,
  title,
  version,
  content,
}: {
  signalType: string;
  title: string;
  version: number;
  content: unknown;
}) {
  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-4">
      <div className="mb-2 flex items-center gap-2">
        <span className="rounded bg-zinc-800 px-2 py-0.5 font-mono text-xs text-zinc-400">
          {signalType}
        </span>
        <span className="text-xs text-zinc-600">v{version}</span>
      </div>
      <h3 className="mb-2 text-sm font-medium text-zinc-200">{title}</h3>
      <pre className="max-h-64 overflow-auto rounded bg-zinc-900 p-3 font-mono text-xs text-zinc-400">
        {JSON.stringify(content, null, 2)}
      </pre>
    </div>
  );
}
