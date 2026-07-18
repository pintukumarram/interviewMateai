export default function InterviewProgress() {
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800 p-4">

      <div className="flex items-center justify-between">

        <span className="text-slate-400">
          Interview Progress
        </span>

        <span className="font-bold text-cyan-400">
          08:35 / 15:00
        </span>

      </div>

      <div className="mt-4 h-2 rounded-full bg-slate-700">

        <div className="h-2 w-3/5 rounded-full bg-cyan-400"></div>

      </div>

    </div>
  );
}