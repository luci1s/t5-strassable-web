import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CreateInterestPointDto, SecurityElementType } from "@/api";
import { api } from "@/lib/api";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { equipmentTypeLabels, EquipmentType } from "@/data/equipment";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { LatLngTuple } from "leaflet";

export default function PointCreationForm({
  latitude,
  longitude,
  setNewPointPosition,
  setDrawingMode,
  projectId,
}: {
  latitude: number;
  longitude: number;
  setNewPointPosition: (p: LatLngTuple | null) => void;
  setDrawingMode: (mode: string | null) => void;
  projectId: string;
}) {
  const queryClient = useQueryClient();
  const [securityElementType, setSecurityElementType] =
    useState<EquipmentType | "">("");
  const formRef = useRef<HTMLFormElement>(null);

  const createPointMutation = useMutation({
    mutationFn: (dto: CreateInterestPointDto) =>
      api.interestPoint.interestPointControllerCreateV1(projectId, dto),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["interestPoints", projectId],
      });

      formRef.current?.reset();
      setSecurityElementType("");
      setNewPointPosition(null);
      setDrawingMode(null);
    },
  });

  const handleCancel = () => {
    setNewPointPosition(null);
    setDrawingMode(null);
  };

  const buildDateTime = (dateStr: string | null, timeStr: string | null) => {
    if (!dateStr || !timeStr) return undefined;
    return new Date(`${dateStr}T${timeStr}`);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!securityElementType) return;

    const form = new FormData(e.currentTarget);

    const dto: CreateInterestPointDto = {
      title: form.get("title") as string,
      securityElementType: securityElementType, // ENUM PRISMA DIRECT
      securityElementCount: Number(form.get("securityElementCount") || 0),
      comment: (form.get("comment") as string) || undefined,
      latitude,
      longitude,

      setAt: buildDateTime(
        form.get("installDate") as string,
        form.get("installTime") as string
      ),

      unsetAt: buildDateTime(
        form.get("removalDate") as string,
        form.get("removalTime") as string
      ),
    };

    createPointMutation.mutate(dto);
  };

  return (
    <Card className="flex flex-col gap-2 py-4 shadow-xl border-0">
      <CardTitle className="bg-black text-white px-6 py-2 rounded-t-lg font-semibold text-lg text-center">
        Création d&apos;un point d&apos;intérêt
      </CardTitle>

      <CardContent className="px-4 py-1">
        <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className='flex flex-col gap-1'>
            <Label>Titre</Label>
            <Input name="title" required />
          </div>

          <div className='flex flex-col gap-1'>
            <Label>Type d&apos;élément de sécurité</Label>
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
            <Label>Nombre d&apos;éléments</Label>
            <Input name="securityElementCount" type="number" min={1} required />
          </div>

          <div className='flex flex-col gap-1'>
            <Label>Pose prévue</Label>
            <div className="flex gap-2">
              <Input name="installDate" type="date" className="w-1/2" />
              <Input name="installTime" type="time" className="w-1/2" />
            </div>
          </div>

          <div className='flex flex-col gap-1'>
            <Label>Dépose prévue</Label>
            <div className="flex gap-2">
              <Input name="removalDate" type="date" className="w-1/2" />
              <Input name="removalTime" type="time" className="w-1/2" />
            </div>
          </div>

          <div className='flex flex-col gap-1'>
            <Label>Commentaire</Label>
            <Input name="comment" />
          </div>

          <div className="flex gap-2">
            <Button type="button" className="w-1/2 cursor-pointer bg-gray-500 hover:bg-gray-600" onClick={handleCancel}>
              Annuler
            </Button>
            <Button className="w-1/2 cursor-pointer" type="submit">
              Créer
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
