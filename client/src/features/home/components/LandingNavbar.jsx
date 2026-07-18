import { useState } from "react";

import Logo from "./Logo";
import NavLinks from "./NavLinks";
import AuthButtons from "./AuthButtons";
import MobileMenu from "./MobileMenu";

import { HiOutlineMenuAlt3 } from "react-icons/hi";

export default function LandingNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
     <nav className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6">

        <Logo />

        <NavLinks />

        <AuthButtons />

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-3xl text-white md:hidden"
        >
          <HiOutlineMenuAlt3 />
        </button>

      </nav>

      <MobileMenu
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />
    </header>
  );
}