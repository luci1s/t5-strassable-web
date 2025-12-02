// src/components/projects/ProjectForm.tsx
import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

type ProjectFormProps = {
  mode: "create" | "edit";
  initialName?: string;
  onCancel: () => void;
  onSubmit: (data: { name: string, teamIds: string[] }) => void;
};

const team = [
  /* {
    id: 1,
    name: "VeryLongLastnameThatShousssssssssssssssssssssssssssssssssssssssssssssssssssssssscllpzcpalzcpalzpclazpclapclapzclapzclpaclpaclpazlcpalzcpalcpalzcpazlcpalcplazcplapclazpclapclazpclapczlapckzogiejfaeojggoeagkgangacoeczenazcoevjnaecvenezvaoezcaefkaefkjaajime,ce,naciecneafoc,;e ,dldTruncate",
  }, */
  { id: 0, name: "None" },
  { id: 2, name: "Shiltigheim" },
  { id: 3, name: "Cronenbourg" },
  { id: 4, name: "Tours" },
  { id: 5, name: "Lyon" },
  { id: 6, name: "Nimes" },
  { id: 7, name: "Bordeaux" },
  { id: 8, name: "Rouen" },
  { id: 9, name: "Strasbourg" },
  { id: 10, name: "Marseille" },
];

export function ProjectForm({
  mode,
  initialName = "",
  onCancel,
  onSubmit,
}: ProjectFormProps) {
  const [name, setName] = useState(initialName);
  const [teamIds, setTeamIds] = useState<string[]>([]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit({ name, teamIds });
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

      <div className="space-y-1">
        <label className="text-sm font-medium">Team</label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Affecter une Squad" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Squad</SelectLabel>
              {team.map(({ id, name }) => (
                <SelectItem key={id} value={name}>
                  {name}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Annuler
        </Button>
        <Button type="submit">
          {mode === "create" ? "Créer" : "Enregistrer"}
        </Button>
      </div>
    </form>
  );
}
