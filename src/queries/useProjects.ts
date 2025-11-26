// src/queries/useProjects.ts
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { ProjectsService } from "@/api/projects.service";
import type { Project } from "@/types/project";

export function useProjects() {
  return useQuery<Project[]>({
    queryKey: ["projects"],
    queryFn: () => ProjectsService.getAll(),
    initialData: [],
  });
}

export function useProjectByName(name: string) {
  return useQuery<Project>({
    queryKey: ["projects", name],
    queryFn: () => ProjectsService.getByName(name),
  });
}

export function useCreateProject() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ProjectsService.create,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] }),
  });
}

export function useUpdateProject() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: { name: string } }) =>
      ProjectsService.update(id, data),
    onSuccess: (_, vars) =>
      qc.invalidateQueries({ queryKey: ["projects", vars.id] }),
  });
}

export function useDeleteProject() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ProjectsService.delete,
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["projects"] }),
  });
}
