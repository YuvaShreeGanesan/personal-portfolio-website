import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import AdminDashboard from "./components/AdminDashboard";
import Notification, { Toast } from "./components/Notification";
import { api } from "./services/api";

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [isAdminConsoleOpen, setIsAdminConsoleOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [token, setToken] = useState<string | null>(localStorage.getItem("portfolio_token"));
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Toast notifier helper
  const addToast = (message: string, type: "success" | "error" | "info" = "info") => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const newToast: Toast = { id, message, type };
    setToasts((prev) => [...prev, newToast]);

    // Auto delete toast after 4.5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Synchronize dynamic Dark Theme on html head
  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio_theme");
    const doc = document.documentElement;
    if (savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setIsDark(true);
      doc.classList.add("dark");
    } else {
      setIsDark(false);
      doc.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const doc = document.documentElement;
    if (isDark) {
      setIsDark(false);
      doc.classList.remove("dark");
      localStorage.setItem("portfolio_theme", "light");
      addToast("Switching to crisp light theme", "info");
    } else {
      setIsDark(true);
      doc.classList.add("dark");
      localStorage.setItem("portfolio_theme", "dark");
      addToast("Switching to elegant dark mode", "info");
    }
  };

  // Verify stored session on boot
  useEffect(() => {
    if (token) {
      api.verifyProfile()
        .then(() => {
          setIsAdminLoggedIn(true);
          console.log("Verified existing admin authorization token");
        })
        .catch(() => {
          console.log("Expired admin session cleared");
          localStorage.removeItem("portfolio_token");
          setToken(null);
          setIsAdminLoggedIn(false);
        });
    }
  }, [token]);

  const handleLogout = () => {
    api.logout();
    setToken(null);
    setIsAdminLoggedIn(false);
    setIsAdminConsoleOpen(false);
    addToast("Session terminated", "info");
  };

  const setTokenWrapper = (newToken: string | null) => {
    if (newToken) {
      localStorage.setItem("portfolio_token", newToken);
    } else {
      localStorage.removeItem("portfolio_token");
    }
    setToken(newToken);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-105 transition-colors duration-300 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Dynamic Header Navbar menu */}
      <Navbar
        isDark={isDark}
        toggleTheme={toggleTheme}
        onAdminClick={() => setIsAdminConsoleOpen(true)}
        isAdminLoggedIn={isAdminLoggedIn}
        onLogout={handleLogout}
      />

      {/* Main Single-Screen scrolling Sections */}
      <main className="relative">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection addToast={addToast} />
      </main>

      {/* Footer bar */}
      <Footer />

      {/* Admin Dashboard Control Panel Overlay */}
      {isAdminConsoleOpen && (
        <AdminDashboard
          onClose={() => setIsAdminConsoleOpen(false)}
          addToast={addToast}
          token={token}
          setToken={setTokenWrapper}
          setIsAdminLoggedIn={setIsAdminLoggedIn}
        />
      )}

      {/* Notification Toasts display */}
      <Notification toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
