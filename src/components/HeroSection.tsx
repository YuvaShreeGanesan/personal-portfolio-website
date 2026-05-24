import { motion } from "motion/react";
import { Github, Linkedin, Download, Calendar, Mail, FileText } from "lucide-react";

export default function HeroSection() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const resumeData = "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"; // standard direct placeholder or we can generate dynamic doc

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors"
    >
      {/* Dynamic Background Blurs */}
      <div className="absolute top-[20%] left-[10%] w-[30vw] h-[30vw] bg-indigo-400/10 dark:bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[35vw] h-[30vw] bg-teal-400/10 dark:bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col items-center text-center z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-900/50 text-xs font-semibold mb-6 tracking-wide"
        >
          <Calendar size={13} className="text-indigo-600 dark:text-indigo-400" />
          <span>Available for Recruiter Interviews</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-7xl font-sans font-extrabold tracking-tight text-slate-950 dark:text-white"
        >
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-500 to-teal-500 dark:from-indigo-400 dark:to-teal-400">Yuvaa</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-300"
        >
          Computer Science Engineering Student | Web Developer | AI/ML Enthusiast
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-sans"
        >
          Disciplined and innovative Computer Science Engineering Student at SKCET from Tamil Nadu, India. Passionate about Web Development, AI/ML, UI/UX, and building creative, user-focused solutions.
        </motion.p>

        {/* Call To Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <a
            href={resumeData}
            download="Yuvaa_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-lg hover:shadow-indigo-500/25 dark:shadow-indigo-900/10 transition-all cursor-pointer hover:-translate-y-0.5"
          >
            <Download size={18} />
            Download Resume
          </a>
          <button
            onClick={scrollToContact}
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold border border-slate-200 dark:border-slate-800 shadow-sm transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <Mail size={18} />
            Hire Me / Contact
          </button>
        </motion.div>

        {/* Social Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12 flex gap-5"
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:shadow-md transition-all duration-300 transform hover:scale-110"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:shadow-md transition-all duration-300 transform hover:scale-110"
          >
            <Linkedin size={20} />
          </a>
        </motion.div>
      </div>

      {/* Bounce scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block select-none">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 rounded-full border-2 border-slate-400 dark:border-slate-600 flex items-start justify-center p-1 cursor-pointer"
          onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        >
          <div className="w-1.5 h-2.5 bg-slate-400 dark:bg-slate-600 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
