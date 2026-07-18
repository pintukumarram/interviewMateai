export default function UploadButton({
    loading,
}) {
    return (
        <button
            disabled={loading}
            className="mt-8 w-full rounded-xl bg-cyan-500 py-4 font-semibold text-white hover:bg-cyan-600 disabled:opacity-50"
        >
            {loading
                ? "Uploading..."
                : "Upload Resume"}
        </button>
    );
}