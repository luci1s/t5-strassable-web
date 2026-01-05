import { type Equipment } from "./equipement";
import { Button } from "@/components/ui/button";

import { Edit, MapPinIcon, Trash2 } from "lucide-react";

type Props = {
  equipment: Equipment;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onView?: (id: string) => void;
};

export function EquipmentExpandedContent({
  equipment,
  onEdit,
  onDelete,
  onView,
}: Props) {
  return (
    <div className="w-full max-w-sm sm:max-w-md mx-auto shadow-lg">
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <p className="font-medium text-muted-foreground">Retrait</p>
            <p>
              {equipment.dateRetrait?.toLocaleString("fr-FR", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              }) || "N/A"}
            </p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t">
          <Button
            variant="outline"
            onClick={() => onEdit?.(equipment.id)}
            className="flex items-center gap-2"
          >
            <Edit className="w-4 h-4" />
            Modifier
          </Button>
          <Button
            variant="destructive"
            onClick={() => onDelete?.(equipment.id)}
            className="flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            Supprimer
          </Button>
          <Button
            onClick={() => onView?.(equipment.id)}
            className="flex items-center gap-2"
          >
            <MapPinIcon className="w-4 h-4" />
            Voir
          </Button>
        </div>
      </div>
    </div>
  );
}
