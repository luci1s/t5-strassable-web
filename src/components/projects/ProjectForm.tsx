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
import { DateAndTimePicker } from "../DateAndTimePicker";

type ProjectFormProps = {
  mode: "create" | "edit";
  initialName?: string;
  teams: { id: string; name: string }[];
  onCancel: () => void;
  onSubmit: (data: { name: string; teamIds: string[] }) => void;
};

export function ProjectForm({
  mode,
  initialName = "",
  teams,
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
        <Select onValueChange={(value) => setTeamIds([value])}>
          <SelectTrigger>
            <SelectValue placeholder="Affecter une équipe" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {teams.map((t) => (
                <SelectItem key={t.id} value={t.id}>
                  {t.name}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1">
        <DateAndTimePicker />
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
