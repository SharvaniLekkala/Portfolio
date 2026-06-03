export default function Footer() {
  return (
    <footer className="border-t border-slate-800/70 bg-[#020617] px-6 py-10">
      <div className="max-w-7xl mx-auto flex flex-col gap-2 text-center text-slate-400 sm:text-left sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-base font-semibold text-slate-100">Sharvani Lekkala</p>
          <p className="text-sm text-slate-400">AI & Data Science Undergraduate</p>
        </div>
        <p className="text-sm text-slate-400">Built with React, Tailwind, and Framer Motion</p>
      </div>
    </footer>
  );
}
