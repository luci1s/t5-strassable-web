import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Edit, MapPin, MessageSquare } from "lucide-react";

import type { Point } from "./point";

type Props = {
  point: Point;
  onToggleStatus?: (id: string) => void;
  onEdit?: (id: string) => void;
  onView?: (id: string) => void;
};

export function PointsExpandedContent({
  point,
  onToggleStatus,
  onEdit,
  onView,
}: Props) {
  return (
    <div className="w-full max-w-lg mx-auto space-y-4">
      {/* Commentaire */}
      <div className="flex items-start gap-2">
        <MessageSquare className="w-4 h-4 mt-1 text-muted-foreground" />
        <p className="italic text-sm">
          {point.commentaire ? `"${point.commentaire}"` : "aucun commentaire"}
        </p>
      </div>

      {/* Équipement suggéré */}
      {point.typeEquipement && (
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium">Équipement suggéré :</p>
          <Badge>{point.typeEquipement}</Badge>
        </div>
      )}

      {/* Photos */}
      {point.photos?.length ? (
        <div className="flex gap-2 overflow-x-auto">
          {point.photos.map((photo, index) => (
            <div
              key={index}
              className="h-24 w-24 rounded-md bg-muted flex items-center justify-center text-xs text-muted-foreground"
            >
              Photo {index + 1}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">Aucune photo associée.</p>
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t">
        <Button
          onClick={() => onView?.(point.id)}
          className="flex items-center gap-2"
        >
          <MapPin className="w-4 h-4" />
          Voir
        </Button>

        <Button
          variant="outline"
          onClick={() => onEdit?.(point.id)}
          className="flex items-center gap-2"
        >
          <Edit className="w-4 h-4" />
          Modifier
        </Button>
      </div>
    </div>
  );
}
