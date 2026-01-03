import {Marker, Polyline} from "react-leaflet";
import type {Course} from "@/types/geometry.ts";
import L from "leaflet";
import {renderToString} from "react-dom/server";
import {X} from "lucide-react";

interface CourseProps {
    coursePoints: Course
}

export default function CoursePolyline({ coursePoints } : CourseProps) {
    function getCrossIcon(color: string) {
        return L.divIcon({
            html: renderToString(<X size={24} color={color} />),
            className: '',
            iconSize: [24, 24],
            iconAnchor: [12, 12],
        });
    }

    return (
        <>
            <Marker position={coursePoints[0]} icon={getCrossIcon("blue")} />
            <Marker position={coursePoints[coursePoints.length - 1]} icon={getCrossIcon("red")} />
            <Polyline positions={coursePoints} pathOptions={{ color: "black" }} />
        </>
    )
}