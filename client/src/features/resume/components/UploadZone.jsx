import { UploadCloud } from "lucide-react";

export default function UploadZone({
    onChange,
}) {
    return (
        <label
            className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-cyan-500 p-12 transition hover:bg-slate-800"
        >
            <UploadCloud
                size={60}
                className="mb-4 text-cyan-400"
            />

            <h2 className="text-xl font-semibold text-white">
                Drag & Drop Resume
            </h2>

            <p className="mt-2 text-slate-400">
                or click to browse
            </p>

            <input
                type="file"
                accept=".pdf"
                hidden
                onChange={onChange}
            />
        </label>
    );
}