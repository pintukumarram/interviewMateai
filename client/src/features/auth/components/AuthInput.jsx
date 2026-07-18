export default function AuthInput({
  label,
  type = "text",
  placeholder,
  error,
  ...props
}) {
  return (
    <div className="mb-5">
      <label className="mb-2 block text-sm font-medium text-slate-300">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        className={`w-full rounded-xl border bg-slate-800 px-4 py-3 text-white outline-none transition-all ${
          error
            ? "border-red-500"
            : "border-slate-700 focus:border-cyan-400"
        }`}
        {...props}
      />

      {error && (
        <p className="mt-2 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}