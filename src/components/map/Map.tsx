import {MapContainer, Marker, Polyline, Rectangle, Polygon, TileLayer} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-geosearch/dist/geosearch.css";
import {useEffect, useState} from "react";
import type { LatLngBoundsExpression, LatLngTuple } from "leaflet";
import type {Course, Area, Geometry} from "@/types/geometry";
import MapClickEvent from "./MapclickEvent";
import MapFlyTo from "./MapFlyTo";
import {X} from "lucide-react";
import {renderToString} from "react-dom/server";
import L from "leaflet";
import MapScreenshotButton from "@/components/MapScreenshotButton.tsx";
import DrawingBar from "@/components/map/drawing-bar/DrawingBar.tsx";
import type {InterestPoint} from "@/api";

interface MapProps {
  newPosition: LatLngTuple | null;
  drawingMode: string | null;
  selectedMode: string | null;
  course: Course;
  setCourse: (course: Course) => void;
  area: Area;
  setArea: (area: Area) => void;
  pointList: InterestPoint[];
  undoStack: Geometry[];
  setUndoStack: (undoStack: Geometry[]) => void;
  redoStack: Geometry[];
  setRedoStack: (redoStack: Geometry[]) => void;
  handleCancel: () => void;
  handleValidate: () => void;
  handleFinish: () => void;
  deleteGeometry: () => void;
  selectedPoint: InterestPoint | null;
  setSelectedPoint: (point: InterestPoint | null) => void;
  newPointPosition: LatLngTuple | null;
  setNewPointPosition: (point: LatLngTuple) => void;
  editedPoint: InterestPoint | null;
  setDrawingMode: (mode: string | null) => void;
}

