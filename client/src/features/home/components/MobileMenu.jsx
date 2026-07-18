import { Link } from "react-router-dom";
import { HiOutlineX } from "react-icons/hi";
import { NAV_LINKS } from "../../../common/constants/navigation";

export default function MobileMenu({ isOpen, setIsOpen }) {
  return (
    <div
      className={`md:hidden overflow-hidden transition-all duration-300 ${
        isOpen ? "max-h-96 border-t border-slate-800" : "max-h-0"
      } bg-slate-950`}
    >
      <div className="flex justify-end p-4">
        <button
          onClick={() => setIsOpen(false)}
          className="text-3xl text-white"
        >
          <HiOutlineX />
        </button>
      </div>

      <div className="flex flex-col gap-5 px-6 pb-8">
        {NAV_LINKS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className="text-lg text-slate-300 hover:text-cyan-400 transition"
            onClick={() => setIsOpen(false)}
          >
            {item.title}
          </a>
        ))}

        <hr className="border-slate-800" />

        <Link
          to="/login"
          className="text-slate-300"
          onClick={() => setIsOpen(false)}
        >
          Login
        </Link>

        <Link
          to="/register"
          className="rounded-lg bg-cyan-500 py-3 text-center font-semibold text-white hover:bg-cyan-600 transition"
          onClick={() => setIsOpen(false)}
        >
          Sign Up
        </Link>
      </div>
    </div>
  );
}