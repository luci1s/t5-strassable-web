import { Button } from "@/components/ui/button";
import { type Parcours } from "./parcours";
import { Edit, Trash2, MapPinIcon } from "lucide-react";

// (optionnel) helper simple pour calculer la distance plus tard
function calculateDistanceKm(course: Parcours["course"]): number {
  // placeholder simple pour l’instant
  return Math.round(course.length * 2.6 * 10) / 10;
}

type Props = {
  parcours: Parcours;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onViewMap?: (id: string) => void;
};

export function ParcoursExpandedContent({
  parcours,
  onEdit,
  onDelete,
  onViewMap,
}: Props) {
  const distanceKm = calculateDistanceKm(parcours.course);

  return (
    <div className="w-full max-w-md mx-auto space-y-4">
      {/* Détails */}
      <div className="space-y-2">
        <p className="font-medium text-muted-foreground">DÉTAILS</p>

        <div className="space-y-1 text-sm">
          <p>
            🏃 <span className="font-medium">Vitesse rapide :</span>{" "}
            {parcours.vitesseRapide} km/h
          </p>
          <p>
            🚶 <span className="font-medium">Vitesse lente :</span>{" "}
            {parcours.vitesseLente} km/h
          </p>
          <p>
            📏 <span className="font-medium">Distance :</span> {distanceKm} km
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t">
        <Button
          variant="outline"
          onClick={() => onEdit?.(parcours.id)}
          className="flex items-center gap-2"
        >
          <Edit className="w-4 h-4" />
          Modifier
        </Button>

        <Button
          variant="destructive"
          onClick={() => onDelete?.(parcours.id)}
          className="flex items-center gap-2"
        >
          <Trash2 className="w-4 h-4" />
          Supprimer
        </Button>

        <Button
          onClick={() => onViewMap?.(parcours.id)}
          className="flex items-center gap-2"
        >
          <MapPinIcon className="w-4 h-4" />
          Voir
        </Button>
      </div>
    </div>
  );
}
