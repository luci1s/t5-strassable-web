import {Marker} from "react-leaflet";
import L, {type LatLngTuple, type Marker as LeafletMarker} from "leaflet";
import type {InterestPoint} from "@/api";
import {renderToString} from "react-dom/server";
import {useMemo, useRef, useState } from "react";
import {Move} from "lucide-react";

interface InterestPointMarkerProps {
    point: InterestPoint,
    editedPoint: InterestPoint | null,
    setEditedPoint: (point: InterestPoint) => void,
    selectedPoint: InterestPoint | null
    handleSelectPoint: (point: InterestPoint) => void
    drawingMode: string | null,
}

export default function InterestPointMarker({ point, selectedPoint, handleSelectPoint, drawingMode, editedPoint, setEditedPoint } : InterestPointMarkerProps) {
    const [position, setPosition] = useState<LatLngTuple>([point.latitude, point.longitude])
    const markerRef = useRef<LeafletMarker>(null);
    const isEditable = drawingMode === 'editPoint' && point.id === editedPoint?.id;

    const eventHandlers = useMemo(
        () => ({
            click: () => {
                handleSelectPoint(point);
            },
            dragend() {
                const marker = markerRef.current
                console.log(editedPoint);
                if (marker != null && editedPoint) {
                    setEditedPoint({...editedPoint, latitude: marker.getLatLng().lat, longitude: marker.getLatLng().lng});
                    setPosition([marker.getLatLng().lat, marker.getLatLng().lng]);
                }
            }
        }),
        [editedPoint, handleSelectPoint, point, setEditedPoint],
    );

    const arePointsEqual = (p1: InterestPoint, p2: InterestPoint | null): boolean => {
        if (!p2) return false;
        const tolerance = 0.000001;
        return Math.abs(p1.latitude - p2.latitude) < tolerance &&
            Math.abs(p1.longitude - p2.longitude) < tolerance;
    }

    const getPointIcon = () => {
        return L.divIcon({
            html: renderToString(
                <div className="relative flex flex-col items-center">
                    <div className="relative flex items-center justify-center z-10">
                        <span className={`h-6 w-6 rounded-full shadow-lg border-2 border-white ${arePointsEqual(point, selectedPoint) ? 'bg-red-500' : 'bg-gray-500'}`} />
                        <span className={`absolute -bottom-1 h-2 w-2 rotate-45 ${arePointsEqual(point, selectedPoint) ? 'bg-red-500' : 'bg-gray-500'}`} />
                    </div>
                    {isEditable && (
                        <div className="-mt-2 relative z-0">
                            <Move className="h-6 w-6 text-blue-600 drop-shadow-md" strokeWidth={2.5} />
                        </div>
                    )}
                </div>
            ),
            className: "",
            iconSize: [32, isEditable ? 42 : 28],
            iconAnchor: [16, isEditable ? 28 : 24],
        });
    }

    return (
        <Marker
            ref={markerRef}
            draggable={isEditable}
            key={point.id}
            position={position}
            icon={getPointIcon()}
            eventHandlers={eventHandlers}
        />
    )
}