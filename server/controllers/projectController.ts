import { Request, Response } from "express";
import { ProjectModel } from "../models/db";

export async function getAllProjects(req: Request, res: Response): Promise<void> {
  try {
    const projects = await ProjectModel.find();
    res.json(projects);
  } catch (error: any) {
    res.status(500).json({ message: "Failed to fetch projects", error: error?.message });
  }
}

export async function getProjectById(req: Request, res: Response): Promise<void> {
  try {
    const project = await ProjectModel.findById(req.params.id);
    if (!project) {
      res.status(404).json({ message: "Project not found" });
      return;
    }
    res.json(project);
  } catch (error: any) {
    res.status(500).json({ message: "Failed to fetch project", error: error?.message });
  }
}

export async function createProject(req: Request, res: Response): Promise<void> {
  const { title, description, techStack, githubLink, liveLink, image, tags } = req.body;

  if (!title || !description) {
    res.status(400).json({ message: "Title and description are required." });
    return;
  }

  try {
    const newProject = await ProjectModel.create({
      title,
      description,
      techStack: Array.isArray(techStack) ? techStack : (techStack || "").split(",").map((s: string) => s.trim()).filter(Boolean),
      githubLink: githubLink || "",
      liveLink: liveLink || "",
      image: image || "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=600&auto=format&fit=crop",
      tags: Array.isArray(tags) ? tags : (tags || "").split(",").map((s: string) => s.trim()).filter(Boolean)
    });
    res.status(201).json(newProject);
  } catch (error: any) {
    res.status(500).json({ message: "Failed to create project", error: error?.message });
  }
}

export async function updateProject(req: Request, res: Response): Promise<void> {
  const { title, description, techStack, githubLink, liveLink, image, tags } = req.body;

  try {
    const updated = await ProjectModel.findByIdAndUpdate(req.params.id, {
      title,
      description,
      techStack: Array.isArray(techStack) ? techStack : (techStack || "").split(",").map((s: string) => s.trim()).filter(Boolean),
      githubLink,
      liveLink,
      image,
      tags: Array.isArray(tags) ? tags : (tags || "").split(",").map((s: string) => s.trim()).filter(Boolean)
    });

    if (!updated) {
      res.status(404).json({ message: "Project not found to update." });
      return;
    }

    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ message: "Failed to update project", error: error?.message });
  }
}

export async function deleteProject(req: Request, res: Response): Promise<void> {
  try {
    const deleted = await ProjectModel.findByIdAndDelete(req.params.id);
    if (!deleted) {
      res.status(404).json({ message: "Project not found to delete." });
      return;
    }
    res.json({ message: "Project deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ message: "Failed to delete project", error: error?.message });
  }
}
