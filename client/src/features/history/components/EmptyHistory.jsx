import { FileX } from "lucide-react";

export default function EmptyHistory() {
    return (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 py-20">

            <FileX
                size={60}
                className="mb-5 text-slate-500"
            />

            <h2 className="mb-2 text-2xl font-semibold text-white">
                No Resume Found
            </h2>

            <p className="text-slate-400">
                Upload your first resume to start AI interview preparation.
            </p>

        </div>
    );
}