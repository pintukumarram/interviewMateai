export default function ListeningAnimation() {
  return (
    <div className="mb-6 rounded-xl border border-slate-700 bg-slate-800 p-4">

      <p className="mb-3 text-sm text-slate-400">
        🎤 Listening...
      </p>

      <div className="flex gap-1">

        <div className="h-8 w-2 animate-pulse rounded bg-cyan-400"></div>
        <div className="h-5 w-2 animate-pulse rounded bg-cyan-400"></div>
        <div className="h-10 w-2 animate-pulse rounded bg-cyan-400"></div>
        <div className="h-6 w-2 animate-pulse rounded bg-cyan-400"></div>
        <div className="h-8 w-2 animate-pulse rounded bg-cyan-400"></div>
        <div className="h-4 w-2 animate-pulse rounded bg-cyan-400"></div>

      </div>

    </div>
  );
}