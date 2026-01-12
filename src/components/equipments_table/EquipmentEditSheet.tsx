import type { Equipment, EquipmentType } from "./equipement";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect, useState } from "react";
import { DateAndTimePicker } from "../DateAndTimePicker";
import { SelectEquipe } from "../SelectEquipe";
import { Badge } from "../ui/badge";
import { Plus } from "lucide-react";
import { CreateTeamDialog } from "../teamSelect/CreateTeamDialog";
import type { Team } from "../teamSelect/mockmembers";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  equipment: Equipment | null;
  onSave: (updated: Equipment) => void;
};

export function EquipmentEditSheet({
  open,
  onOpenChange,
  equipment,
  onSave,
}: Props) {
  const [form, setForm] = useState<Equipment | null>(null);

  // État pour les équipes créées dynamiquement
  const [teams, setTeams] = useState<Team[]>([]);
  const [createTeamDialogOpen, setCreateTeamDialogOpen] = useState(false);
  const [activeTeamType, setActiveTeamType] = useState<"pose" | "retrait">(
    "pose"
  );

  useEffect(() => {
    setForm(equipment);
  }, [equipment]);

  const handleTeamCreated = (newTeam: Team) => {
    setTeams([...teams, newTeam]);

    // Auto-sélectionne la nouvelle équipe dans le bon Select
    if (form) {
      if (activeTeamType === "pose") {
        setForm({ ...form, equipePose: newTeam.id });
      } else {
        setForm({ ...form, equipeRetrait: newTeam.id });
      }
    }
  };

  const openCreateTeamDialog = (type: "pose" | "retrait") => {
    setActiveTeamType(type);
    setCreateTeamDialogOpen(true);
  };

  if (!form) return null;

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Modifier l'équipement</SheetTitle>
          </SheetHeader>
          <div className="grid flex-1 auto-rows-min gap-6 px-4">
            <div className="grid gap-3">
              <Label>Type</Label>
              <Select
                value={form.type}
                onValueChange={(value) =>
                  setForm({
                    ...form,
                    type: value as EquipmentType,
                  } as Equipment)
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gba">GBA</SelectItem>
                  <SelectItem value="bloc_beton">Bloc Béton</SelectItem>
                  <SelectItem value="vauban">Vauban</SelectItem>
                  <SelectItem value="heras">Heras</SelectItem>
                  <SelectItem value="obstacle">Obstacle</SelectItem>
                  <SelectItem value="engin_blocage">Engin Blocage</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-3">
              <Label>Nombre d'équipements</Label>
              <Badge>{form.nombreEquipement.toString()} unités</Badge>
            </div>
            <div className="grid gap-3">
              <Label>Date de pose</Label>
              <DateAndTimePicker
                value={form.datePose}
                onChange={(date) =>
                  date && setForm({ ...form, datePose: date })
                }
                dateLabel="Date"
                timeLabel="Heure"
                placeholder="Choisir la date"
                showSeconds={false}
              />
            </div>
            <div className="grid gap-3">
              <Label>Date de retrait</Label>
              <DateAndTimePicker
                value={form.dateRetrait}
                onChange={(date) =>
                  date && setForm({ ...form, dateRetrait: date })
                }
                dateLabel="Date"
                timeLabel="Heure"
                placeholder="Choisir la date"
                showSeconds={false}
              />
            </div>
            <div className="flex gap-3">
              <div className="grid gap-2 flex-1">
                <Label>Équipe - Pose</Label>
                <SelectEquipe
                  value={form.equipePose || ""}
                  onChange={(value) => setForm({ ...form, equipePose: value })}
                  teams={teams}
                />
                {/*  <Button
                  variant="outline"
                  size="sm"
                  className="w-fit"
                  type="button"
                  onClick={() => openCreateTeamDialog("pose")}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Nouvelle équipe
                </Button> */}
              </div>
              <div className="grid gap-2 flex-1">
                <Label>Équipe - Retrait</Label>
                <SelectEquipe
                  value={form.equipeRetrait || ""}
                  onChange={(value) =>
                    setForm({ ...form, equipeRetrait: value })
                  }
                  teams={teams}
                />

                {/* <Button
                  variant="outline"
                  size="sm"
                  className="w-fit"
                  type="button"
                  onClick={() => openCreateTeamDialog("retrait")}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Nouvelle équipe
                </Button> */}
              </div>
            </div>
          </div>
          <SheetFooter>
            <Button
              onClick={() => {
                onSave(form);
                onOpenChange(false);
              }}
            >
              Sauvegarder
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      <CreateTeamDialog
        open={createTeamDialogOpen}
        onOpenChange={setCreateTeamDialogOpen}
        onTeamCreated={handleTeamCreated}
      />
    </>
  );
}
