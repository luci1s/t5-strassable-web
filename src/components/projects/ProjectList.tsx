// src/components/projects/ProjectList.tsx
import { Button } from "@/components/ui/button";
import type { Project } from "@/types/project";

type Props = {
  projects: Project[];
  onEdit: (project: Project) => void;
  onDelete: (project: Project) => void;
  onSelect: (project: Project) => void;
};

export function ProjectList({ projects, onEdit, onDelete, onSelect }: Props) {
  return (
    <div className="space-y-3">
      {projects.map((project) => (
        <article
          key={project.id}
          className="flex items-center justify-between rounded-md border p-3 cursor-pointer hover:bg-accent"
          onClick={() => onSelect(project)}
        >
          <div>
            <h2 className="text-sm font-medium">{project.name}</h2>
          </div>

          <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
            <Button variant="outline" size="sm" onClick={() => onEdit(project)}>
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
