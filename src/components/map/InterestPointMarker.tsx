import {Marker} from "react-leaflet";
import type {InterestPoint} from "@/api";
import L from "leaflet";
import {renderToString} from "react-dom/server";

interface InterestPointMarkerProps {
    point: InterestPoint
    selectedPoint: InterestPoint | null
    handleSelectPoint: (point: InterestPoint) => void
}

export default function InterestPointMarker({ point, selectedPoint, handleSelectPoint } : InterestPointMarkerProps) {
    const arePointsEqual = (p1: InterestPoint, p2: InterestPoint | null): boolean => {
        if (!p2) return false;
        const tolerance = 0.000001;
        return Math.abs(p1.latitude - p2.latitude) < tolerance &&
            Math.abs(p1.longitude - p2.longitude) < tolerance;
    }

    const getPointIcon = (point: InterestPoint) => {
        return L.divIcon({
            html: renderToString(
                <div className="relative flex items-center justify-center">
                    <span className={`h-6 w-6 rounded-full  shadow-lg border-2 border-white ${arePointsEqual(point, selectedPoint) ? 'bg-red-500' : 'bg-gray-500'}`} />
                    <span className={`absolute -bottom-1 h-2 w-2 rotate-45  ${arePointsEqual(point, selectedPoint) ? 'bg-red-500' : 'bg-gray-500'}`} />
                </div>
            ),
            className: "",
            iconSize: [24, 24],
            iconAnchor: [12, 20],
        });
    }

    return (
        <Marker
            key={point.id}
            position={[point.latitude, point.longitude]}
            icon={getPointIcon(point)}
            eventHandlers={{ click: () => { handleSelectPoint(point); }}}
        />
    )
}