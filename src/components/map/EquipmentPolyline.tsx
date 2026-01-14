// src/components/map/EquipmentPolyline.tsx
import { Polyline } from "react-leaflet";
import type { LatLngTuple } from "leaflet";
import type { PolylineEquipment } from "@/types/geometry.ts";
import { useRef, useEffect } from "react";

interface EquipmentPolylineProps {
    positions: PolylineEquipment;
    barLength?: number; // Longueur des barres perpendiculaires en mètres
    isSelected?: boolean;
    onSelect?: () => void;
}

export default function EquipmentPolyline({
  positions,
  barLength = 3,
  isSelected = false,
  onSelect,
}: EquipmentPolylineProps) {
    if (positions.length < 2) return null;

    const start = positions[0];
    const end = positions[positions.length - 1];
    const color = isSelected ? "red" : "#1767d0";
    const weight = isSelected ? 5 : 3;
    
    const mainPolylineRef = useRef<any>(null);
    const startBarRef = useRef<any>(null);
    const endBarRef = useRef<any>(null);

    useEffect(() => {
        const refs = [mainPolylineRef, startBarRef, endBarRef];
        refs.forEach(ref => {
            if (ref.current && onSelect) {
                const layer = ref.current;
                layer.on('click', onSelect);
                
                return () => {
                    layer.off('click', onSelect);
                };
            }
        });
    }, [onSelect]);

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
            <Polyline 
                ref={mainPolylineRef}
                positions={positions} 
                pathOptions={{ color, weight, bubblingMouseEvents: false }} 
            />

            {/* Barre perpendiculaire au début */}
            <Polyline 
                ref={startBarRef}
                positions={startBar} 
                pathOptions={{ color, weight, bubblingMouseEvents: false }} 
            />

            {/* Barre perpendiculaire à la fin */}
            <Polyline 
                ref={endBarRef}
                positions={endBar} 
                pathOptions={{ color, weight, bubblingMouseEvents: false }} 
            />
        </>
    );
}
