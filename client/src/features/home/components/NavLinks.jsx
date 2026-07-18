import { NAV_LINKS } from "../../../common/constants/navigation";

export default function NavLinks() {
  return (
    <div className="hidden md:flex items-center gap-8">
      {NAV_LINKS.map((item) => (
        <a
          key={item.id}
          href={item.href}
          className="relative text-slate-300 transition hover:text-cyan-400 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-cyan-400 after:transition-all hover:after:w-full"
        >
          {item.title}
        </a>
      ))}
    </div>
  );
}