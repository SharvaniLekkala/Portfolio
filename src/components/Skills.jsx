import { skills } from "../data/skills";
import SectionTitle from "./SectionTitle";

export default function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto py-24 px-8">
      <SectionTitle>Technical Skills</SectionTitle>
      
      <p className="text-slate-400 text-lg mb-16 max-w-3xl">
        Deep expertise in AI, machine learning, generative systems, and research-driven backend development.
      </p>

      <div className="grid lg:grid-cols-2 gap-8 auto-rows-max">
        {Object.entries(skills).map(([category, items]) => (
          <div
            key={category}
            className="rounded-[2rem] border border-slate-700/80 bg-[#0f172a]/85 p-8 shadow-[0_20px_60px_rgba(8,23,48,0.35)]"
          >
            <h3 className="text-xl font-bold text-cyan-300 mb-6">
              {category}
            </h3>

            <div className="flex flex-wrap gap-3">
              {items.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-lg bg-slate-700/40 text-slate-200 text-sm border border-slate-600/50 hover:border-cyan-400/30 hover:text-cyan-300 transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}