import { Link } from "react-router-dom";

export default function AuthButtons() {
  return (
    <div className="hidden md:flex items-center gap-4">
      <Link
        to="/login"
        className="text-slate-300 hover:text-cyan-400 transition"
      >
        Login
      </Link>

      <Link
        to="/register"
        className="rounded-lg bg-cyan-500 px-5 py-2 text-white transition-all duration-300 hover:scale-105 hover:bg-cyan-600"
      >
        Sign Up
      </Link>
    </div>
  );
}