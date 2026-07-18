export default function AuthButton({
  children,
  loading,
}) {
  return (
    <button
      disabled={loading}
      className="mt-6 w-full rounded-xl bg-cyan-500 py-4 font-semibold text-white transition-all duration-300 hover:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}