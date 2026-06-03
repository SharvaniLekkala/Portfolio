import { NavLink } from "react-router-dom";

const navItems = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Leadership", href: "/#leadership" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/90 backdrop-blur-2xl border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 gap-4">
        <NavLink to="/" className="text-cyan-300 font-semibold text-xl tracking-[0.18em] uppercase">
          Sharvani
        </NavLink>

        <div className="hidden md:flex items-center gap-8 text-slate-300 text-sm font-medium">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="transition hover:text-cyan-300">
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-cyan-200 text-sm font-semibold transition hover:border-cyan-300 hover:bg-cyan-500/20"
        >
          Resume
        </a>
      </div>
    </nav>
  );
}
