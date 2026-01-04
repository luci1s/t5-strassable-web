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
import { DateAndTimePicker } from "../DateAndTimePicker";
import { SelectEquipe } from "../SelectEquipe";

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
            <Label>Nombre d'équipements</Label>
            <Input
              type="number"
              value={form.nombreEquipement.toString()}
              onChange={(e) =>
                setForm({
                  ...form,
                  nombreEquipement: parseInt(e.target.value) || 0,
                })
              }
            />
          </div>

          <div className="grid gap-3">
            <Label>Date de pose</Label>
            <DateAndTimePicker
              value={form.datePose}
              onChange={(date) => date && setForm({ ...form, datePose: date })}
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
            <div className="grid gap-3 flex-1">
              <Label>Équipe - Pose</Label>

              <SelectEquipe
                value={form.equipePose || ""}
                onChange={(value) => setForm({ ...form, equipePose: value })}
              />
            </div>

            <div className="grid gap-3 flex-1">
              <Label>Équipe - Retrait</Label>
              <SelectEquipe
                value={form.equipeRetrait || ""}
                onChange={(value) => setForm({ ...form, equipeRetrait: value })}
              />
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
  );
}
