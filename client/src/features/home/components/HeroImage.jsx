import HeroCard from "./HeroCard";

export default function HeroImage() {
  return (
    <div className="relative flex w-full justify-center">

      <HeroCard />

      <div className="absolute -left-8 top-10 rounded-2xl border border-slate-700 bg-slate-800/90 p-4 shadow-xl backdrop-blur-md">

        <p className="text-sm text-slate-400">
          Resume Parsed
        </p>

        <h3 className="mt-2 font-bold text-green-400">
          ✔ Successfully
        </h3>

      </div>

    </div>
  );
}