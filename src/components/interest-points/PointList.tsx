import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { InterestPoint } from "@/api";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useState } from "react";
import { Collapsible } from "@/components/ui/collapsible";
import {
  CollapsibleContent,
  CollapsibleTrigger,
} from "@radix-ui/react-collapsible";
import { ChevronDown, ChevronUp, Pencil, Trash2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { equipmentTypeLabels } from "@/data/equipment";

export default function PointList({
  pointList,
  selectedPoint,
  setSelectedPoint,
  setEditedPoint,
  setDrawingMode,
  projectId,
}: {
  pointList: InterestPoint[];
  selectedPoint: InterestPoint | null;
  setSelectedPoint: (p: InterestPoint | null) => void;
  setEditedPoint: (p: InterestPoint | null) => void;
  setDrawingMode: (m: string) => void;
  projectId: string;
}) {
  const queryClient = useQueryClient();
  const [openId, setOpenId] = useState<string | null>(null);

  const deleteMutation = useMutation({
    mutationFn: () =>
      api.interestPoint.interestPointControllerRemoveV1(
        projectId,
        selectedPoint!.id
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["interestPoints", projectId],
      });
      setSelectedPoint(null);
    },
  });

  const selectPoint = (p: InterestPoint) => {
    setSelectedPoint(p);
    setOpenId(null);
  };

  const formatDate = (d?: string | null) =>
    d ? new Date(d).toLocaleString("fr-FR") : "-";

  return (
    <Card className="h-full flex flex-col border-0 shadow-xl p-0 gap-0">
      <CardTitle className="bg-black text-white text-center rounded-t-lg px-6 py-2">
        Points d&apos;intérêt
      </CardTitle>

      <CardContent className="flex-1 p-4 min-h-0">
        <ScrollArea className="h-full">
          <div className="flex flex-col gap-2 pr-2">
            {pointList.map((point) => {
              const isSelected = selectedPoint?.id === point.id;
              const isOpen = openId === point.id;

              const label =
                equipmentTypeLabels[point.securityElementType] ??
                point.securityElementType;

              return (
                /*  TODO: à revoir
                N'a pas l'air clean comme code + crée des prblm d'affichage avec les couleurs et le hover 
                 */
                <Collapsible
                  key={point.id}
                  open={isOpen}
                  onOpenChange={(open) => setOpenId(open ? point.id : null)}
                  className={`border rounded-lg ${
                    isSelected
                      ? "bg-blue-600 text-white hover"
                      : "bg-white hover:bg-blue-50"
                  }`}
                >
                  <div className="flex items-center">
                    <Button
                      className={`flex-1 border-0 justify-start ${
                        isSelected
                          ? "bg-blue-600 text-white hover:bg-blue-700"
                          : "bg-transparent text-gray-700 hover:bg-gray-50 hover:cursor-pointer"
                      }`}
                      onClick={() => selectPoint(point)}
                    >
                      {point.title}
                    </Button>

                    {isSelected && (
                      <CollapsibleTrigger asChild>
                        <Button
                          variant="ghost"
                          className="px-4 hover:bg-blue-700 hover:cursor-pointer"
                        >
                          {isOpen ? (
                            <ChevronUp color="white" />
                          ) : (
                            <ChevronDown color="white" />
                          )}
                        </Button>
                      </CollapsibleTrigger>
                    )}
                  </div>

                  {isSelected && (
                    <CollapsibleContent>
                      <div className="p-4 bg-gray-50 text-gray-700 border-t flex flex-col gap-3">
                        <div>
                          <p className="text-xs">Type</p>
                          <p className="text-sm font-semibold">{label}</p>
                        </div>

                        <div>
                          <p className="text-xs">Quantité</p>
                          <p className="text-sm font-semibold">
                            {point.securityElementCount}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs">Pose</p>
                          <p className="text-sm">{formatDate(point.setAt)}</p>
                        </div>

                        <div>
                          <p className="text-xs">Dépose</p>
                          <p className="text-sm">{formatDate(point.unsetAt)}</p>
                        </div>

                        {point.comment && (
                          <div>
                            <p className="text-xs">Commentaire</p>
                            <p className="text-sm">{point.comment}</p>
                          </div>
                        )}

                        <div className="flex gap-2 mt-2">
                          <Button
                            className="w-1/2 hover:cursor-pointer"
                            variant="destructive"
                            onClick={() => deleteMutation.mutate()}
                          >
                            <Trash2 /> Supprimer
                          </Button>

                          <Button
                            className="w-1/2 hover:cursor-pointer"
                            onClick={() => {
                              setEditedPoint(point);
                              setDrawingMode("editPoint");
                            }}
                          >
                            <Pencil /> Modifier
                          </Button>
                        </div>
                      </div>
                    </CollapsibleContent>
                  )}
                </Collapsible>
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