export default function Map({
  newPosition,
  drawingMode, selectedMode,
  course, setCourse,
  area, setArea,
  pointList,
  selectedPoint, setSelectedPoint,
  undoStack, setUndoStack,
  redoStack, setRedoStack,
  handleCancel, handleValidate, handleFinish,
  deleteGeometry,
  newPointPosition, setNewPointPosition,
  editedPoint,
  setDrawingMode
}: MapProps) {
  const [markerPosition, setMarkerPosition] = useState<LatLngTuple | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  console.log(selectedMode);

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

  const arePointsEqual = (p1: InterestPoint, p2: InterestPoint | null): boolean => {
    if (!p2) return false;
    const tolerance = 0.000001;
    return Math.abs(p1.latitude - p2.latitude) < tolerance &&
        Math.abs(p1.longitude - p2.longitude) < tolerance;
  }

  const getPointIcon = (point: InterestPoint) => {
    // console.log(point);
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

  const getNewPointIcon = () => {
    return L.divIcon({
      html: renderToString(
          <div className="relative flex items-center justify-center animate-pulse">
            <span className="absolute h-8 w-8 rounded-full bg-blue-500 opacity-75 animate-ping" />
            <span className="relative h-6 w-6 rounded-full bg-blue-600 shadow-lg border-2 border-white flex items-center justify-center">
          <span className="h-2 w-2 rounded-full bg-white" />
        </span>
            <span className="absolute -bottom-1 h-2 w-2 rotate-45 bg-blue-600" />
          </div>
      ),
      className: "",
      iconSize: [32, 32],
      iconAnchor: [16, 24],
    });
  };


  const handleMapClick = (position: LatLngTuple) => {
    if (drawingMode) {
      if (drawingMode == 'course') {
        addPointToGeometry(course, setCourse, position);
      }
      if (drawingMode == 'area') {
        addPointToGeometry(area, setArea, position);
      }
      if (drawingMode == 'createPoint') {
        addInterestPoint(position);
      }
    } else {
      setMarkerPosition(position);
    }
  };

  function addPointToGeometry(geometry: Geometry, setGeometry: (geometry: Geometry) => void, position: LatLngTuple) {
    if (isPositionInDrawBounds(position)) {
      setUndoStack([...undoStack, geometry]);
      setRedoStack([]);
      setGeometry([...geometry, position]);
    } else {
      setWarning("Hors zone");
      setTimeout(() => {
        setWarning(null);
      }, 2000);
    }
  }

  function addInterestPoint(position: LatLngTuple) {
    if (isPositionInDrawBounds(position)) {
      setSelectedPoint(null);
      setNewPointPosition(position);
    } else {
      setWarning("Hors zone");
      setTimeout(() => {
        setWarning(null);
      }, 2000);
    }
  }

  const handleUndo = () => {
    if (drawingMode == 'course') {
      undoAction(course, setCourse);
    }
    if (drawingMode == 'area') {
      undoAction(area, setArea);
    }
  }

  function undoAction (geometry: Geometry, setGeometry: (geometry: Geometry) => void) {
    setRedoStack([...redoStack, geometry]);
    const undoGeometry = undoStack.pop();
    if (undoGeometry) {
      setGeometry(undoGeometry);
    }
  }

  const handleRedo = () => {
    if (drawingMode == 'course') {
      redoAction(course, setCourse);
    }
    if (drawingMode == 'area') {
      redoAction(area, setArea);
    }
  }

  function redoAction(geometry: Geometry, setGeometry: (geometry: Geometry) => void){
    if (geometry) {
      setUndoStack([...undoStack, geometry]);
      const redoGeometry = redoStack.pop();
      if (redoGeometry) {
        setGeometry(redoGeometry);
      }
    }
  }

  const getCourseAndAreaBounds = (): LatLngBoundsExpression | null => {
    const allPoints = [...course, ...area];

    if (allPoints.length === 0) return null;

    let minLat = allPoints[0][0];
    let maxLat = allPoints[0][0];
    let minLng = allPoints[0][1];
    let maxLng = allPoints[0][1];

    allPoints.forEach((latlng) => {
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

  const handleSelectPoint = (point: InterestPoint) => {
    if (!newPointPosition && !editedPoint) {
      if (selectedPoint?.id === point.id) {
        setSelectedPoint(null);
      } else {
        setSelectedPoint(point);
        setDrawingMode('editPoint');
      }
    }
  }

  return (
    <MapContainer maxBounds={maxDisplayBounds} className="h-full w-full rounded-xl" center={[48.583726, 7.759735]} zoom={14}  maxZoom={22}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="http://localhost:8080/styles/basic-preview/{z}/{x}/{y}.png"
        minZoom={12} maxZoom={22} maxNativeZoom={19}
      />
      <MapScreenshotButton getCourseAndAreaBounds={getCourseAndAreaBounds} maxBounds={maxDisplayBounds}/>
      <MapFlyTo newPosition={newPosition} />
      <MapClickEvent handleMapClick={handleMapClick} />

      { markerPosition && <Marker position={markerPosition}/> }

      { drawingMode && <DrawingBar warning={warning} drawingMode={drawingMode} redoStack={redoStack} undoStack={undoStack} handleUndo={handleUndo} handleRedo={handleRedo} handleCancel={handleCancel} handleValidate={handleValidate}  deleteGeometry={deleteGeometry} handleFinish={handleFinish}/>}
      { drawingMode && <Rectangle bounds={maxDrawBounds} pathOptions={{ color: "gray", fillOpacity: 0, weight: 2 }} /> }

      { course.length > 0 && course[0] && <Marker position={course[0]} icon={getCrossIcon('blue')} /> }
      { course.length > 0 && course[course.length - 1] && <Marker position={course[course.length - 1]} icon={getCrossIcon('red')} /> }
      { course.length > 0 && ( <Polyline pathOptions={{ color: "black" }} positions={course} /> ) }

      { newPointPosition && <Marker position={newPointPosition} icon={getNewPointIcon()}/> }

      {
        pointList.length > 0 && pointList.map((point) => (
            <Marker key={point.id} position={[point.latitude, point.longitude]} icon={getPointIcon(point)} eventHandlers={{ click: () => { handleSelectPoint(point); }}}/>
        ))
      }
      { area.length > 0 && ( <Polygon pathOptions={{ color: "black" }} positions={area} /> ) }
    </MapContainer>
  );
}
