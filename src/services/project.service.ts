const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";


export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  content?: string | null;

  category: "FULLSTACK" | "FRONTEND" | "BACKEND" | "MOBILE" | "OTHER";
  technologies: string[];

  // Project media
  imageUrl?: string | null;
  imagePublicId?: string | null;
  liveUrl?: string | null;
  githubUrl?: string | null;

  // Case study information
  role?: string | null;
  year?: number | null;
  overview?: string | null;
  challenge?: string | null;
  solution?: string | null;

  // Structured case study content
  features?: unknown[] | null;
  process?: unknown[] | null;
  gallery?: unknown[] | null;

  // Development showcase
  developmentTitle?: string | null;
  developmentDescription?: string | null;
  developmentImageUrl?: string | null;
  developmentImagePublicId?: string | null;

  // Publishing and organization
  featured: boolean;
  published: boolean;
  sortOrder: number;

  createdAt: string;
  updatedAt: string;
}

export async function getAdminProjects(): Promise<Project[]> {
  const response = await fetch(`${API_URL}/api/projects/admin`, {
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch projects.");
  }

  return data.projects;
}

export async function getPublicProjects(): Promise<Project[]> {
  const response = await fetch(`${API_URL}/api/projects`, {
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch projects.");
  }

  return data.projects;
}
export async function updateProject(
  id: string,
  updates: Partial<Project>
): Promise<Project> {
  const response = await fetch(`${API_URL}/api/projects/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(updates),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update project.");
  }

  return data.project;
}

export async function deleteProject(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/api/projects/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete project.");
  }
}