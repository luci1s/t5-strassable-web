import { useEffect, useState } from "react";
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
import { DateAndTimePicker } from "../DateAndTimePicker";

import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";

import type { UpdateSafetyEquipmentDto } from "@/api";

type UiEquipment = {
  id: string;
  safetyEquipmentTypeLengthId: string;
  createdAt: Date;
  updatedAt: Date;
  points: Array<{ latitude: number; longitude: number; rank: number }>;
  count: number;
};

type TypeOption = { id: string; label: string };

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;

  projectId: string;
  equipment: UiEquipment | null;

  typeOptions: TypeOption[];
  onSaved: () => void;
};

type FormState = {
  safetyEquipmentTypeLengthId: string;
  setAt: Date;
  unsetAt: Date;
};

export function EquipmentEditSheet({
  open,
  onOpenChange,
  projectId,
  equipment,
  typeOptions,
  onSaved,
}: Props) {
  const [form, setForm] = useState<FormState | null>(null);

  useEffect(() => {
    if (!equipment) {
      setForm(null);
      return;
    }

    // IMPORTANT: list endpoint ne donne pas setAt/unsetAt, donc on init best-effort
    setForm({
      safetyEquipmentTypeLengthId: equipment.safetyEquipmentTypeLengthId,
      setAt: equipment.createdAt,
      unsetAt: equipment.updatedAt,
    });
  }, [equipment]);

  const updateMutation = useMutation({
    mutationFn: async () => {
      if (!equipment || !form) return;

      const dto: UpdateSafetyEquipmentDto = {
        safetyEquipmentTypeLengthId: form.safetyEquipmentTypeLengthId,
        setAt: form.setAt.toISOString(),
        unsetAt: form.unsetAt.toISOString(),
        points: equipment.points.map((p) => ({
          latitude: p.latitude,
          longitude: p.longitude,
          rank: p.rank,
        })),
      };

      return api.safetyEquipment.safetyEquipmentControllerUpdateV2(
        projectId,
        equipment.id,
        dto
      );
    },
    onSuccess: () => {
      onSaved();
      onOpenChange(false);
    },
  });

  if (!equipment || !form) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Modifier l'équipement</SheetTitle>
        </SheetHeader>

        <div className="grid flex-1 auto-rows-min gap-6 px-4">
          <div className="grid gap-3">
            <Label>Type</Label>
            <Select
              value={form.safetyEquipmentTypeLengthId}
              onValueChange={(value) =>
                setForm({ ...form, safetyEquipmentTypeLengthId: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Type d'équipement" />
              </SelectTrigger>
              <SelectContent>
                {typeOptions.map((opt) => (
                  <SelectItem key={opt.id} value={opt.id}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-3">
            <Label>Nombre d'équipements</Label>
            <div className="text-sm">{equipment.count} unités</div>
          </div>

          <div className="grid gap-3">
            <Label>Date de pose (setAt)</Label>
            <DateAndTimePicker
              value={form.setAt}
              onChange={(date) => date && setForm({ ...form, setAt: date })}
              dateLabel="Date"
              timeLabel="Heure"
              placeholder="Choisir la date"
              showSeconds={false}
            />
          </div>

          <div className="grid gap-3">
            <Label>Date de retrait (unsetAt)</Label>
            <DateAndTimePicker
              value={form.unsetAt}
              onChange={(date) => date && setForm({ ...form, unsetAt: date })}
              dateLabel="Date"
              timeLabel="Heure"
              placeholder="Choisir la date"
              showSeconds={false}
            />
          </div>
        </div>

        <SheetFooter>
          <Button
            disabled={updateMutation.isPending}
            onClick={() => updateMutation.mutate()}
          >
            Sauvegarder
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
