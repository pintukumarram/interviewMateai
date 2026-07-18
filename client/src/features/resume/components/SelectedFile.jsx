import { FileText } from "lucide-react";

export default function SelectedFile({
    file,
}) {

    if (!file) return null;

    return (
        <div className="mt-6 flex items-center gap-4 rounded-xl bg-slate-800 p-4">

            <FileText
                className="text-cyan-400"
            />

            <div>

                <p className="text-white">
                    {file.name}
                </p>

                <p className="text-sm text-slate-400">
                    {(file.size / 1024).toFixed(2)} KB
                </p>

            </div>

        </div>
    );
}