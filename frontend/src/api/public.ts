import fallbackSite from "../data/fallbackSite.json";
import type { Project, PublicSite } from "../types";
import { api } from "./client";

const bundledSite = fallbackSite as PublicSite;

export async function fetchPublicSite() {
  try {
    const data = await api.get<PublicSite>("/api/public/site/");
    if (!data?.profile) throw new Error("Empty site");
    return data;
  } catch {
    return bundledSite;
  }
}

export async function fetchProject(slug: string) {
  try {
    return await api.get<Project>(`/api/projects/${slug}/`);
  } catch {
    const project = bundledSite.projects.find((item) => item.slug === slug);
    if (!project) throw new Error("Project not found.");
    return project;
  }
}

export const submitEnquiry = (payload: Record<string, string>) => api.post("/api/enquiries/", payload);
