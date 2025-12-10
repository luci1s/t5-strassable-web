import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { equipmentTypeLabels, EquipmentType } from "@/data/equipment";

import { Button } from "@/components/ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRef, useState } from "react";
import type {
  InterestPoint,
  UpdateInterestPointDto,
} from "@/api";

import { api } from "@/lib/api";

export default function PointUpdateForm({
  editedPoint,
  setEditedPoint,
  setDrawingMode,
  projectId,
}: {
  editedPoint: InterestPoint;
  setEditedPoint: (p: InterestPoint | null) => void;
  setDrawingMode: (m: string | null) => void;
  projectId: string;
}) {
  const queryClient = useQueryClient();

  const [securityElementType, setSecurityElementType] =
    useState<EquipmentType>(editedPoint.securityElementType as EquipmentType);

  const formRef = useRef<HTMLFormElement>(null);

  const updateMutation = useMutation({
    mutationFn: (dto: UpdateInterestPointDto) =>
      api.interestPoint.interestPointControllerUpdateV1(
        projectId,
        editedPoint.id,
        dto
      ),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["interestPoints", projectId],
      });
      setEditedPoint(null);
      setDrawingMode(null);
    },
  });

  const handleCancel = () => {
    setEditedPoint(null);
    setDrawingMode(null);
  };

  const parseDate = (v?: string | null) =>
    v ? new Date(v).toISOString().slice(0, 10) : "";

  const parseTime = (v?: string | null) =>
    v ? new Date(v).toISOString().slice(11, 16) : "";

  const buildDateTime = (dateStr: string | null, timeStr: string | null) => {
    if (!dateStr || !timeStr) return undefined;
    return new Date(`${dateStr}T${timeStr}`);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const dto: UpdateInterestPointDto = {
      title: form.get("title") as string,
      comment: (form.get("comment") as string) || undefined,
      securityElementType,
      securityElementCount: Number(form.get("securityElementCount") || 0),

      latitude: editedPoint.latitude,
      longitude: editedPoint.longitude,

      setAt: buildDateTime(
        form.get("installDate") as string,
        form.get("installTime") as string
      )?.toISOString(),

      unsetAt: buildDateTime(
        form.get("removalDate") as string,
        form.get("removalTime") as string
      )?.toISOString(),
    };

    updateMutation.mutate(dto);
  };

  return (
    <Card className="flex flex-col gap-2 py-4 shadow-xl border-0">
      <CardTitle className="bg-black text-white text-center rounded-t-lg px-6 py-2">
        Modifier un point d&apos;intérêt
      </CardTitle>

      <CardContent className="px-4 py-1">
        <form ref={formRef} className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className='flex flex-col gap-1'>
            <Label>Titre</Label>
            <Input name="title" defaultValue={editedPoint.title} required />
          </div>

          <div className='flex flex-col gap-1'>
            <Label>Type d&apos;élément</Label>
            <Select
              value={securityElementType}
              onValueChange={(v) => setSecurityElementType(v as EquipmentType)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Type" />
              </SelectTrigger>

              <SelectContent>
                {Object.entries(equipmentTypeLabels).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className='flex flex-col gap-1'>
            <Label>Quantité</Label>
            <Input
              name="securityElementCount"
              type="number"
              min={1}
              defaultValue={editedPoint.securityElementCount}
            />
          </div>

          <div className='flex flex-col gap-1'>
            <Label>Pose prévue</Label>
            <div className="flex gap-2">
              <Input
                name="installDate"
                type="date"
                defaultValue={parseDate(editedPoint.setAt)}
                className="w-1/2"
              />
              <Input
                name="installTime"
                type="time"
                defaultValue={parseTime(editedPoint.setAt)}
                className="w-1/2"
              />
            </div>
          </div>

          <div className='flex flex-col gap-1'>
            <Label>Dépose prévue</Label>
            <div className="flex gap-2">
              <Input
                name="removalDate"
                type="date"
                defaultValue={parseDate(editedPoint.unsetAt)}
                className="w-1/2"
              />
              <Input
                name="removalTime"
                type="time"
                defaultValue={parseTime(editedPoint.unsetAt)}
                className="w-1/2"
              />
            </div>
          </div>

          <div className='flex flex-col gap-1'>
            <Label>Commentaire</Label>
            <Input
              name="comment"
              defaultValue={editedPoint.comment ?? ""}
            />
          </div>

          <div className="flex gap-2">
            <Button type="button" className="w-1/2 bg-gray-500 hover:bg-gray-600 hover:cursor-pointer" onClick={handleCancel}>
              Annuler
            </Button>
            <Button type="submit" className="w-1/2 hover:cursor-pointer">
              Valider
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
