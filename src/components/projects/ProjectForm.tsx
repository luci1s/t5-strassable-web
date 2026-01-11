import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DateAndTimePicker } from "@/components/DateAndTimePicker";

type ProjectFormProps = {
  mode: "create" | "edit";
  initialName?: string;
  initialDate?: Date;
  teams: { id: string; name: string }[];
  onCancel: () => void;
  onSubmit: (data: { name: string; date: Date; teamIds: string[] }) => void;
};

export function ProjectForm({
  mode,
  initialName = "",
  initialDate,
  teams,
  onCancel,
  onSubmit,
}: ProjectFormProps) {
  const [name, setName] = useState(initialName);
  const [date, setDate] = useState<Date | undefined>(initialDate);
  const [teamIds, setTeamIds] = useState<string[]>([]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    console.log("Submitting infos:", { name, date, teamIds });
    if (!date) return;

    onSubmit({
      name,
      date,
      teamIds,
    });
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      {/* Nom du projet */}
      <div className="space-y-1">
        <label className="text-sm font-medium">Nom du projet</label>
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          minLength={3}
        />
      </div>

      {/* Date & heure */}
      <div className="space-y-1">
        <DateAndTimePicker
          value={date}
          onChange={setDate}
          dateLabel="Date"
          timeLabel="Heure"
          placeholder="Choisir la date"
          showSeconds={false}
        />
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Annuler
        </Button>
        <Button type="submit" disabled={!date || name.length < 3}>
          {mode === "create" ? "Créer" : "Enregistrer"}
        </Button>
      </div>
    </form>
  );
}
