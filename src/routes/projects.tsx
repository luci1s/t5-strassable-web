// src/routes/projects.tsx
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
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

type FormMode = "create" | "edit" | null;

function ProjectsPage() {
  // Pour l’instant : données fictives
  const [projects] = useState<Project[]>([
    { id: "1", name: "Projet A", description: "Exemple de projet" },
    { id: "2", name: "Projet B", description: "Deuxième projet" },
  ]);

  const [mode, setMode] = useState<FormMode>(null);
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
    // TODO: DELETE /projects/:id
    console.log("TODO delete project", project.id);
  };

  const handleFormCancel = () => {
    setMode(null);
    setSelectedProject(null);
  };

  const handleFormSubmit = (data: { name: string; description: string }) => {
    if (mode === "create") {
      // TODO: POST /projects
      console.log("TODO create project", data);
    } else if (mode === "edit" && selectedProject) {
      // TODO: PATCH /projects/:id
      console.log("TODO update project", selectedProject.id, data);
    }

    setMode(null);
    setSelectedProject(null);
  };

  return (
    <>
      <NavigationMenu/>
      <div className="mx-auto flex max-w-4xl flex-col gap-6 p-4">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Gestion des projets</h1>
          <Button onClick={openCreateForm}>Ajouter un projet</Button>
        </header>

        <section>
          <ProjectList
            projects={projects}
            onEdit={openEditForm}
            onDelete={handleDelete}
          />
        </section>

<Dialog open={mode !== null} onOpenChange={(open) => !open && handleFormCancel()}>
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

      </div>
    </>
  );
}
