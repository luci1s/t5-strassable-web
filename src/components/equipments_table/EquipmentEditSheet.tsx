import type { Equipment, EquipmentType } from "./equipement";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect, useState } from "react";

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

  useEffect(() => {
    setForm(equipment);
  }, [equipment]);

  if (!form) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Modifier l’équipement</SheetTitle>
        </SheetHeader>

        <div className="grid flex-1 auto-rows-min gap-6 px-4">
          <div className="grid gap-3">
            <Label>Type</Label>
            <Select
              value={form.type}
              onValueChange={(value) =>
                setForm({ ...form, type: value as EquipmentType } as Equipment)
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
            <Label>Date de pose</Label>
            <Input
              value={form.datePose}
              onChange={(e) => setForm({ ...form, datePose: e.target.value })}
            />
          </div>
          <div className="grid gap-3">
            <Label>Date de retrait</Label>
            <Input
              value={form.dateRetrait}
              onChange={(e) =>
                setForm({ ...form, dateRetrait: e.target.value })
              }
            />
          </div>

          <div className="grid gap-3">
            <Label>Action</Label>
            <Select
              value={form.action}
              onValueChange={(value) =>
                setForm({ ...form, action: value as "pose" | "retrait" })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pose">Pose</SelectItem>
                <SelectItem value="retrait">Retrait</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-3">
            <Label>Équipe</Label>
            <Select
              value={form.equipe || ""}
              onValueChange={(value) => setForm({ ...form, equipe: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="equipe1">Équipe 1</SelectItem>
                <SelectItem value="equipe2">Équipe 2</SelectItem>
                <SelectItem value="equipe3">Équipe 3</SelectItem>
              </SelectContent>
            </Select>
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
  );
}
