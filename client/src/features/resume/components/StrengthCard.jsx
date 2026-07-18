import { CheckCircle, AlertTriangle } from "lucide-react";

export default function StrengthCard({
    strengths = [],
    weaknesses = [],
}) {
    return (
        <div className="grid gap-6 md:grid-cols-2">

            {/* Strengths */}

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

                <div className="mb-5 flex items-center gap-3">

                    <CheckCircle
                        className="text-green-400"
                        size={24}
                    />

                    <h2 className="text-xl font-semibold text-white">
                        Strengths
                    </h2>

                </div>

                <ul className="space-y-3">

                    {strengths.length > 0 ? (
                        strengths.map((item, index) => (
                            <li
                                key={index}
                                className="text-slate-300"
                            >
                                • {item}
                            </li>
                        ))
                    ) : (
                        <li className="text-slate-400">
                            No strengths available.
                        </li>
                    )}

                </ul>

            </div>

            {/* Weaknesses */}

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

                <div className="mb-5 flex items-center gap-3">

                    <AlertTriangle
                        className="text-yellow-400"
                        size={24}
                    />

                    <h2 className="text-xl font-semibold text-white">
                        Areas for Improvement
                    </h2>

                </div>

                <ul className="space-y-3">

                    {weaknesses.length > 0 ? (
                        weaknesses.map((item, index) => (
                            <li
                                key={index}
                                className="text-slate-300"
                            >
                                • {item}
                            </li>
                        ))
                    ) : (
                        <li className="text-slate-400">
                            No suggestions available.
                        </li>
                    )}

                </ul>

            </div>

        </div>
    );
}