export default function OverallScoreCard({ score }) {

    return (

        <div className="rounded-2xl bg-slate-900 p-6 text-center">

            <h2 className="text-lg font-semibold text-slate-300">

                Communication Score

            </h2>

            <p className="mt-4 text-5xl font-bold text-cyan-400">

                {score}%

            </p>

        </div>

    );

}