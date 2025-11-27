import {MapContainer, Marker, Polyline, Rectangle, Polygon, TileLayer} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-geosearch/dist/geosearch.css";
import {useEffect, useState} from "react";
import type { LatLngBoundsExpression, LatLngTuple } from "leaflet";
import type { Course, Geometry } from "@/types/layers";
import MapClickEvent from "./MapclickEvent";
import MapFlyTo from "./MapFlyTo";
import {X} from "lucide-react";
import {renderToString} from "react-dom/server";
import L from "leaflet";
import MapScreenshotButton from "@/components/map/MapScreenshotButton.tsx";
import DrawingBar from "@/components/map/DrawingBar.tsx";

interface MapProps {
  newPosition: LatLngTuple | null;
  isDrawing: boolean;
  selectedMode: string;
  course: Course;
  setCourse: (course: Course) => void;
  polygon: Geometry;
  setPolygon: (polygon: Geometry) => void;
  undoStack: Course[];
  setUndoStack: (undoStack: Course[]) => void;
  redoStack: Course[];
  setRedoStack: (redoStack: Course[]) => void;
}

export default function Map({
  newPosition,
  isDrawing, selectedMode,
  course, setCourse,
  polygon, setPolygon,
  undoStack, setUndoStack,
  redoStack, setRedoStack
}: MapProps) {
  const [markerPosition, setMarkerPosition] = useState<LatLngTuple | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  useEffect(() => {
    if (newPosition) {
      setMarkerPosition(newPosition);
    }
  }, [newPosition]);

  const maxDisplayBounds: LatLngBoundsExpression = [
    [48.511071957473185, 7.66312274969549],
    [48.64329300751539, 7.837764715486158],
  ];

  const maxDrawBounds: LatLngBoundsExpression = [
    [48.52420807969109, 7.683563232421876],
    [48.61264887246965, 7.814369201660157],
  ];

  const isPositionInDrawBounds = (position: LatLngTuple): boolean => {
    const [[minLat, minLng], [maxLat, maxLng]] = maxDrawBounds;
    const [lat, lng] = position;

    return lat >= minLat && lat <= maxLat && lng >= minLng && lng <= maxLng;
  };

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
      if (selectedMode == 'parcours') {
          if (isPositionInDrawBounds(position)) {
            setUndoStack([...undoStack, course]);
            setRedoStack([]);
            const newCourse = [...course, position];
            setCourse(newCourse);
          } else {
              setWarning("Hors zone");
              setTimeout(() => {
                  setWarning(null);
              }, 2000);
          }
      }
      if (selectedMode == 'zone') {
        setPolygon([...polygon, position]);
      }
    }
  };

  const handleUndo = () => {
    console.log(redoStack.length);
    if (course) {
      setRedoStack([...redoStack, course]);
      const undoCourse = undoStack.pop();
      if (undoCourse) {
        setCourse(undoCourse);
      }
    }
  }

  const handleRedo = () => {
    console.log(redoStack.length);
    if (course) {
      setUndoStack([...undoStack, course]);
      const redoCourse = redoStack.pop();
      if (redoCourse) {
        setCourse(redoCourse);
      }
    }
  }

  const getCourseBounds = (): LatLngBoundsExpression | null => {
    if (course.length === 0) return null;

    let minLat = course[0][0];
    let maxLat = course[0][0];
    let minLng = course[0][1];
    let maxLng = course[0][1];

    course.forEach((latlng) => {
      if (latlng[0] < minLat) minLat = latlng[0];
      if (latlng[0] > maxLat) maxLat = latlng[0];
      if (latlng[1] < minLng) minLng = latlng[1];
      if (latlng[1] > maxLng) maxLng = latlng[1];
    });

    return [
      [minLat, minLng],
      [maxLat, maxLng],
    ];
  };

  return (
    <MapContainer maxBounds={maxDisplayBounds} className="h-full w-full rounded-xl" center={[48.583726, 7.759735]} zoom={14}  maxZoom={22}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="http://localhost:8080/styles/basic-preview/{z}/{x}/{y}.png"
        minZoom={12} maxZoom={22} maxNativeZoom={19}
      />
      <MapScreenshotButton getCourseBounds={getCourseBounds} maxBounds={maxDisplayBounds}/>
      <MapFlyTo newPosition={newPosition} />
      <MapClickEvent handleMapClick={handleMapClick} />

      { markerPosition && <Marker position={markerPosition}/> }

      { isDrawing && <DrawingBar warning={warning} selectedMode={selectedMode} redoStack={redoStack} undoStack={undoStack} handleUndo={handleUndo} handleRedo={handleRedo}/> }
      { isDrawing && <Rectangle bounds={maxDrawBounds} pathOptions={{ color: "gray", fillOpacity: 0, weight: 2 }} /> }

      { course.length > 0 && course[0] && <Marker position={course[0]} icon={getCrossIcon('blue')} /> }
      { course.length > 0 && course[course.length - 1] && <Marker position={course[course.length - 1]} icon={getCrossIcon('red')} /> }
      { course.length > 0 && ( <Polyline pathOptions={{ color: "black" }} positions={course} /> ) }

      { polygon.length > 0 && ( <Polygon pathOptions={{ color: "black" }} positions={polygon} /> ) }
    </MapContainer>
  );
}
