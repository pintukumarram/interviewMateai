import { MessageCircle } from "lucide-react";

export default function CommunicationScoreCard({
    score = 0,
}) {
    const safeScore = Math.min(Math.max(Number(score) || 0, 0), 100);

    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <div className="mb-4 flex items-center gap-3">
                <MessageCircle className="text-cyan-400" />

                <h3 className="text-lg font-semibold text-white">
                    Communication
                </h3>
            </div>

            <p className="text-4xl font-bold text-white">
                {safeScore}%
            </p>

            <p className="mt-3 text-sm text-slate-400">
                Measures answer structure, clarity, and explanation quality.
            </p>
        </div>
    );
}
