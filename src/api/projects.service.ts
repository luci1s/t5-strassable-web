// src/api/projects.service.ts
import { api } from "./http";
import type { Project } from "@/types/project";

export const ProjectsService = {
  getAll(): Promise<Project[]> {
    return api.get("/projects").then((r) => r.data);
  },

  getByName(name: string): Promise<Project> {
    return api.get(`/projects/${name}`).then((r) => r.data);
  },

  create(data: { name: string }) {
    return api.post("/projects", data).then((r) => r.data);
  },

  update(id: string, data: { name: string }) {
    return api.patch(`/projects/${id}`, data).then((r) => r.data);
  },

  delete(id: string) {
    return api.delete(`/projects/${id}`).then((r) => r.data);
  },

  addTeam(projectId: string, teamId: string) {
    return api.post(`/projects/${projectId}/teams`, { teamId });
  },

  removeTeam(projectId: string, teamId: string) {
    return api.delete(`/projects/${projectId}/teams/${teamId}`);
  },

  getPersons(id: string) {
    return api.get(`/projects/${id}/persons`).then((r) => r.data);
  },
};
