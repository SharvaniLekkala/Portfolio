import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="rounded-[2rem] border border-slate-700/80 bg-[#0f172a]/85 p-10">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] items-start">
            <div>
              <p className="text-cyan-300 uppercase tracking-[0.3em] text-sm font-semibold">Contact</p>
              <h2 className="mt-4 text-4xl font-bold text-white sm:text-5xl">Let's Build Something Impactful</h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                Reach out for research collaborations, AI engineering roles, or secure systems projects with strong technical leadership.
              </p>
            </div>
            <div className="grid gap-4">
              <a href="mailto:sharvani.lekkala@example.com" className="rounded-3xl border border-slate-700/70 bg-slate-950/85 px-6 py-5 text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300">
                <div className="flex items-center gap-3 text-cyan-300"><FaEnvelope /> Email</div>
                <p className="mt-2 text-slate-400">sharvani.lekkala@example.com</p>
              </a>
              <a href="https://www.linkedin.com/in/lekkala-sharvani" target="_blank" rel="noreferrer" className="rounded-3xl border border-slate-700/70 bg-slate-950/85 px-6 py-5 text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300">
                <div className="flex items-center gap-3 text-cyan-300"><FaLinkedin /> LinkedIn</div>
                <p className="mt-2 text-slate-400">linkedin.com/in/lekkala-sharvani</p>
              </a>
              <a href="https://github.com/SharvaniLekkala" target="_blank" rel="noreferrer" className="rounded-3xl border border-slate-700/70 bg-slate-950/85 px-6 py-5 text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300">
                <div className="flex items-center gap-3 text-cyan-300"><FaGithub /> GitHub</div>
                <p className="mt-2 text-slate-400">github.com/SharvaniLekkala</p>
              </a>
              <a href="/resume.pdf" target="_blank" rel="noreferrer" className="rounded-3xl border border-cyan-500/30 bg-cyan-500/10 px-6 py-5 text-cyan-200 transition hover:bg-cyan-500/20">
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
