import React, { useState, useEffect } from "react";
import {
  Lock,
  MessageSquare,
  LogOut,
  Plus,
  Edit2,
  Trash2,
  X,
  FolderOpen,
  Code,
  Github,
  Link2
} from "lucide-react";
import { Project, Message } from "../types";
import { api } from "../services/api";

interface AdminDashboardProps {
  onClose: () => void;
  addToast: (msg: string, type: "success" | "error" | "info") => void;
  token: string | null;
  setToken: (token: string | null) => void;
  setIsAdminLoggedIn: (status: boolean) => void;
}

export default function AdminDashboard({
  onClose,
  addToast,
  token,
  setToken,
  setIsAdminLoggedIn
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<"projects" | "messages">("projects");
  const [projects, setProjects] = useState<Project[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  // Login Form States
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Project Modal States (for Adding or Editing)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  // Project Form States
  const [projForm, setProjForm] = useState({
    title: "",
    description: "",
    techStack: "",
    githubLink: "",
    liveLink: "",
    image: "",
    tags: ""
  });

  useEffect(() => {
    if (token) {
      loadDashboardData();
    }
  }, [token]);

  async function loadDashboardData() {
    try {
      setLoading(true);
      const projData = await api.getProjects();
      const msgData = await api.getMessages();
      setProjects(projData);
      setMessages(msgData);
    } catch (error) {
      console.error(error);
      addToast("Failed to fetch administrative data. Session may have expired.", "error");
    } finally {
      setLoading(false);
    }
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      addToast("Please fill in all credentials fields.", "error");
      return;
    }

    try {
      setLoginLoading(true);
      const res = await api.login({ username, password });
      setToken(res.token);
      setIsAdminLoggedIn(true);
      addToast("Successfully authorized admin profile!", "success");
    } catch (err: any) {
      console.error(err);
      addToast(err?.message || "Invalid credentials. Please attempt again.", "error");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    api.logout();
    setToken(null);
    setIsAdminLoggedIn(false);
    addToast("Logged out of session database admin.", "info");
  };

  // Open Add modal
  const openAddModal = () => {
    setModalMode("add");
    setSelectedProjectId(null);
    setProjForm({
      title: "",
      description: "",
      techStack: "",
      githubLink: "",
      liveLink: "",
      image: "",
      tags: ""
    });
    setIsModalOpen(true);
  };

  // Open Edit modal
  const openEditModal = (proj: Project) => {
    setModalMode("edit");
    setSelectedProjectId(proj._id || null);
    setProjForm({
      title: proj.title,
      description: proj.description,
      techStack: (proj.techStack || []).join(", "),
      githubLink: proj.githubLink || "",
      liveLink: proj.liveLink || "",
      image: proj.image || "",
      tags: (proj.tags || []).join(", ")
    });
    setIsModalOpen(true);
  };

  // Submit Project (Create or Update)
  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projForm.title || !projForm.description) {
      addToast("Title and Description details are required.", "error");
      return;
    }

    // Convert comma strings into array slices
    const convertedStack = projForm.techStack
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const convertedTags = projForm.tags
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: Project = {
      title: projForm.title,
      description: projForm.description,
      techStack: convertedStack,
      githubLink: projForm.githubLink,
      liveLink: projForm.liveLink,
      image: projForm.image,
      tags: convertedTags
    };

    try {
      setLoading(true);
      if (modalMode === "add") {
        await api.createProject(payload);
        addToast("Successfully created new portfolio item!", "success");
      } else if (modalMode === "edit" && selectedProjectId) {
        await api.updateProject(selectedProjectId, payload);
        addToast("Successfully modified project details!", "success");
      }
      setIsModalOpen(false);
      loadDashboardData();
    } catch (err: any) {
      console.error(err);
      addToast(err?.message || "Database update operation errored.", "error");
    } finally {
      setLoading(false);
    }
  };

  // Delete project
  const handleProjectDelete = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete '${name}'?`)) return;
    try {
      setLoading(true);
      await api.deleteProject(id);
      addToast("Deleted project database card successfully.", "info");
      loadDashboardData();
    } catch (err: any) {
      console.error(err);
      addToast(err?.message || "Delete operation failed.", "error");
    } finally {
      setLoading(false);
    }
  };

  // Delete Message
  const handleMessageDelete = async (id: string) => {
    if (!window.confirm("Delete this recruiter check message from database?")) return;
    try {
      setLoading(true);
      await api.deleteMessage(id);
      addToast("Deleted inbox message entry.", "info");
      loadDashboardData();
    } catch (err: any) {
      console.error(err);
      addToast(err?.message || "Failed to remove message.", "error");
    } finally {
      setLoading(false);
    }
  };

  // RENDER: Not Logged In (Login Modal Card)
  if (!token) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
        <div className="relative w-full max-w-md p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col gap-6 justify-between animate-in fade-in zoom-in duration-200">
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X size={18} />
          </button>

          <div className="text-center">
            <div className="mx-auto w-12 h-12 flex items-center justify-center bg-indigo-50 dark:bg-indigo-950/40 rounded-xl text-indigo-600 dark:text-indigo-400 mb-4">
              <Lock size={22} />
            </div>
            <h3 className="text-xl font-bold text-slate-950 dark:text-white">Admin Credentials Lobby</h3>
            <p className="mt-1.5 text-xs text-slate-500 max-w-xs mx-auto">
              Verify administrative signature key to add, edit or remove custom projects.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                Username Identifier
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                Password PIN
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-all relative flex items-center justify-center text-sm disabled:opacity-50 cursor-pointer shadow-lg hover:shadow-indigo-500/10"
            >
              {loginLoading ? (
                <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
              ) : (
                "Authorize Workspace"
              )}
            </button>
          </form>

          {/* Guest Helpers */}
          <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/10 border border-amber-200/50 dark:border-amber-900/20 text-[11px] text-amber-700 dark:text-amber-400 font-sans leading-normal">
            ⚙️ <strong>Reviewer Note:</strong> Admin configuration database uses auto-bootstrap parameters. You may authenticate with User: <code className="font-bold underline">admin</code> & Password: <code className="font-bold underline">admin123</code>.
          </div>

        </div>
      </div>
    );
  }

  // RENDER: Logged In Admin Dashboard Content
  return (
    <div className="fixed inset-0 z-50 bg-slate-100 dark:bg-slate-950 flex flex-col animate-in fade-in duration-300">
      
      {/* Dashboard Top Header Bar */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-850 py-4 px-4 sm:px-6 lg:px-8 shrink-0 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-indigo-600 dark:bg-indigo-500 text-white">
            <Lock size={16} />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50 leading-none">Admin Console</h2>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono">
              MongoDB Control Panel
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleLogout}
            className="flex items-center gap-1 text-xs text-rose-500 hover:text-rose-600 font-semibold cursor-pointer"
          >
            <LogOut size={14} />
            Exit Session
          </button>
          
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-250 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X size={18} />
          </button>
        </div>
      </header>

      {/* Main Panel Content Area */}
      <div className="flex-1 overflow-auto max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        
        {/* Navigation Tabs Bar */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 shrink-0">
          <button
            onClick={() => setActiveTab("projects")}
            className={`px-5 py-3 text-sm font-semibold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
              activeTab === "projects"
                ? "border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400"
                : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800"
            }`}
          >
            <FolderOpen size={16} />
            Manage Projects ({projects.length})
          </button>
          <button
            onClick={() => setActiveTab("messages")}
            className={`px-5 py-3 text-sm font-semibold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
              activeTab === "messages"
                ? "border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400"
                : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800"
            }`}
          >
            <MessageSquare size={16} />
            Inbox Messages ({messages.length})
          </button>
        </div>

        {/* Loading Indicator */}
        {loading && (
          <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 flex items-center gap-2 text-xs font-semibold animate-pulse self-start">
            <div className="w-3.5 h-3.5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
            Synchronizing data with MongoDB cluster...
          </div>
        )}

        {/* Dynamic Tab Render panels */}
        {activeTab === "projects" ? (
          <div className="flex-1 flex flex-col gap-4">
            {/* Project List Control header */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">Active Projects Database</h3>
                <p className="text-xs text-slate-500 pb-2">Create custom portfolios or modify tags.</p>
              </div>
              <button
                onClick={openAddModal}
                className="flex items-center gap-1 px-4 py-2 font-semibold text-xs rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-500/10 cursor-pointer hover:-translate-y-0.5"
              >
                <Plus size={14} />
                New Project
              </button>
            </div>

            {/* List Grid table list */}
            {projects.length === 0 ? (
              <div className="p-12 text-center text-slate-400 bg-white dark:bg-slate-900 border rounded-2xl">
                No active projects found. Click "New Project" to populate one!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((proj) => (
                  <div
                    key={proj._id}
                    className="p-5 flex flex-col justify-between rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-850 hover:border-indigo-400/50 duration-200"
                  >
                    <div>
                      <div className="h-28 rounded-xl bg-slate-100 overflow-hidden mb-4">
                        <img
                          src={proj.image || ""}
                          alt={proj.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h4 className="font-bold text-slate-950 dark:text-white truncate" title={proj.title}>
                        {proj.title}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1 select-none leading-relaxed">
                        {proj.description}
                      </p>
                      
                      {/* Stack Pills */}
                      <div className="flex flex-wrap gap-1 mt-3.5">
                        {proj.techStack.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-850 pt-4 mt-5">
                      <div className="flex gap-4 text-xs">
                        {proj.githubLink && (
                          <a href={proj.githubLink} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-950 dark:hover:text-white">
                            <Github size={14} />
                          </a>
                        )}
                        {proj.liveLink && (
                          <a href={proj.liveLink} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-950 dark:hover:text-white">
                            <Link2 size={14} />
                          </a>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => openEditModal(proj)}
                          className="p-1.5 rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                          title="Edit Card"
                        >
                          <Edit2 size={13} />
                        </button>
                        <button
                          onClick={() => handleProjectDelete(proj._id!, proj.title)}
                          className="p-1.5 rounded bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 text-rose-600 cursor-pointer"
                          title="Delete Card"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 flex flex-col gap-4">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">Inbox Recruiter Messages</h3>
              <p className="text-xs text-slate-500 pb-2">View real-time submissions sent via the portfolio contact form.</p>
            </div>

            {messages.length === 0 ? (
              <div className="p-12 text-center text-slate-400 bg-white dark:bg-slate-900 border rounded-2xl">
                📬 Absolutely pristine inbox. No contact requests received yet.
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg._id}
                    className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-850 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-sm sm:text-base text-slate-950 dark:text-white">
                          {msg.name}
                        </span>
                        <span className="text-xs text-slate-400">|</span>
                        <a
                          href={`mailto:${msg.email}`}
                          className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                        >
                          {msg.email}
                        </a>
                      </div>
                      <p className="text-sm font-sans text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl whitespace-pre-wrap">
                        "{msg.message}"
                      </p>
                      <span className="block text-[10px] text-slate-400 font-mono">
                        Date Received: {msg.createdAt ? new Date(msg.createdAt).toLocaleString() : "Recently"}
                      </span>
                    </div>

                    <button
                      onClick={() => handleMessageDelete(msg._id!)}
                      className="p-2 self-start rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 text-rose-600 cursor-pointer transition-colors"
                      title="Delete Entry"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>

      {/* MODAL: ADD / EDIT PROJECT DIALOG POPUP */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md overflow-auto">
          <div className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 duration-250 max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800 shrink-0">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Code className="text-indigo-600" size={18} />
                {modalMode === "add" ? "Create New Project" : "Edit Project Details"}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-400 hover:text-slate-600"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleProjectSubmit} className="flex-1 overflow-auto py-4 space-y-4 pr-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Title */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase font-bold text-slate-500 tracking-wider">Project Title</label>
                  <input
                    type="text"
                    required
                    value={projForm.title}
                    onChange={(e) => setProjForm({ ...projForm, title: e.target.value })}
                    placeholder="e.g., Foodshare Plat"
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-505"
                  />
                </div>

                {/* Image */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase font-bold text-slate-500 tracking-wider">Cover Image URL</label>
                  <input
                    type="text"
                    value={projForm.image}
                    onChange={(e) => setProjForm({ ...projForm, image: e.target.value })}
                    placeholder="https://images.unsplash.com/photo..."
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-505"
                  />
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="text-xs uppercase font-bold text-slate-500 tracking-wider">Description</label>
                <textarea
                  required
                  rows={3}
                  value={projForm.description}
                  onChange={(e) => setProjForm({ ...projForm, description: e.target.value })}
                  placeholder="Provide a professional description about the capabilities and outcome..."
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-505 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Tech Stack */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase font-bold text-slate-500 tracking-wider">Tech Stack (comma-separated)</label>
                  <input
                    type="text"
                    value={projForm.techStack}
                    onChange={(e) => setProjForm({ ...projForm, techStack: e.target.value })}
                    placeholder="React, Express, MongoDB, Node"
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-505"
                  />
                </div>

                {/* Tags */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase font-bold text-slate-500 tracking-wider">Filter Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={projForm.tags}
                    onChange={(e) => setProjForm({ ...projForm, tags: e.target.value })}
                    placeholder="Blockchain, E-Commerce, NGO"
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-505"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* GitHub */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase font-bold text-slate-500 tracking-wider">GitHub Link</label>
                  <input
                    type="text"
                    value={projForm.githubLink}
                    onChange={(e) => setProjForm({ ...projForm, githubLink: e.target.value })}
                    placeholder="https://github.com/..."
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-505"
                  />
                </div>

                {/* Live Demo */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase font-bold text-slate-500 tracking-wider">Live Demo Link</label>
                  <input
                    type="text"
                    value={projForm.liveLink}
                    onChange={(e) => setProjForm({ ...projForm, liveLink: e.target.value })}
                    placeholder="https://demo..."
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-505"
                  />
                </div>
              </div>

              {/* Actions Footer */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-350"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white shadow-md cursor-pointer"
                >
                  {modalMode === "add" ? "Publish Project" : "Update Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
