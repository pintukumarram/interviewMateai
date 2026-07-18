import { FileText, Calendar, Award, ArrowRight } from "lucide-react";

export default function HistoryCard({ resume, onView }) {
    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-cyan-500">

            <div className="mb-5 flex items-start justify-between">

                <div className="flex items-center gap-3">

                    <div className="rounded-xl bg-cyan-500/10 p-3">
                        <FileText
                            className="text-cyan-400"
                            size={24}
                        />
                    </div>

                    <div>
                        <h2 className="text-lg font-semibold text-white">
                            {resume.filename}
                        </h2>

                        <p className="mt-1 flex items-center gap-2 text-sm text-slate-400">
                            <Calendar size={16} />
                            {new Date(resume.uploaded_at).toLocaleDateString()}
                        </p>
                    </div>

                </div>

                <div className="flex items-center gap-2 rounded-full bg-cyan-500/10 px-3 py-1 text-cyan-400">
                    <Award size={18} />
                    ATS {resume.ats_score ?? "--"}%
                </div>

            </div>

            <div className="mb-6 flex flex-wrap gap-2">

                {resume.skills?.slice(0, 4).map((skill) => (
                    <span
                        key={skill}
                        className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300"
                    >
                        {skill}
                    </span>
                ))}

            </div>

            <button
                onClick={() => onView(resume.id)}
                className="flex items-center gap-2 text-cyan-400 transition hover:text-cyan-300"
            >
                View Analysis
                <ArrowRight size={18} />
            </button>

        </div>
    );
}