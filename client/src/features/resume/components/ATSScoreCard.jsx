import { Award } from "lucide-react";

export default function ATSScoreCard({ score }) {

    const getColor = () => {
        if (score >= 85) return "text-green-400";
        if (score >= 70) return "text-yellow-400";
        return "text-red-400";
    };

    const getStatus = () => {
        if (score >= 85) return "Excellent";
        if (score >= 70) return "Good";
        return "Needs Improvement";
    };

    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <div className="mb-6 flex items-center gap-3">

                <Award
                    className="text-cyan-400"
                    size={26}
                />

                <h2 className="text-2xl font-semibold text-white">
                    ATS Score
                </h2>

            </div>

            <div className="flex flex-col items-center justify-center">

                <div
                    className={`mb-3 text-7xl font-bold ${getColor()}`}
                >
                    {score ?? "--"}%
                </div>

                <p
                    className={`text-lg font-medium ${getColor()}`}
                >
                    {getStatus()}
                </p>

            </div>

        </div>
    );
}