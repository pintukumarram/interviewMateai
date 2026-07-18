import { ArrowLeft, Calendar, FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AnalysisHeader({
    filename,
    uploadedAt,
}) {
    const navigate = useNavigate();

    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <button
                onClick={() => navigate("/history")}
                className="mb-6 flex items-center gap-2 text-cyan-400 transition hover:text-cyan-300"
            >
                <ArrowLeft size={18} />
                Back to History
            </button>

            <div className="flex items-center gap-4">

                <div className="rounded-xl bg-cyan-500/10 p-4">
                    <FileText
                        size={28}
                        className="text-cyan-400"
                    />
                </div>

                <div>

                    <h1 className="text-3xl font-bold text-white">
                        {filename}
                    </h1>

                    <p className="mt-2 flex items-center gap-2 text-slate-400">
                        <Calendar size={16} />
                        Uploaded on{" "}
                        {new Date(uploadedAt).toLocaleDateString()}
                    </p>

                </div>

            </div>

        </div>
    );
}