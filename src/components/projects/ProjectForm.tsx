// src/components/projects/ProjectForm.tsx
import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Project } from "@/types/project";

type ProjectFormMode = "create" | "edit";

type ProjectFormProps = {
  mode: ProjectFormMode;
  initialProject?: Project | null;
  onCancel: () => void;
  // Later you’ll put the API DTO here
  onSubmit: (data: { name: string; description: string }) => void;
};

export function ProjectForm({
  mode,
  initialProject,
  onCancel,
  onSubmit,
}: ProjectFormProps) {
  const [name, setName] = useState(initialProject?.name ?? "");
  const [description, setDescription] = useState(
    initialProject?.description ?? ""
  );

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit({ name, description });
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="space-y-1">
        <label className="text-sm font-medium" htmlFor="project-name">
          Nom du projet
        </label>
        <Input
          id="project-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nom du projet"
          required
        />
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium" htmlFor="project-description">
          Description
        </label>
        <Textarea
          id="project-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description du projet (optionnel)"
          rows={3}
        />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Annuler
        </Button>
        <Button type="submit">
          {mode === "create" ? "Créer le projet" : "Enregistrer"}
        </Button>
      </div>
    </form>
  );
}
