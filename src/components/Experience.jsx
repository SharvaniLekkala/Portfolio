import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import SectionTitle from "./SectionTitle";
import { experience } from "../data/experience";

export default function Experience() {
  return (
    <section id="experience" className="max-w-6xl mx-auto py-24 px-8">
      <SectionTitle>Research Experience</SectionTitle>
      
      <p className="text-slate-400 text-lg mb-16 max-w-3xl">
        Internships and research roles driving advancements in AI, NLP, and healthcare analytics.
      </p>

      <div className="space-y-8">
        {experience.map((exp) => (
          <article
            key={exp.id}
            className="group rounded-[2rem] border border-slate-700/80 bg-[#0f172a]/85 p-8 shadow-[0_20px_60px_rgba(8,23,48,0.35)] transition-all duration-300 hover:border-cyan-400/50 hover:shadow-[0_20px_70px_rgba(56,189,248,0.15)]"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
              <div>
                <h3 className="text-2xl font-bold text-slate-100 group-hover:text-cyan-300 transition">
                  {exp.company}
                </h3>
                <p className="text-cyan-400 font-semibold text-lg mt-1">
                  {exp.role}
                </p>
              </div>
              <div className="text-right sm:text-left">
                <p className="text-slate-400 text-sm">{exp.duration}</p>
                <p className="text-slate-500 text-xs">{exp.location}</p>
              </div>
            </div>

            <p className="text-slate-300 mb-6 leading-relaxed">
              {exp.summary}
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-slate-400 text-sm font-semibold mb-2">Highlights</p>
                <ul className="space-y-2">
                  {exp.highlights.slice(0, 2).map((highlight) => (
                    <li key={highlight} className="text-slate-300 text-sm flex gap-2">
                      <span className="text-cyan-400 mt-0.5">→</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-slate-400 text-sm font-semibold mb-2">Key Skills</p>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.slice(0, 3).map((skill) => (
                    <span key={skill} className="px-2 py-1 rounded bg-slate-700/40 text-slate-300 text-xs border border-slate-600/50">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <Link
              to={exp.path}
              className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium group/link transition"
            >
              View Details
              <FaArrowRight size={14} className="group-hover/link:translate-x-1 transition" />
            </Link>
          </article>
        ))}
      </div>

      {/* Placeholder hint */}
      <p className="text-slate-600 text-sm mt-16 text-center">
        Additional experiences can be added in <span className="text-cyan-400">data/experience.js</span>
      </p>
    </section>
  );
}