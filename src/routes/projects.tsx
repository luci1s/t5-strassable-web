// src/routes/projects.tsx
import { useState } from "react";
import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import type { Project } from "@/types/project";
import { ProjectList } from "@/components/projects/ProjectList";
import { ProjectForm } from "@/components/projects/ProjectForm";
import NavigationMenu from "@/components/navigation-menu";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
});

function ProjectsPage() {
  const navigate = useNavigate({ from: "/projects" });

  const [projects] = useState<Project[]>([
    { id: "1", name: "Projet A", description: "Exemple" },
    { id: "2", name: "Projet B", description: "Deuxième" },
  ]);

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
    console.log("TODO delete", project.id);
  };

  const handleFormCancel = () => {
    setMode(null);
    setSelectedProject(null);
  };

  const handleFormSubmit = (data: { name: string; description: string }) => {
    if (mode === "create") {
      console.log("TODO create", data);
    } else if (mode === "edit" && selectedProject) {
      console.log("TODO update", selectedProject.id, data);
    }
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
        </div>

        {/* Détails */}
        <div className="w-1/2 border rounded-md p-4 min-h-[300px]">
          <Outlet />
        </div>
      </div>

      {/* Modale */}
      <Dialog
        open={mode !== null}
        onOpenChange={(open) => !open && handleFormCancel()}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {mode === "create" ? "Ajouter un projet" : "Modifier le projet"}
            </DialogTitle>
          </DialogHeader>

          <ProjectForm
            mode={mode === "create" ? "create" : "edit"}
            initialProject={selectedProject ?? undefined}
            onCancel={handleFormCancel}
            onSubmit={handleFormSubmit}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
