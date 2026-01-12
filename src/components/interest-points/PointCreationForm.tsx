import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CreatePointToSecureDto, PointType } from "@/api";
import { api } from "@/lib/api";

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
  const formRef = useRef<HTMLFormElement>(null);

  // si tu as une select plus tard pour choisir, tu la branches ici
  const [isTreated, setIsTreated] = useState<boolean>(false);

  const createPointMutation = useMutation({
    mutationFn: (dto: CreatePointToSecureDto) =>
      api.pointToSecure.pointToSecureControllerCreateV2(projectId, dto),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["pointsToSecure", projectId],
      });

      formRef.current?.reset();
      setNewPointPosition(null);
      setDrawingMode(null);
    },
  });

  const handleCancel = () => {
    setNewPointPosition(null);
    setDrawingMode(null);
  };

  const defaultPointType: PointType = "POINT_TO_SECURE" as PointType;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const dto: CreatePointToSecureDto = {
      point: {
        latitude,
        longitude,
      },
      comment: (form.get("comment") as string) || undefined,
      safetyEquipmentTypeId: (form.get("safetyEquipmentTypeId") as string) || undefined,
      isTreated,
    };

    createPointMutation.mutate(dto);
  };

  return (
    <Card className="flex flex-col gap-2 shadow-xl border-0 p-0">
      <CardTitle className="bg-black text-white text-center rounded-t-lg px-6 py-2">
        Création d&apos;un point à sécuriser
      </CardTitle>

      <CardContent className="px-4 py-1">
        <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <Label>Commentaire</Label>
            <Input name="comment" />
          </div>

          <div className="flex flex-col gap-1">
            <Label>Safety equipment type id (temp)</Label>
            <Input name="safetyEquipmentTypeId" placeholder="optionnel" />
          </div>

          <div className="flex flex-col gap-1">
            <Label>Traité</Label>
            <div className="flex gap-2">
              <Button
                type="button"
                variant={isTreated ? "default" : "outline"}
                onClick={() => setIsTreated(true)}
                className="w-1/2"
              >
                Oui
              </Button>
              <Button
                type="button"
                variant={!isTreated ? "default" : "outline"}
                onClick={() => setIsTreated(false)}
                className="w-1/2"
              >
                Non
              </Button>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant={"outline"} className="w-1/2 cursor-pointer" type="button" onClick={handleCancel}>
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
