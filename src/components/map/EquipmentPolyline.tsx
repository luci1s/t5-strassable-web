// src/components/map/EquipmentPolyline.tsx
import { Polyline } from "react-leaflet";
import type { LatLngTuple } from "leaflet";
import type { PolylineEquipment } from "@/types/geometry.ts";

interface EquipmentPolylineProps {
    positions: PolylineEquipment;
    barLength?: number; // Longueur des barres perpendiculaires en mètres
}

export default function EquipmentPolyline({
  positions,
  barLength = 3,
}: EquipmentPolylineProps) {
    if (positions.length < 2) return null;

    const start = positions[0];
    const end = positions[positions.length - 1];

    // Conversion mètres → degrés (approximation)
    const metersPerDegree = 111320;
    const barLengthInDegrees = barLength / metersPerDegree;

    // Fonction pour calculer une barre perpendiculaire à un point donné
    const calculatePerpendicularBar = (point: LatLngTuple, nextPoint: LatLngTuple): [LatLngTuple, LatLngTuple] => {
        const dx = nextPoint[1] - point[1];
        const dy = nextPoint[0] - point[0];
        const length = Math.sqrt(dx * dx + dy * dy);

        const normDx = dx / length;
        const normDy = dy / length;

        const perpDx = -normDy;
        const perpDy = normDx;

        return [
            [
                point[0] - perpDy * barLengthInDegrees,
                point[1] - perpDx * barLengthInDegrees,
            ],
            [
                point[0] + perpDy * barLengthInDegrees,
                point[1] + perpDx * barLengthInDegrees,
            ],
        ];
    };

    // Barre au début (utilise le vecteur start → positions[1])
    const startBar = calculatePerpendicularBar(start, positions[1]);

    // Barre à la fin (utilise le vecteur positions[length-2] → end)
    const endBar = calculatePerpendicularBar(end, positions[positions.length - 2]);

    return (
        <>
            {/* Ligne principale */}
            <Polyline positions={positions} pathOptions={{ color: "#1767d0", weight: 3 }} />

            {/* Barre perpendiculaire au début */}
            <Polyline positions={startBar} pathOptions={{ color: "#1767d0", weight: 3 }} />

            {/* Barre perpendiculaire à la fin */}
            <Polyline positions={endBar} pathOptions={{ color: "#1767d0", weight: 3 }} />
        </>
    );
}
