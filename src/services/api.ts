import { Project, Message } from "../types";

// Base API URI resolves relative to the current site since we serve as custom Express app on the same port
const API_URL = "/api";

function getHeaders() {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };
  const token = localStorage.getItem("portfolio_token");
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
}

export const api = {
  // Authentication
  async login(payload: any) {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Login failed");
    }
    const data = await res.json();
    if (data.token) {
      localStorage.setItem("portfolio_token", data.token);
    }
    return data;
  },

  logout() {
    localStorage.removeItem("portfolio_token");
  },

  async verifyProfile() {
    const res = await fetch(`${API_URL}/auth/me`, {
      headers: getHeaders()
    });
    if (!res.ok) {
      throw new Error("Session expired or invalid");
    }
    return await res.json();
  },

  // Projects CRUD
  async getProjects(): Promise<Project[]> {
    const res = await fetch(`${API_URL}/projects`, {
      headers: getHeaders()
    });
    if (!res.ok) throw new Error("Failed to load projects");
    return await res.json();
  },

  async createProject(project: Project): Promise<Project> {
    const res = await fetch(`${API_URL}/projects`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(project)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to create project");
    }
    return await res.json();
  },

  async updateProject(id: string, project: Project): Promise<Project> {
    const res = await fetch(`${API_URL}/projects/${id}`, {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(project)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to update project");
    }
    return await res.json();
  },

  async deleteProject(id: string): Promise<any> {
    const res = await fetch(`${API_URL}/projects/${id}`, {
      method: "DELETE",
      headers: getHeaders()
    });
    if (!res.ok) throw new Error("Failed to delete project");
    return await res.json();
  },

  // Messages contact
  async sendMessage(message: Message): Promise<any> {
    const res = await fetch(`${API_URL}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(message)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to send message");
    }
    return await res.json();
  },

  async getMessages(): Promise<Message[]> {
    const res = await fetch(`${API_URL}/messages`, {
      headers: getHeaders()
    });
    if (!res.ok) throw new Error("Failed to load messages");
    return await res.json();
  },

  async deleteMessage(id: string): Promise<any> {
    const res = await fetch(`${API_URL}/messages/${id}`, {
      method: "DELETE",
      headers: getHeaders()
    });
    if (!res.ok) throw new Error("Failed to delete message");
    return await res.json();
  }
};
