import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link
      to="/"
     className="text-3xl font-bold tracking-tight text-cyan-400 transition-transform duration-300 hover:scale-105"
    >
      InterviewMate
    </Link>
  );
}