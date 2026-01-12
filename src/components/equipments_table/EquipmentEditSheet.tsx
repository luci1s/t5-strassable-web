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
  actionId?: string; // ID de l'action SET / UNSET à associer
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
  const [teamId, setTeamId] = useState<string | null>(null);

  /** ---------- TEAMS ---------- */
  const { data: teamsRes } = useQuery({
    queryKey: ["teams", projectId],
    queryFn: () => api.team.teamControllerFindAllV2(projectId),
  });
  const teams: Team[] = teamsRes?.data ?? [];

  useEffect(() => {
    if (!equipment) {
      setForm(null);
      setTeamId(null);
      return;
    }

    setForm({
      safetyEquipmentTypeLengthId: equipment.safetyEquipmentTypeLengthId,
      setAt: equipment.createdAt,
      unsetAt: equipment.updatedAt,
    });
  }, [equipment]);

  const updateMutation = useMutation({
    mutationFn: async () => {
      if (!equipment || !form) return;

      /** 1️⃣ update équipement */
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

      await api.safetyEquipment.safetyEquipmentControllerUpdateV2(
        projectId,
        equipment.id,
        dto
      );

      /** 2️⃣ associer team à l'action (si sélectionnée) */
      if (teamId && equipment.actionId) {
        await api.action.actionControllerUpdateV2(
          projectId,
          equipment.id,
          equipment.actionId,
          { teamId }
        );
      }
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

          {/* TEAM */}
          <div className="grid gap-3">
            <Label>Équipe responsable</Label>
            <Select value={teamId ?? ""} onValueChange={setTeamId}>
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
              onChange={(date) => date && setForm({ ...form, setAt: date })}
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
