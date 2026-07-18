import { ArrowRight } from "lucide-react";

export default function StartInterviewButton({
    loading,
    onClick,
}) {
    return (
        <button
            onClick={onClick}
            disabled={loading}
            className="flex w-full items-center justify-center gap-3 rounded-2xl bg-cyan-500 py-4 text-lg font-semibold text-white transition hover:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
            {loading
                ? "Generating Interview..."
                : "Generate Interview"}

            {!loading && (
                <ArrowRight size={22} />
            )}

        </button>
    );
}