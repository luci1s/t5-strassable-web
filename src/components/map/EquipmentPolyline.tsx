// src/components/map/EquipmentPolyline.tsx
import { Polyline } from "react-leaflet";
import type { LatLngTuple } from "leaflet";

interface EquipmentPolylineProps {
    positions: [LatLngTuple, LatLngTuple];
    barLength?: number; // Longueur des barres perpendiculaires en mètres
}

export default function EquipmentPolyline({
  positions,
  barLength = 3,
}: EquipmentPolylineProps) {
    const [start, end] = positions;

    // Calcul de l'angle de la ligne principale
    const dx = end[1] - start[1];
    const dy = end[0] - start[0];
    const length = Math.sqrt(dx * dx + dy * dy);

    // Vecteur normalisé de la ligne principale
    const normDx = dx / length;
    const normDy = dy / length;

    // Vecteur perpendiculaire (rotation de 90°)
    const perpDx = -normDy;
    const perpDy = normDx;

    // Conversion mètres → degrés (approximation)
    const metersPerDegree = 111320;
    const barLengthInDegrees = barLength / metersPerDegree;

    // Barre au début (start)
    const startBar: [LatLngTuple, LatLngTuple] = [
        [
            start[0] - perpDy * barLengthInDegrees,
            start[1] - perpDx * barLengthInDegrees,
        ],
        [
            start[0] + perpDy * barLengthInDegrees,
            start[1] + perpDx * barLengthInDegrees,
        ],
    ];

    // Barre à la fin (end)
    const endBar: [LatLngTuple, LatLngTuple] = [
        [
            end[0] - perpDy * barLengthInDegrees,
            end[1] - perpDx * barLengthInDegrees,
        ],
        [
            end[0] + perpDy * barLengthInDegrees,
            end[1] + perpDx * barLengthInDegrees,
        ],
    ];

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

