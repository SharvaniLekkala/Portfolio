import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] px-6 pt-36 pb-20 text-center text-slate-300">
      <p className="text-2xl font-semibold text-white">Page not found</p>
      <p className="mt-4 max-w-xl mx-auto text-lg text-slate-400">The requested route does not exist. Return to the portfolio to explore projects and experience.</p>
      <Link to="/" className="mt-8 inline-flex rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
        Back to Portfolio
      </Link>
    </div>
  );
}
