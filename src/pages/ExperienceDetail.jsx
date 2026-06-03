import { Link, useParams } from "react-router-dom";
import { experience } from "../data/experience";

export default function ExperienceDetail() {
  const { experienceId } = useParams();
  const item = experience.find((experience) => experience.id === experienceId);

  if (!item) {
    return (
      <div className="min-h-[75vh] px-6 pt-36 pb-20 text-center text-slate-300">
        <p className="text-2xl font-semibold text-white">Experience not found</p>
        <Link to="/" className="mt-6 inline-flex rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
          Back to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <section className="min-h-[85vh] px-6 pt-36 pb-20">
      <div className="max-w-6xl mx-auto">
        <Link to="/" className="inline-flex text-cyan-300 transition hover:text-cyan-100">← Back to home</Link>
        <div className="mt-8 rounded-[2rem] border border-slate-700/80 bg-[#0f172a]/85 p-10 shadow-[0_20px_60px_rgba(8,23,48,0.35)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">{item.company}</p>
              <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">{item.role}</h1>
              <p className="mt-4 text-slate-300">{item.duration} · {item.location}</p>
            </div>
          </div>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-300">{item.summary}</p>

          <div className="mt-10 space-y-10">
            {item.sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-2xl font-semibold text-white">{section.title}</h2>
                {section.content.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-slate-300 leading-8">{paragraph}</p>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {item.skills.map((skill) => (
              <div key={skill} className="rounded-3xl border border-slate-700/70 bg-slate-950/80 px-5 py-4 text-slate-200">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
