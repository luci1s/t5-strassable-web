import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { GetAllPointsToSecureResponse as PointToSecure } from "@/api";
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

export default function PointList({
  pointList,
  selectedPoint,
  setSelectedPoint,
  setEditedPoint,
  setDrawingMode,
  projectId,
}: {
  pointList: PointToSecure[];
  selectedPoint: PointToSecure | null;
  setSelectedPoint: (p: PointToSecure | null) => void;
  setEditedPoint: (p: PointToSecure | null) => void;
  setDrawingMode: (m: string) => void;
  projectId: string;
}) {
  const queryClient = useQueryClient();
  const [openId, setOpenId] = useState<string | null>(null);

  const deleteMutation = useMutation({
    mutationFn: () =>
      api.pointToSecure.pointToSecureControllerRemoveV2(
        projectId,
        selectedPoint!.id
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["pointsToSecure", projectId],
      });
      setSelectedPoint(null);
    },
  });

  const selectPoint = (p: PointToSecure) => {
    setSelectedPoint(p);
    setOpenId(null);
  };

  const formatDate = (d?: string | null) =>
    d ? new Date(d).toLocaleString("fr-FR") : "-";

  const labelForList = (p: PointToSecure) => {
    const lat = p.point.latitude.toFixed(5);
    const lng = p.point.longitude.toFixed(5);
    return `${lat}, ${lng} ${p.isTreated ? "✅" : "⏳"}`;
  };

  return (
    <Card className="h-full flex flex-col border-0 shadow-xl p-0 gap-0">
      <CardTitle className="bg-black text-white text-center rounded-t-lg px-6 py-2">
        Points à sécuriser
      </CardTitle>

      <CardContent className="flex-1 p-4 min-h-0">
        <ScrollArea className="h-full">
          <div className="flex flex-col gap-2 pr-2">
            {pointList.map((point) => {
              const isSelected = selectedPoint?.id === point.id;
              const isOpen = openId === point.id;

              return (
                <Collapsible
                  key={point.id}
                  open={isOpen}
                  onOpenChange={(open) => setOpenId(open ? point.id : null)}
                  className={`border rounded-lg ${
                    isSelected
                      ? "bg-blue-600 text-white"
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
                      {labelForList(point)}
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
                          <p className="text-xs">ID</p>
                          <p className="text-sm font-semibold">{point.id}</p>
                        </div>

                        <div>
                          <p className="text-xs">Coordonnées</p>
                          <p className="text-sm font-semibold">
                            {point.point.latitude}, {point.point.longitude}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs">Traité</p>
                          <p className="text-sm font-semibold">
                            {point.isTreated ? "Oui" : "Non"}
                          </p>
                        </div>

                        {point.comment && (
                          <div>
                            <p className="text-xs">Commentaire</p>
                            <p className="text-sm">{point.comment}</p>
                          </div>
                        )}

                        <div>
                          <p className="text-xs">Créé</p>
                          <p className="text-sm">{formatDate(point.createdAt)}</p>
                        </div>

                        <div>
                          <p className="text-xs">MAJ</p>
                          <p className="text-sm">{formatDate(point.updatedAt)}</p>
                        </div>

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
