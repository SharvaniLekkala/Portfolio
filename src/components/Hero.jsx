import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from "react-icons/fa";

export default function Hero() {
  const stats = [
    { value: "2+", label: "Research Internships" },
    { value: "4+", label: "Featured Projects" },
    { value: "8.68", label: "GPA" },
    { value: "Leadership", label: "Experience" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section id="hero" className="min-h-screen max-w-6xl mx-auto px-8 py-24 flex items-center">
      <motion.div
        className="grid lg:grid-cols-[1fr_1.05fr] gap-12 w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Left Column - Profile Card */}
        <motion.div variants={itemVariants} className="flex items-center justify-center">
          <div className="w-full max-w-xs rounded-[2rem] border border-slate-700/80 bg-gradient-to-br from-slate-800/40 to-slate-900/60 p-8 shadow-[0_20px_60px_rgba(8,23,48,0.35)]">
            <div className="aspect-square rounded-xl bg-gradient-to-br from-cyan-500/20 to-cyan-300/10 border border-cyan-400/30 flex items-center justify-center mb-6">
              <span className="text-6xl font-bold text-cyan-300">SL</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-100 text-center mb-2">
              Sharvani Lekkala
            </h2>
            <p className="text-slate-400 text-center text-sm">
              AI & Data Science Researcher
            </p>
            <p className="text-slate-500 text-center text-xs mt-4">
              Building secure AI systems and research-grade ML solutions
            </p>
          </div>
        </motion.div>

        {/* Right Column - Intro Section */}
        <motion.div variants={itemVariants} className="flex flex-col justify-center">
          <motion.div variants={itemVariants}>
            <h1 className="text-5xl lg:text-6xl font-bold text-slate-100 mb-4 leading-tight">
              AI Engineer &<br />
              <span className="text-cyan-400">Researcher</span>
            </h1>
          </motion.div>

          <motion.p variants={itemVariants} className="text-lg text-slate-300 mb-8 leading-relaxed max-w-lg">
            I build secure AI systems, retrieval engines, and research-grade machine learning solutions. Currently focused on prompt security, multilingual NLP, and healthcare analytics.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-12">
            <a
              href="/resume.pdf"
              className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-slate-950 px-6 py-3 rounded-lg font-semibold transition"
            >
              <FaDownload size={18} />
              Download Resume
            </a>
            <a
              href="https://github.com/SharvaniLekkala"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-cyan-400/50 hover:border-cyan-400 text-cyan-300 hover:text-cyan-200 px-6 py-3 rounded-lg font-semibold transition"
            >
              <FaGithub size={18} />
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/sharvani-lekkala"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-slate-600 hover:border-cyan-400/50 text-slate-300 hover:text-cyan-300 px-6 py-3 rounded-lg font-semibold transition"
            >
              <FaLinkedin size={18} />
              LinkedIn
            </a>
          </motion.div>

          {/* Stats Grid */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-700/60 bg-slate-800/30 p-4 backdrop-blur-sm hover:border-cyan-400/30 transition"
              >
                <div className="text-2xl font-bold text-cyan-300">{stat.value}</div>
                <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}