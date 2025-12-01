// src/routes/projects.tsx
import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import NavigationMenu from "@/components/navigation-menu";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ProjectList } from "@/components/projects/ProjectList";
import { ProjectForm } from "@/components/projects/ProjectForm";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { Project } from "@/types/project";

export const Route = createFileRoute("/_auth/projects")({
  component: ProjectsPage,
});

function ProjectsPage() {
  const queryClient = useQueryClient();
  const navigate = useNavigate({ from: "/projects" });

  // ----------------------------------------------
  // LOAD PROJECTS
  // ----------------------------------------------
  const { data: projects = [], isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const res = await api.project.projectControllerFindAllV1();
      return res.data;
    },
  });

  // ----------------------------------------------
  // MUTATIONS
  // ----------------------------------------------

  const createProject = useMutation({
    mutationFn: (data: { name: string }) =>
      api.project.projectControllerCreateV1(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["projects"] }),
  });

  const updateProject = useMutation({
    mutationFn: (payload: { id: string; data: { name: string } }) =>
      api.project.projectControllerUpdateV1(payload.id, payload.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["projects"] }),
  });

  const deleteProject = useMutation({
    mutationFn: (id: string) => api.project.projectControllerRemoveV1(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["projects"] }),
  });

  // ----------------------------------------------
  // UI local state
  // ----------------------------------------------

  const [mode, setMode] = useState<"create" | "edit" | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const openCreateForm = () => {
    setSelectedProject(null);
    setMode("create");
  };

  const openEditForm = (project: Project) => {
    setSelectedProject(project);
    setMode("edit");
  };

  const handleDelete = (project: Project) => {
    deleteProject.mutate(project.id);
  };

  const handleFormCancel = () => {
    setMode(null);
    setSelectedProject(null);
  };

  const handleFormSubmit = (data: { name: string }) => {
    if (mode === "create") {
      createProject.mutate(data, { onSuccess: handleFormCancel });
    } else if (mode === "edit" && selectedProject) {
      updateProject.mutate(
        { id: selectedProject.id, data },
        { onSuccess: handleFormCancel }
      );
    }
  };

  return (
    <>
      <NavigationMenu />

      <div className="flex w-full p-4 gap-4">
        {/* ------- LISTE ------- */}
        <div className="w-1/2 border rounded-md p-4">
          <header className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-semibold">Gestion des projets</h1>
            <Button onClick={openCreateForm}>Ajouter</Button>
          </header>

          {isLoading ? (
            <p>Chargement…</p>
          ) : (
            <ProjectList
              projects={projects}
              onEdit={openEditForm}
              onDelete={handleDelete}
              onSelect={(p) =>
                navigate({
                  to: "/projects/$projectId",
                  params: { projectId: p.id },
                })
              }
            />
          )}
        </div>

        {/* ------- DÉTAIL ------- */}
        <div className="w-1/2 border rounded-md p-4 min-h-[300px]">
          <Outlet />
        </div>
      </div>

      {/* ------- MODALE ------- */}
      <Dialog
        open={mode !== null}
        onOpenChange={(v) => !v && handleFormCancel()}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {mode === "create" ? "Créer un projet" : "Modifier un projet"}
            </DialogTitle>
          </DialogHeader>

          <ProjectForm
            mode={mode === "create" ? "create" : "edit"}
            initialName={selectedProject?.name}
            onCancel={handleFormCancel}
            onSubmit={handleFormSubmit}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
