import { FileText } from "lucide-react";

export default function SummaryCard({ summary }) {
    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <div className="mb-5 flex items-center gap-3">

                <FileText
                    className="text-cyan-400"
                    size={24}
                />

                <h2 className="text-2xl font-semibold text-white">
                    Professional Summary
                </h2>

            </div>

            <p className="leading-8 text-slate-300">
                {summary || "No summary available."}
            </p>

        </div>
    );
}