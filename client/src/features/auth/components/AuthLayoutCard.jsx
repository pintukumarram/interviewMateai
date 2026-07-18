export default function AuthLayoutCard({ children }) {
  return (
    <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/80 p-10 shadow-[0_30px_120px_rgba(34,211,238,0.12)] backdrop-blur-xl transition-all duration-300 hover:border-cyan-500">
      {children}
    </div>
  );
}