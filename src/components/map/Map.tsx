import { MapContainer, Marker, Polyline, TileLayer, Polygon } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-geosearch/dist/geosearch.css";
import {useEffect, useState} from "react";
import type { LatLngBoundsExpression, LatLngTuple } from "leaflet";
import type {Course, Geometry } from "@/types/course";
import MapClickEvent from "./MapclickEvent";
import MapFlyTo from "./MapFlyTo";
import {X} from "lucide-react";
import {renderToString} from "react-dom/server";
import L from "leaflet";
import MapScreenshotButton from "@/components/map/MapScreenshotButton.tsx";

interface MapProps {
  newPosition: LatLngTuple | null;
  isDrawing: boolean;
  selectedPage: string;
  course: Course;
  setCourse: (course: Course) => void;
  polygon: Geometry;
  setPolygon: (polygon: Geometry) => void;
}

export default function Map({
  newPosition,
  isDrawing,
  course,
  setCourse,
  selectedPage,
  polygon,
  setPolygon
}: MapProps) {
  const [markerPosition, setMarkerPosition] = useState<LatLngTuple | null>(null);

  useEffect(() => {
    if (newPosition) {
      setMarkerPosition(newPosition);
    }
  }, [newPosition]);

  const maxBounds: LatLngBoundsExpression = [
    [48.511071957473185, 7.66312274969549],
    [48.64329300751539, 7.837764715486158],
  ];

  function getCrossIcon(color: string) {
    return L.divIcon({
      html: renderToString(<X size={24} color={color} strokeWidth={3} />),
      className: '',
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });
  }

  const handleMapClick = (position: LatLngTuple) => {
    if (!isDrawing) {
      setMarkerPosition(position);
    } else {
      if (selectedPage == 'course') {
        setCourse([...course, position]);
      }
      if (selectedPage == 'geometry') {
        console.log(polygon);
        setPolygon([...polygon, position]);
      }
    }
  };

  return (
    <MapContainer maxBounds={maxBounds} className="h-full w-full rounded-xl" center={[48.583726, 7.759735]} zoom={14}  maxZoom={22}
      scrollWheelZoom={true}
    >
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="http://localhost:8080/styles/basic-preview/{z}/{x}/{y}.png"  minZoom={12} maxZoom={22} maxNativeZoom={19}/>
      {markerPosition && <Marker position={markerPosition}/>}
      {course.length > 0 && course[0] && <Marker position={course[0]} icon={getCrossIcon('blue')} />}
      {course.length > 0 && course[course.length - 1] && <Marker position={course[course.length - 1]} icon={getCrossIcon('red')} />}
      <MapScreenshotButton/>
      <MapFlyTo newPosition={newPosition} />
      <MapClickEvent handleMapClick={handleMapClick} />
      {course.length > 0 && ( <Polyline pathOptions={{ color: "black" }} positions={course} /> )}
      {polygon.length > 0 && ( <Polygon pathOptions={{ color: "black" }} positions={polygon} /> )}
    </MapContainer>
  );
}
