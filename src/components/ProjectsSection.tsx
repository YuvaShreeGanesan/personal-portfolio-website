import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FolderGit2, Search, Github, ExternalLink, SlidersHorizontal, Layers } from "lucide-react";
import { Project } from "../types";
import { api } from "../services/api";

export default function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    fetchProjects();
  }, []);

  async function fetchProjects() {
    try {
      setLoading(true);
      setErrorMsg("");
      const data = await api.getProjects();
      setProjects(data);
    } catch (err: any) {
      console.error(err);
      setErrorMsg("Unable to load portfolio projects. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  // Derive all unique tags from currently available projects
  const availableTags = ["All", ...Array.from(new Set(projects.flatMap(p => p.tags || [])))];

  // Filter projects depending on Search text or selected Tag
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.techStack.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesTag =
      selectedTag === "All" || (project.tags && project.tags.includes(selectedTag));

    return matchesSearch && matchesTag;
  });

  return (
    <section
      id="projects"
      className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-950 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-slate-950 dark:text-white flex items-center justify-center gap-2">
            <FolderGit2 className="text-indigo-600 dark:text-indigo-400" size={28} />
            Featured Projects
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-500 dark:text-slate-400">
            A look into my dynamic web applications, open-source repositories, and blockchain networks.
          </p>
          <div className="w-16 h-1 bg-indigo-600 dark:bg-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Searching & Filtering controls */}
        <div className="mb-10 flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search Field */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" size={18} />
            <input
              type="text"
              placeholder="Search projects, stack, keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
            />
          </div>

          {/* Tags Filtering select/pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            <SlidersHorizontal size={14} className="text-slate-400 shrink-0 hidden sm:block" />
            <div className="flex gap-1.5">
              {availableTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg tracking-wider shrink-0 transition-all cursor-pointer ${
                    selectedTag === tag
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/10"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Core Loading / Error / Grid State render */}
        {loading ? (
          <div className="py-24 flex flex-col items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full border-4 border-slate-200 border-t-indigo-600 animate-spin" />
            <p className="text-sm font-medium text-slate-500 dark:text-slate-450 animate-pulse">
              Hydrating dynamic projects from datastore...
            </p>
          </div>
        ) : errorMsg ? (
          <div className="py-16 text-center max-w-md mx-auto p-6 rounded-2xl bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30">
            <p className="text-rose-600 dark:text-rose-450 font-medium text-sm">{errorMsg}</p>
            <button
              onClick={fetchProjects}
              className="mt-4 px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold"
            >
              Retry Connection
            </button>
          </div>
        ) : (
          <>
            {filteredProjects.length === 0 ? (
              <div className="py-20 text-center text-slate-400 dark:text-slate-500">
                <Layers size={40} className="mx-auto mb-3" />
                <p className="text-base font-medium">No projects match your filter query.</p>
                <p className="text-xs text-slate-500 mt-1">Try resetting the selection tag or entering other keywords.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((proj) => (
                    <motion.div
                      layout
                      key={proj._id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                      transition={{ duration: 0.3 }}
                      className="group flex flex-col bg-slate-50 dark:bg-slate-850 rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-800 shadow-sm hover:shadow-xl dark:hover:border-slate-700/60 duration-300 transition-all"
                    >
                      {/* Project Card Image */}
                      <div className="relative h-48 sm:h-56 overflow-hidden bg-slate-900">
                        <img
                          src={proj.image || "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=600&auto=format&fit=crop"}
                          alt={proj.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transform scale-100 group-hover:scale-105 duration-500 transition-transform"
                        />
                        {/* Overlay Tag Badges */}
                        <div className="absolute top-4 left-4 flex flex-wrap gap-1.5 max-w-[80%] pointer-events-none">
                          {(proj.tags || []).map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase rounded-full bg-indigo-600/95 text-white backdrop-blur-sm"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Card Content details */}
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-slate-950 dark:text-white tracking-tight leading-snug">
                            {proj.title}
                          </h3>
                          <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-350 leading-relaxed font-sans">
                            {proj.description}
                          </p>
                        </div>

                        {/* Tech Stack list */}
                        <div className="mt-6">
                          <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">
                            Technologies Utilized:
                          </span>
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {proj.techStack.map((tech, tcIdx) => (
                              <span
                                key={tcIdx}
                                className="px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-slate-250 dark:bg-slate-800 text-slate-700 dark:text-slate-350"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          {/* Action Links */}
                          <div className="flex items-center gap-4 border-t border-slate-200/50 dark:border-slate-800/80 pt-4 mt-6">
                            {proj.githubLink && (
                              <a
                                href={proj.githubLink}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-650 dark:hover:text-indigo-400 transition-colors"
                              >
                                <Github size={14} />
                                Code Repository
                              </a>
                            )}
                            {proj.liveLink && (
                              <a
                                href={proj.liveLink}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-650 dark:hover:text-indigo-400 transition-colors"
                              >
                                <ExternalLink size={14} />
                                Live Sandbox Demo
                              </a>
                            )}
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </>
        )}

      </div>
    </section>
  );
}
