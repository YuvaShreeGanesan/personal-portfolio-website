import { motion } from "motion/react";
import { Award, Terminal, Layout, Database, Wrench, ShieldCheck, Cpu } from "lucide-react";

export default function SkillsSection() {
  const categories = [
    {
      title: "Programming Languages",
      icon: <Terminal className="text-emerald-500" size={20} />,
      skills: ["Python", "JavaScript"]
    },
    {
      title: "Frontend Development",
      icon: <Layout className="text-indigo-500" size={20} />,
      skills: ["HTML", "CSS", "React.js", "Tailwind CSS"]
    },
    {
      title: "Backend & Database",
      icon: <Database className="text-amber-500" size={20} />,
      skills: ["Node.js", "Express.js", "MongoDB", "Firebase"]
    },
    {
      title: "AI/ML & Tools Workspace",
      icon: <Wrench className="text-rose-500" size={20} />,
      skills: ["TensorFlow", "Scikit-learn", "Pandas", "Git", "GitHub", "Figma", "REST APIs"]
    }
  ];

  const certifications = [
    {
      title: "Amazon Future Engineer Scholar",
      issuer: "Amazon",
      date: "Scholar Award",
      id: "AFE-SCHOLAR"
    },
    {
      title: "SKCET Academic Excellence",
      issuer: "Sri Krishna College of Engineering and Technology",
      date: "Academic Merit",
      id: "SKCET-EXCELLENCE"
    },
    {
      title: "IBM / Infosys / AWS / Microsoft Certifications",
      issuer: "Professional Cloud & Digital Academy",
      date: "Technical Badges",
      id: "MULTI-CLOUD-AI"
    },
    {
      title: "Hackathena Participant",
      issuer: "Premium Hackathon Circuit",
      date: "Active Competitor",
      id: "HACK-ATHENA"
    },
    {
      title: "Electrothon Participant",
      issuer: "National Hackfest",
      date: "Active Competitor",
      id: "ELECTRO-THON"
    }
  ];

  return (
    <section
      id="skills"
      className="py-20 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-850/20 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-slate-950 dark:text-white flex items-center justify-center gap-2">
            <Cpu className="text-indigo-600 dark:text-indigo-400" size={28} />
            Skills & Certifications
          </h2>
          <div className="w-16 h-1 bg-indigo-600 dark:bg-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Skills Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                  {cat.icon}
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base">
                  {cat.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2.5 py-1 text-xs sm:text-sm rounded-lg bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 font-medium hover:bg-indigo-500 hover:text-white dark:hover:bg-indigo-500 dark:hover:text-white transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications Block */}
        <div className="mt-16">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-8">
            <Award className="text-indigo-600 dark:text-indigo-400" size={24} />
            Professional Certifications
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-5 flex gap-4 bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 rounded-2xl shadow-sm relative overflow-hidden group"
              >
                {/* Decorative corner flash */}
                <div className="absolute top-0 right-0 w-8 h-8 bg-indigo-500/10 rounded-bl-full group-hover:bg-indigo-500/20 transition-colors" />

                <div className="p-3 self-start bg-indigo-50 dark:bg-indigo-950/40 rounded-xl text-indigo-600 dark:text-indigo-400">
                  <ShieldCheck size={20} />
                </div>
                
                <div className="flex-1">
                  <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold uppercase tracking-wider">
                    {cert.issuer}
                  </span>
                  <h4 className="mt-1 text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {cert.title}
                  </h4>
                  <div className="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Issued: {cert.date}</span>
                    <span className="font-mono text-[10px] bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                      {cert.id}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
