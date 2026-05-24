import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-slate-800 pb-8 mb-8">
          
          {/* Brand Info */}
          <div>
            <span className="text-xl font-bold tracking-tight text-white">
              Yuvaa<span className="text-indigo-450 text-indigo-400">.dev</span>
            </span>
            <p className="mt-2 text-sm text-slate-400 max-w-sm">
              Computer Science & Engineering student showcasing clean full-stack applications, interactive systems, and responsive portfolios.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white transition-all cursor-pointer"
              title="GitHub Profile"
            >
              <Github size={18} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white transition-all cursor-pointer"
              title="LinkedIn Connect"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="#"
              className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white transition-all cursor-pointer"
              title="Contact Me"
            >
              <Mail size={18} />
            </a>
          </div>

        </div>

        {/* Lower copyright bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} Yuvaa. All rights reserved.
          </div>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-755 text-slate-400 hover:text-white transition-all text-xs cursor-pointer font-semibold border border-slate-800"
          >
            <ArrowUp size={12} />
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
