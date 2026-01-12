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

import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

import type { UpdateSafetyEquipmentDto, Team } from "@/api";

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

  setTeamId: string | null;
  unsetTeamId: string | null;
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

  /** ---------- TEAMS ---------- */
  const teamsQuery = useQuery({
    queryKey: ["teams", projectId],
    queryFn: async () => {
      const res = await api.team.teamControllerFindAllV2(projectId);
      return res.data as Team[];
    },
  });

  const teams: Team[] = teamsQuery.data ?? [];

  useEffect(() => {
    if (!equipment) {
      setForm(null);
      return;
    }

    setForm({
      safetyEquipmentTypeLengthId: equipment.safetyEquipmentTypeLengthId,
      setAt: equipment.createdAt,
      unsetAt: equipment.updatedAt,

      // pas dispo dans UiEquipment -> init à null
      setTeamId: null,
      unsetTeamId: null,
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

        ...(form.setTeamId ? { setTeamId: form.setTeamId } : {}),
        ...(form.unsetTeamId ? { unsetTeamId: form.unsetTeamId } : {}),
      };

      await api.safetyEquipment.safetyEquipmentControllerUpdateV2(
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
          <SheetTitle>Modifier l&apos;équipement</SheetTitle>
        </SheetHeader>

        <div className="grid flex-1 auto-rows-min gap-6 px-4">
          {/* TYPE */}
          <div className="grid gap-3">
            <Label>Type</Label>
            <Select
              value={form.safetyEquipmentTypeLengthId}
              onValueChange={(value) =>
                setForm((prev) =>
                  prev ? { ...prev, safetyEquipmentTypeLengthId: value } : prev
                )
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

          {/* TEAM SET */}
          <div className="grid gap-3">
            <Label>Équipe responsable (pose)</Label>
            <Select
              value={form.setTeamId ?? ""}
              onValueChange={(value) =>
                setForm((prev) => (prev ? { ...prev, setTeamId: value } : prev))
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner une équipe" />
              </SelectTrigger>
              <SelectContent>
                {teams.map((t) => (
                  <SelectItem key={t.id} value={t.id}>
                    {t.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* TEAM UNSET */}
          <div className="grid gap-3">
            <Label>Équipe responsable (retrait)</Label>
            <Select
              value={form.unsetTeamId ?? ""}
              onValueChange={(value) =>
                setForm((prev) =>
                  prev ? { ...prev, unsetTeamId: value } : prev
                )
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner une équipe" />
              </SelectTrigger>
              <SelectContent>
                {teams.map((t) => (
                  <SelectItem key={t.id} value={t.id}>
                    {t.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* COUNT */}
          <div className="grid gap-3">
            <Label>Nombre d&apos;équipements</Label>
            <div className="text-sm">{equipment.count} unités</div>
          </div>

          {/* SET */}
          <div className="grid gap-3">
            <Label>Date de pose (setAt)</Label>
            <DateAndTimePicker
              value={form.setAt}
              onChange={(date) =>
                date &&
                setForm((prev) => (prev ? { ...prev, setAt: date } : prev))
              }
              dateLabel="Date"
              timeLabel="Heure"
              placeholder="Choisir la date"
              showSeconds={false}
            />
          </div>

          {/* UNSET */}
          <div className="grid gap-3">
            <Label>Date de retrait (unsetAt)</Label>
            <DateAndTimePicker
              value={form.unsetAt}
              onChange={(date) =>
                date &&
                setForm((prev) => (prev ? { ...prev, unsetAt: date } : prev))
              }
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
