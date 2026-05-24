import { motion } from "motion/react";
import { User, GraduationCap, Compass, CheckCircle2 } from "lucide-react";

export default function AboutSection() {
  const educationList = [
    {
      degree: "Bachelor of Engineering in Computer Science & Engineering",
      institution: "Sri Krishna College of Engineering and Technology (SKCET)",
      period: "2022 - 2026",
      details: "Focusing on core computer science fundamentals, data structures, AI/ML model algorithms, database management, and full-stack web architectures."
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "State Board School, Tamil Nadu",
      period: "2020 - 2022",
      details: "Completed secondary education with high distinction, specializing in Mathematics, Physics, Chemistry, and Computer Science."
    }
  ];

  return (
    <section
      id="about"
      className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-950 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-slate-950 dark:text-white flex items-center justify-center gap-2">
            <User className="text-indigo-600 dark:text-indigo-400" size={28} />
            About Me
          </h2>
          <div className="w-16 h-1 bg-indigo-600 dark:bg-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Column 1: Bio and Career Objective */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-6 sm:p-8 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Compass className="text-indigo-600 dark:text-indigo-400" size={20} />
                Professional Journey & Objective
              </h3>
              <p className="mt-4 text-slate-600 dark:text-slate-350 leading-relaxed font-sans text-sm sm:text-base">
                I am a disciplined and innovative Computer Science and Engineering (CSE) student at SKCET passionate about Web Development, AI/ML, UI/UX, and building creative, user-focused solutions.
              </p>
              <p className="mt-4 text-slate-600 dark:text-slate-350 leading-relaxed font-sans text-sm sm:text-base">
                My objective is to secure a software engineering or developer opportunities where I can apply my Python, React, and Express.js skills, build predictive AI models, and collaborate with teams to design streamlined systems.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="p-6 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100/50 dark:border-indigo-900/30"
            >
              <h4 className="text-base font-bold text-indigo-900 dark:text-indigo-300">My core values in software:</h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-350 font-sans">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span>Security & Auditing First (especially for Blockchain)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span>Interactive & Responsive Experience for All Devices</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span>Documented and Modular Codebase</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span>Continuous Self-Educating & Rapid Adaptation</span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Column 2: Education History */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <GraduationCap className="text-indigo-600 dark:text-indigo-400" size={24} />
              Educational Background
            </h3>

            <div className="relative border-l-2 border-indigo-200 dark:border-indigo-900 ml-4 pl-6 pb-2 space-y-8">
              {educationList.map((edu, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="relative"
                >
                  {/* Decorative timeline node icon */}
                  <div className="absolute -left-[31px] top-1.5 p-1 bg-white dark:bg-slate-900 border-2 border-indigo-600 dark:border-indigo-500 rounded-full text-indigo-600 dark:text-indigo-400">
                    <GraduationCap size={12} />
                  </div>
                  <div className="p-5 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-100 dark:border-slate-800">
                    <span className="inline-block px-2.5 py-1 rounded-md text-xs font-semibold bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300">
                      {edu.period}
                    </span>
                    <h4 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h4>
                    <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                      {edu.institution}
                    </p>
                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                      {edu.details}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
