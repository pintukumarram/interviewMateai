import ResumeStatus from "./ResumeStatus";
import InterviewQuestion from "./InterviewQuestion";
import ListeningAnimation from "./ListeningAnimation";
import InterviewProgress from "./InterviewProgress";

export default function HeroCard() {
  return (
    <div className="w-full max-w-lg rounded-3xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl p-8 shadow-[0_20px_80px_rgba(34,211,238,0.15)]">

      <div className="mb-8 text-center">

        <div className="text-6xl">
            🤖
        </div>

        <h2 className="mt-3 text-3xl font-bold text-cyan-400">
          AI Interview
        </h2>

      </div>

      <ResumeStatus />

      <InterviewQuestion />

      <ListeningAnimation />

      <InterviewProgress />

    </div>
  );
}