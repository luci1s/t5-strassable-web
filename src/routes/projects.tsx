// src/routes/projects.tsx
import { useEffect, useState } from "react";
import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import NavigationMenu from "@/components/navigation-menu";
import { ProjectList } from "@/components/projects/ProjectList";
import { ProjectForm } from "@/components/projects/ProjectForm";
import { api } from "@/lib/api"; // 🔥 OpenAPI axios instance

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import type { Project } from "@/types/project";

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
});

function ProjectsPage() {
  const navigate = useNavigate({ from: "/projects" });

  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [mode, setMode] = useState<"create" | "edit" | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // --------------------------------------------------------
  // Load all projects
  // --------------------------------------------------------
  const loadProjects = async () => {
    setIsLoading(true);
    const response = await api.project.projectControllerFindAllV1();
    console.log(response);
    setProjects(response.data);
    setIsLoading(false);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  // --------------------------------------------------------
  // Handlers
  // --------------------------------------------------------

  const openCreateForm = () => {
    setSelectedProject(null);
    setMode("create");
  };

  const openEditForm = (project: Project) => {
    setSelectedProject(project);
    setMode("edit");
  };

  const handleDelete = async (project: Project) => {
    await api.project.projectControllerRemoveV1(project.id);
    await loadProjects(); // 🔥 refresh
  };

  const handleFormCancel = () => {
    setMode(null);
    setSelectedProject(null);
  };

  const handleFormSubmit = async (data: { name: string }) => {
    if (mode === "create") {
      await api.project.projectControllerCreateV1(data);
    } else if (mode === "edit" && selectedProject) {
      await api.project.projectControllerUpdateV1(selectedProject.id, data);
    }

    await loadProjects(); // 🔥 refresh list
    handleFormCancel();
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
                  params: { projectId: p.id }, // 🔥 détail par ID réel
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

      {/* Modale */}
      <Dialog open={mode !== null} onOpenChange={(v) => !v && handleFormCancel()}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {mode === "create" ? "Créer un projet" : "Modifier le projet"}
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
