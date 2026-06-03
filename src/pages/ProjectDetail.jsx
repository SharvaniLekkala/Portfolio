import { Link, useParams } from "react-router-dom";
import { FaGithub } from "react-icons/fa";
import { projects } from "../data/projects";

export default function ProjectDetail() {
  const { projectId } = useParams();
  const project = projects.find((item) => item.id === projectId);

  if (!project) {
    return (
      <div className="min-h-[75vh] px-6 pt-36 pb-20 text-center text-slate-300">
        <p className="text-2xl font-semibold text-white">Project not found</p>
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
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">{project.tag}</p>
              <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">{project.title}</h1>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">{project.description}</p>
            </div>
            <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
              <FaGithub className="mr-2" /> GitHub
            </a>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-10">
              {project.sections.map((section) => (
                <div key={section.title}>
                  <h2 className="text-2xl font-semibold text-white">{section.title}</h2>
                  {section.content.map((paragraph) => (
                    <p key={paragraph} className="mt-4 text-slate-300 leading-8">{paragraph}</p>
                  ))}
                </div>
              ))}
            </div>
            <div className="space-y-6 rounded-[2rem] border border-slate-700/80 bg-slate-950/80 p-8">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Core Technologies</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {project.tech.map((tech) => (
                    <span key={tech} className="rounded-full border border-slate-700/70 bg-slate-900/90 px-3 py-2 text-sm text-slate-200">{tech}</span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Impact</p>
                <p className="mt-3 text-slate-300">{project.impact}</p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Outcome</p>
                <p className="mt-3 text-slate-300">{project.result}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
