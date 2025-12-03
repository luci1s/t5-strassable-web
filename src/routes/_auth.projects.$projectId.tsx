// src/routes/projects.$projectId.tsx
import { useQuery } from "@tanstack/react-query";
import {createFileRoute, Outlet} from "@tanstack/react-router";
import { api } from "@/lib/api";
import NavigationMenu from "@/components/navigation-menu.tsx";

export const Route = createFileRoute("/_auth/projects/$projectId")({
  component: ProjectDetailsPage,
});

function ProjectDetailsPage() {
  const { projectId } = Route.useParams();

  const { data: project, isLoading } = useQuery({
    queryKey: ["project", projectId],
    queryFn: async () => {
      const res = await api.project.projectControllerFindOneV1(projectId);
      return res.data;
    },
  });

  if (isLoading) return <p>Chargement…</p>;
  if (!project) return <p>Projet introuvable</p>;

  return (
    <>
      <NavigationMenu projectId={projectId} />
      <div>
        <h2 className="text-lg font-semibold">{project.name}</h2>
        <p className="text-xs text-muted-foreground">ID : {project.id}</p>
      </div>
      <Outlet/>
    </>
  );
}
