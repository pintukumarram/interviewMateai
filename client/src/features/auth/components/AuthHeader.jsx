import { Link } from "react-router-dom";

export default function AuthHeader({
  title,
  subtitle,
}) {
  return (
    <div className="mb-10 text-center">

      <Link
        to="/"
        className="text-4xl font-bold text-cyan-400"
      >
        InterviewMate
      </Link>

      <h1 className="mt-8 text-3xl font-bold text-white">
        {title}
      </h1>

      <p className="mt-3 text-slate-400">
        {subtitle}
      </p>

    </div>
  );
}