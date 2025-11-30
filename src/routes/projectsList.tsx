import { ListViewer } from "@/components/ListViewer";
import { Button } from "@/components/ui/button";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { api } from "@/lib/api";
import type { Project } from "@/types/project";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ProjectForm } from "@/components/projects/ProjectForm";

export const Route = createFileRoute("/projectsList")({
  component: RouteComponent,
});

/* type Project = { id: number; name: string };

const projects: Project[] = [
  {
    id: 1,
    name: "VeryLongLastnameThatShousssssssssssssssssssssssssssssssssssssssssssssssssssscllpzcpalzcpalzpclazpclapclapzclapzclpaclpaclpazlcpalzcpalcpalzcpazlcpalcplazcplapclazpclapclazpclapczlapckzogjejfaeojggoeagkgangacoeczenazcoevjnaecvnezvaoezcaefkaefkjaajime,ce,naciecneafoc,;e ,dldTruncate",
  },
  { id: 2, name: "Shiltigheim" },
]; */

type Person = {
  id: number;
  firstname: string;
  lastname: string;
  team?: string;
};

const people: Person[] = [
  { id: 1, firstname: "Anna", lastname: "Smith", team: "Team A" },
  { id: 2, firstname: "Bob", lastname: "Johnson", team: "Team B" },
];

// Page qui affiche les Lists pour le mode PROJETS
function RouteComponent() {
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
    mutationFn: (data: { name: string, teamIds: string[] }) =>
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
    console.log("Add Project");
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

  const handleFormSubmit = (data: { name: string, teamIds: string[] }) => {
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
    <div className="flex flex-col gap-4 w-full p-4  h-screen">
      <h1 className="text-2xl font-bold">Projets</h1>

      <Link to="/peopleList">
        <Button> Gérer le personnel</Button>
      </Link>
      <ListViewer
        items={people}
        getId={(p) => p.id}
        getLabel={(p) => `${p.firstname} ${p.lastname}`}
        getAvatarLetters={(p) => p.firstname[0] + p.lastname[0]}
        filters={["All", "Team A", "Team B"]}
        title="Projets"
        onAdd={openCreateForm}
        onEdit={(p) => console.log("Edit", p)}
        onDelete={(p) => console.log("Delete", p)}
      />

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
    </div>
  );
}
