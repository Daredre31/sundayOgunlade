import React from "react";
import { Link } from "react-scroll";
import { Home, User, Briefcase, Code2, MapPin, Mail } from "lucide-react";

const navLinks = [
  { label: "Home", to: "home", icon: Home },
  { label: "About", to: "about", icon: User },
  { label: "Work", to: "work", icon: Briefcase },
  { label: "Skills", to: "skills", icon: Code2 },
  { label: "Journey", to: "journey", icon: MapPin },
  { label: "Contact", to: "contact", icon: Mail },
];

const scrollProps = {
  smooth: true,
  duration: 500,
  offset: -80,
};

const Navbar = () => {
  return (
    <>
      {/* ── Desktop Nav ─────────────────────────────── */}
      <nav className="hidden md:flex fixed top-6 left-1/2 -translate-x-1/2 z-50 items-center gap-6 px-6 py-3 rounded-full bg-zinc-900/80 backdrop-blur-md border border-zinc-700/50 shadow-lg">
        <span className="text-white font-bold text-sm tracking-wide mr-2">
          S.O
        </span>
        <div className="w-px h-4 bg-zinc-700" />
        {navLinks.map(({ label, to }) => (
          <Link
            key={to}
            to={to}
            {...scrollProps}
            className="text-zinc-400 hover:text-white text-sm font-medium cursor-pointer transition-colors duration-200"
            activeClass="text-white"
            spy={true}
          >
            {label}
          </Link>
        ))}
      </nav>

      {/* ── Mobile Bottom Nav ───────────────────────── */}
      <nav className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 px-4 py-3 rounded-full bg-zinc-900/90 backdrop-blur-md border border-zinc-700/50 shadow-xl">
        {navLinks.map(({ label, to, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            {...scrollProps}
            className="flex flex-col items-center gap-0.5 px-3 py-1 text-zinc-400 hover:text-white cursor-pointer transition-colors duration-200"
            activeClass="text-white"
            spy={true}
          >
            <Icon size={18} />
            <span className="text-[10px] font-medium">{label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
};

export default Navbar;
