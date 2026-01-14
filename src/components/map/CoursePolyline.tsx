import {Marker, Polyline} from "react-leaflet";
import type {Course} from "@/types/geometry.ts";
import L from "leaflet";
import {renderToString} from "react-dom/server";
import {X} from "lucide-react";
import { useRef, useEffect } from "react";

interface CourseProps {
    coursePoints: Course;
    isSelected?: boolean;
    onSelect?: () => void;
    geometryId?: string;
}

export function getCrossIcon(color: string) {
    return L.divIcon({
        html: renderToString(<X size={24} color={color} />),
        className: '',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
    });
}

export default function CoursePolyline({ coursePoints, isSelected = false, onSelect } : CourseProps) {
    const color = isSelected ? "red" : "black";
    const polylineRef = useRef<any>(null);
    
    useEffect(() => {
        if (polylineRef.current && onSelect) {
            const layer = polylineRef.current;
            layer.on('click', onSelect);
            
            return () => {
                layer.off('click', onSelect);
            };
        }
    }, [onSelect]);
    
    return (
        <>
            <Marker position={coursePoints[0]} icon={getCrossIcon("blue")} />
            <Marker position={coursePoints[coursePoints.length - 1]} icon={getCrossIcon("red")} />
            <Polyline 
                ref={polylineRef}
                positions={coursePoints} 
                pathOptions={{ 
                    color, 
                    weight: isSelected ? 4 : 2,
                    bubblingMouseEvents: false
                }} 
            />
        </>
    )
}