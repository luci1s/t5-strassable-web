// src/components/projects/ProjectList.tsx
import { Button } from "@/components/ui/button";
import type { Project } from "@/types/project";

type ProjectListProps = {
  projects: Project[];
  onEdit: (project: Project) => void;
  onDelete: (project: Project) => void;
};

export function ProjectList({ projects, onEdit, onDelete }: ProjectListProps) {
  if (projects.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        Aucun projet pour le moment.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {projects.map((project) => (
        <article
          key={project.id}
          className="flex items-center justify-between rounded-md border p-3"
        >
          <div>
            <h2 className="text-sm font-medium">{project.name}</h2>
            {project.description && (
              <p className="text-xs text-muted-foreground">
                {project.description}
              </p>
            )}
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(project)}
            >
              Modifier
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => onDelete(project)}
            >
              Supprimer
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}
