import { Link } from "react-router-dom";
import { FaGithub, FaArrowRight } from "react-icons/fa";
import SectionTitle from "./SectionTitle";

export default function Projects() {
  const projects = [
    {
      id: "poisonshieldai",
      path: "/projects/poisonshieldai",
      title: "PoisonShieldAI",
      subtitle: "Secure Enterprise AI",
      tag: "Security-First",
      github: "https://github.com/SharvaniLekkala/poisonshieldai",
      tech: ["FastAPI", "LangGraph", "React", "ChromaDB"],
      description: "Enterprise AI assistant defending against prompt injection and credential theft with advanced threat detection."
    },
    {
      id: "multi-engine-retrieval",
      path: "/projects/multi-engine-retrieval",
      title: "Multi-Engine FAQ Retrieval",
      subtitle: "Hybrid Retrieval Architecture",
      tag: "92.06% Accuracy",
      github: "https://github.com/SharvaniLekkala/multi-engine-retrieval",
      tech: ["SBERT", "BERT", "TF-IDF", "FastAPI"],
      description: "Hybrid retrieval combining neural and lexical ranking for 92% FAQ accuracy."
    },
    {
      id: "carbontwin",
      path: "/projects/carbontwin",
      title: "CarbonTwin",
      subtitle: "Sustainability Digital Twin",
      tag: "Hackathon 3rd",
      github: "https://github.com/SharvaniLekkala/carbontwin",
      tech: ["React", "TensorFlow", "GeoJSON", "LSTM"],
      description: "Campus carbon forecasting with geo-enabled visualization and predictive modeling."
    },
    {
      id: "parkinsons-analysis",
      path: "/projects/parkinsons-analysis",
      title: "Parkinson's Disease Analysis",
      subtitle: "Sensor-Based Healthcare ML",
      tag: "Healthcare AI",
      github: "https://github.com/SharvaniLekkala/parkinsons-analysis",
      tech: ["Python", "Time-Series", "ML", "Signal Processing"],
      description: "IMU sensor-based gait analysis for Parkinson's disease detection using time-series ML."
    }
  ];

  return (
    <section id="projects" className="max-w-6xl mx-auto py-24 px-8">
      <SectionTitle>Featured Projects</SectionTitle>
      
      <p className="text-slate-400 text-lg mb-16 max-w-3xl">
        Research-grade AI and data science projects showcasing security, retrieval systems, healthcare analytics, and sustainability applications.
      </p>

      <div className="grid gap-8 xl:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.id}
            className="group rounded-[2rem] border border-slate-700/80 bg-[#0f172a]/85 p-8 shadow-[0_20px_60px_rgba(8,23,48,0.35)] transition-all duration-300 hover:border-cyan-400/50 hover:shadow-[0_20px_70px_rgba(56,189,248,0.15)]"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="inline-block px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-sm font-medium mb-3">
                  {project.tag}
                </div>
                <h3 className="text-2xl font-bold text-slate-100 group-hover:text-cyan-300 transition">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm mt-1">{project.subtitle}</p>
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-cyan-300 transition"
                title="View on GitHub"
              >
                <FaGithub size={24} />
              </a>
            </div>

            <p className="text-slate-300 mb-6 leading-relaxed">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-slate-700/40 text-slate-300 text-sm border border-slate-600/50"
                >
                  {tech}
                </span>
              ))}
            </div>

            <Link
              to={project.path}
              className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium group/link transition"
            >
              View Details
              <FaArrowRight size={14} className="group-hover/link:translate-x-1 transition" />
            </Link>
          </article>
        ))}
      </div>

      {/* Placeholder hint for future projects */}
      <p className="text-slate-600 text-sm mt-16 text-center">
        Additional projects coming soon. Check <span className="text-cyan-400">data/projects.js</span> for placeholder structure.
      </p>
    </section>
  );
}