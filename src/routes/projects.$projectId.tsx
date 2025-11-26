// src/routes/projects.$projectId.tsx
import { createFileRoute } from "@tanstack/react-router";
import { useProjectByName } from "@/queries/useProjects";

export const Route = createFileRoute("/projects/$projectId")({
  component: ProjectDetailsPage,
});

function ProjectDetailsPage() {
  const { projectId } = Route.useParams();
  const { data: project, isLoading } = useProjectByName(projectId);

  if (isLoading) return <p>Chargement…</p>;
  if (!project) return <p>Projet introuvable.</p>;

  return (
    <div>
      <h2 className="text-lg font-semibold">{project.name}</h2>
      <p className="text-xs text-muted-foreground">
        ID : {project.id}
      </p>
    </div>
  );
}
