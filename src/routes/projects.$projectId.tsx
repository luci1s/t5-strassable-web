// src/routes/projects.$projectId.tsx
import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { api } from "@/lib/api";

export const Route = createFileRoute("/projects/$projectId")({
  component: ProjectDetailsPage,
});

function ProjectDetailsPage() {
  const { projectId } = Route.useParams();

  const [project, setProject] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadDetails = async () => {
    setIsLoading(true);
    const { data } = await api.project.projectControllerFindOneV1(projectId);
    setProject(data);
    setIsLoading(false);
  };

  useEffect(() => {
    loadDetails();
  }, [projectId]);

  if (isLoading) return <p>Chargement…</p>;
  if (!project) return <p>Projet introuvable.</p>;

  return (
    <div>
      <h2 className="text-lg font-semibold">{project.name}</h2>
      <p className="text-xs text-muted-foreground">ID : {project.id}</p>
    </div>
  );
}
