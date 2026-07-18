import { Link } from "react-router-dom";

export default function AuthFooter({
  text,
  linkText,
  to,
}) {
  return (
    <p className="mt-8 text-center text-slate-400">
      {text}{" "}

      <Link
        to={to}
        className="font-semibold text-cyan-400 hover:underline"
      >
        {linkText}
      </Link>
    </p>
  );
}