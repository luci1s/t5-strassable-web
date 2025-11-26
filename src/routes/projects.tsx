// src/routes/projects.tsx
import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import NavigationMenu from "@/components/navigation-menu";
import { ProjectList } from "@/components/projects/ProjectList";
import { ProjectForm } from "@/components/projects/ProjectForm";
import {
  useProjects,
  useCreateProject,
  useUpdateProject,
  useDeleteProject,
} from "@/queries/useProjects";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { Project } from "@/types/project";

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
});

function ProjectsPage() {
  const navigate = useNavigate({ from: "/projects" });

  const { data: projects = [], isLoading } = useProjects();
  const createProject = useCreateProject();
  const updateProject = useUpdateProject();
  const deleteProject = useDeleteProject();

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
        {/* Liste */}
        <div className="w-1/2 border rounded-md p-4">
          <header className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-semibold">Gestion des projets</h1>
            <Button onClick={openCreateForm}>Ajouter</Button>
          </header>

          {isLoading ? (
            <p className="text-sm text-muted-foreground">Chargement…</p>
          ) : (
            <ProjectList
              projects={projects}
              onEdit={openEditForm}
              onDelete={handleDelete}
              onSelect={(p) =>
                navigate({
                  to: "/projects/$projectId",
                  params: { projectId: p.name }, // ⚠ route = getByName
                })
              }
            />
          )}
        </div>

        {/* Détails */}
        <div className="w-1/2 border rounded-md p-4 min-h-[300px]">
          <Outlet />
        </div>
      </div>

      <Dialog
        open={mode !== null}
        onOpenChange={(v) => !v && handleFormCancel()}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {mode === "create"
                ? "Créer un projet"
                : "Modifier le projet"}
            </DialogTitle>
          </DialogHeader>

          <ProjectForm
            mode={mode === "create" ? "create" : "edit"}
            initialName={selectedProject?.name}
            onCancel={handleFormCancel}
            onSubmit={handleFormSubmit}
            isSubmitting={
              createProject.isPending || updateProject.isPending
            }
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
