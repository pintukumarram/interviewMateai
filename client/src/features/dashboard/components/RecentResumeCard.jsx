import { FileText, Calendar, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function RecentResumeCard({ resume }) {
    const navigate = useNavigate();

    if (!resume) {
        return (
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                <h2 className="mb-3 text-2xl font-semibold text-white">
                    Recent Resume
                </h2>

                <p className="text-slate-400">
                    No resume uploaded yet.
                </p>
            </div>
        );
    }

    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="mb-6 text-2xl font-semibold text-white">
                Recent Resume
            </h2>

            <div className="flex items-center justify-between">

                <div className="flex items-center gap-4">

                    <div className="rounded-xl bg-cyan-500/10 p-4">
                        <FileText
                            className="text-cyan-400"
                            size={28}
                        />
                    </div>

                    <div>

                        <h3 className="text-lg font-semibold text-white">
                            {resume.filename}
                        </h3>

                        <p className="mt-2 flex items-center gap-2 text-slate-400">
                            <Calendar size={16} />
                            {new Date(resume.uploaded_at).toLocaleDateString()}
                        </p>

                    </div>

                </div>

                <div className="text-right">

                    <div className="mb-4 text-3xl font-bold text-green-400">
                        {resume.ats_score}%
                    </div>

                    <button
                        onClick={() => navigate(`/resume/${resume.id}`)}
                        className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300"
                    >
                        View Analysis
                        <ArrowRight size={18} />
                    </button>

                </div>

            </div>

        </div>
    );
}