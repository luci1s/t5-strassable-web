import { createFileRoute } from "@tanstack/react-router";

function ProjectDetailsPage() {
  const project = Route.useLoaderData();

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">{project.name}</h2>

      <p className="text-sm text-muted-foreground">ID : {project.id}</p>

      <p className="mt-4">{project.description}</p>
    </div>
  );
}

export const Route = createFileRoute("/projects/$projectId")({
  loader: async ({ params }) => {
    return {
      id: params.projectId,
      name: "Projet chargé via loader",
      description: "TODO: fetch depuis API NestJS",
    };
  },
  component: ProjectDetailsPage,
});
