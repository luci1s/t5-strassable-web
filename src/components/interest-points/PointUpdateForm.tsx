import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRef, useState } from "react";
import type {
  GetAllPointsToSecureResponse as PointToSecure,
  PointType,
  UpdatePointToSecureDto,
} from "@/api";
import { api } from "@/lib/api";

export default function PointUpdateForm({
  editedPoint,
  setEditedPoint,
  setDrawingMode,
  projectId,
}: {
  editedPoint: PointToSecure;
  setEditedPoint: (p: PointToSecure | null) => void;
  setDrawingMode: (m: string | null) => void;
  projectId: string;
}) {
  const queryClient = useQueryClient();
  const formRef = useRef<HTMLFormElement>(null);

  const [isTreated, setIsTreated] = useState<boolean>(editedPoint.isTreated);

  const updateMutation = useMutation({
    mutationFn: (dto: UpdatePointToSecureDto) =>
      api.pointToSecure.pointToSecureControllerUpdateV2(
        projectId,
        editedPoint.id,
        dto
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["pointsToSecure", projectId],
      });
      setEditedPoint(null);
      setDrawingMode(null);
    },
  });

  const handleCancel = () => {
    setEditedPoint(null);
    setDrawingMode(null);
  };

  const defaultPointType: PointType = editedPoint.point.type;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    const dto: UpdatePointToSecureDto = {
      comment: (form.get("comment") as string) || undefined,
      safetyEquipmentTypeId: (form.get("safetyEquipmentTypeId") as string) || undefined,
      isTreated,

      // si tu ne veux pas permettre de bouger le point ici: enlève ce bloc point.
      point: {
        latitude: editedPoint.point.latitude,
        longitude: editedPoint.point.longitude,
      },
    };

    updateMutation.mutate(dto);
  };

  return (
    <Card className="flex flex-col p-0 shadow-xl border-0">
      <CardTitle className="bg-black text-white text-center rounded-t-lg px-6 py-2">
        Modifier un point à sécuriser
      </CardTitle>

      <CardContent className="px-4 py-1">
        <form ref={formRef} className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-1">
            <Label>Commentaire</Label>
            <Input name="comment" defaultValue={editedPoint.comment ?? ""} />
          </div>

          <div className="flex flex-col gap-1">
            <Label>Safety equipment type id (temp)</Label>
            <Input name="safetyEquipmentTypeId" defaultValue={editedPoint.safetyEquipmentTypeId ?? ""} />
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
            <Button variant={"outline"} type="button" className="w-1/2 hover:cursor-pointer" onClick={handleCancel}>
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
