import HeroButtons from "./HeroButtons";
import HeroStats from "./HeroStats";

export default function HeroContent() {
  return (
    <div className="max-w-2xl">

      <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-medium text-cyan-400">
        🚀 AI Powered Resume Interview Platform
      </span>

      <h1 className="mt-8 text-5xl font-extrabold leading-tight text-white lg:text-7xl">
        Prepare for Your
       <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
 Next Interview
</span>
        <br />
        with AI
      </h1>

      <p className="mt-6 text-lg leading-8 text-slate-400">
        Upload your resume and practice personalized technical
        and HR interviews generated specifically from your
        skills, projects, and experience.
      </p>

      <HeroButtons />

      <HeroStats />

    </div>
  );
}