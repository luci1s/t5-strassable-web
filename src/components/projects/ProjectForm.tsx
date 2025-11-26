// src/components/projects/ProjectForm.tsx
import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ProjectFormProps = {
  mode: "create" | "edit";
  initialName?: string;
  onCancel: () => void;
  onSubmit: (data: { name: string }) => void;
  isSubmitting?: boolean;
};

export function ProjectForm({
  mode,
  initialName = "",
  onCancel,
  onSubmit,
  isSubmitting = false,
}: ProjectFormProps) {
  const [name, setName] = useState(initialName);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit({ name });
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="space-y-1">
        <label className="text-sm font-medium">Nom du projet</label>
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          minLength={3}
        />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Annuler
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {mode === "create" ? "Créer" : "Enregistrer"}
        </Button>
      </div>
    </form>
  );
}
