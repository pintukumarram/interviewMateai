import { Clock, Brain, Video } from "lucide-react";

export default function InterviewInfoCard({
    difficulty,
    questionCount,
}) {
    const estimatedTime = questionCount * 2;

    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="mb-6 text-xl font-semibold text-white">
                Interview Information
            </h2>

            <div className="space-y-4">

                <div className="flex items-center gap-3">

                    <Clock
                        className="text-cyan-400"
                        size={22}
                    />

                    <div>
                        <p className="text-slate-300">
                            Estimated Time
                        </p>

                        <p className="font-semibold text-white">
                            {estimatedTime} Minutes
                        </p>
                    </div>

                </div>

                <div className="flex items-center gap-3">

                    <Brain
                        className="text-cyan-400"
                        size={22}
                    />

                    <div>
                        <p className="text-slate-300">
                            Difficulty
                        </p>

                        <p className="font-semibold capitalize text-white">
                            {difficulty}
                        </p>
                    </div>

                </div>

                <div className="flex items-center gap-3">

                    <Video
                        className="text-cyan-400"
                        size={22}
                    />

                    <div>
                        <p className="text-slate-300">
                            Interview Mode
                        </p>

                        <p className="font-semibold text-white">
                            Face-to-Face AI Interview
                        </p>
                    </div>

                </div>

            </div>

        </div>
    );
}