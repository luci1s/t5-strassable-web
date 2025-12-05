import {MapContainer, Marker, Polyline, Rectangle, Polygon, TileLayer} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-geosearch/dist/geosearch.css";
import {useEffect, useState} from "react";
import type { LatLngBoundsExpression, LatLngTuple } from "leaflet";
import type {Course, Area, Geometry} from "@/types/geometry";
import MapClickEvent from "./events/MapclickEvent.tsx";
import MapFlyTo from "./events/MapFlyTo.tsx";
import {X} from "lucide-react";
import {renderToString} from "react-dom/server";
import L from "leaflet";
import DrawingBar from "@/components/map/drawing-bar/DrawingBar.tsx";
import type {InterestPoint} from "@/api";
import InterestPointMarker from "@/components/map/InterestPointMarker.tsx";
import {useQuery} from "@tanstack/react-query";
import {api} from "@/lib/api.ts";
import MapScreenshotEvent from "@/components/map/events/MapScreenshotEvent.tsx";

interface MapProps {
  searchPosition: LatLngTuple | null;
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
  setEditedPoint: (point: InterestPoint | null) => void;
  projectId: string
}

export default function Map({
  searchPosition,
  drawingMode,
  course, setCourse,
  area, setArea,
  pointList,
  selectedPoint, setSelectedPoint,
  undoStack, setUndoStack,
  redoStack, setRedoStack,
  handleCancel, handleValidate, handleFinish,
  deleteGeometry,
  newPointPosition, setNewPointPosition,
  editedPoint, setEditedPoint, projectId
}: MapProps) {
  const [warning, setWarning] = useState<string | null>(null);

  // ---------------------------------------------------------
  // 1) Récupération du point en édition (déjà existant)
  // ---------------------------------------------------------
  const { data: editedPointData } = useQuery({
    queryKey: ['editedPoint', editedPoint?.id],
    queryFn: () => api.interestPoint.interestPointControllerFindOneV1(projectId, editedPoint!.id),
    enabled: editedPoint !== null
  });

  // ---------------------------------------------------------
  // 2) RÉCUPÉRATION DES GÉOMÉTRIES DU PROJET
  // ---------------------------------------------------------
  const getGeometriesQuery = useQuery({
    queryKey: ["geometries", projectId],
    queryFn: () => api.geometry.geometryControllerFindAllV1(projectId),
  });

  const geometries = getGeometriesQuery.data?.data ?? [];

  const areaGeometry = geometries.find((g: any) => g.type === "AREA");
  const routeGeometry = geometries.find((g: any) => g.type === "ROUTE");

  // ---------------------------------------------------------
  // 3) RÉCUPÉRATION DES POINTS DE LA ZONE (AREA)
  // ---------------------------------------------------------
  const getAreaPointsQuery = useQuery({
    queryKey: ["geometryPoints", projectId, areaGeometry?.id],
    queryFn: () =>
      api.point.pointControllerFindAllV1(projectId, areaGeometry!.id),
    enabled: !!areaGeometry,
  });

  // ---------------------------------------------------------
  // 4) RÉCUPÉRATION DES POINTS DU PARCOURS (ROUTE)
  // ---------------------------------------------------------
  const getRoutePointsQuery = useQuery({
    queryKey: ["geometryPoints", projectId, routeGeometry?.id],
    queryFn: () =>
      api.point.pointControllerFindAllV1(projectId, routeGeometry!.id),
    enabled: !!routeGeometry,
  });

  // ---------------------------------------------------------
  // 5) Conversion automatique vers setArea / setCourse
  // ---------------------------------------------------------
  useEffect(() => {
    if (!getAreaPointsQuery.data) return;
    const pts = [...getAreaPointsQuery.data.data]
      .sort((a, b) => a.rank - b.rank)
      .map((p) => [p.latitude, p.longitude] as LatLngTuple);

    setArea(pts);
  }, [getAreaPointsQuery.data]);

  useEffect(() => {
    if (!getRoutePointsQuery.data) return;
    const pts = [...getRoutePointsQuery.data.data]
      .sort((a, b) => a.rank - b.rank)
      .map((p) => [p.latitude, p.longitude] as LatLngTuple);

    setCourse(pts);
  }, [getRoutePointsQuery.data]);

  // ---------------------------------------------------------
  // 6) Limites d'affichage et dessin (inchangé)
  // ---------------------------------------------------------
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
      className: "",
      iconSize: [24, 24],
      iconAnchor: [12, 12],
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
        </div>,
      ),
      className: "",
      iconSize: [32, 32],
      iconAnchor: [16, 24],
    });
  };

  // ---------------------------------------------------------
  // 7) Logique de dessin existante (inchangée)
  // ---------------------------------------------------------
  const handleMapClick = (position: LatLngTuple) => {
    if (drawingMode) {
      if (drawingMode == "course") {
        addPointToGeometry(course, setCourse, position);
      }
      if (drawingMode == "area") {
        addPointToGeometry(area, setArea, position);
      }
      if (drawingMode == "createPoint") {
        addInterestPoint(position);
      }
    }
  };

  function addPointToGeometry(
    geometry: Geometry,
    setGeometry: (geometry: Geometry) => void,
    position: LatLngTuple,
  ) {
    if (isPositionInDrawBounds(position)) {
      setUndoStack([...undoStack, geometry]);
      setRedoStack([]);
      setGeometry([...geometry, position]);
    } else {
      setWarning("Hors zone");
      setTimeout(() => setWarning(null), 2000);
    }
  }

  function addInterestPoint(position: LatLngTuple) {
    if (isPositionInDrawBounds(position)) {
      setSelectedPoint(null);
      setNewPointPosition(position);
    } else {
      setWarning("Hors zone");
      setTimeout(() => setWarning(null), 2000);
    }
  }

  const handleUndo = () => {
    if (drawingMode == "course") {
      undoAction(course, setCourse);
    }
    if (drawingMode == "area") {
      undoAction(area, setArea);
    }
  };

  function undoAction(geometry: Geometry, setGeometry: (geometry: Geometry) => void) {
    setRedoStack([...redoStack, geometry]);
    const undoGeometry = undoStack.pop();
    if (undoGeometry) setGeometry(undoGeometry);
  }

  const handleRedo = () => {
    if (drawingMode == "course") {
      redoAction(course, setCourse);
    }
    if (drawingMode == "area") {
      redoAction(area, setArea);
    }
  };

  function redoAction(geometry: Geometry, setGeometry: (geometry: Geometry) => void) {
    if (!geometry) return;
    setUndoStack([...undoStack, geometry]);
    const redoGeometry = redoStack.pop();
    if (redoGeometry) setGeometry(redoGeometry);
  }

  function handleResetEditedPointPosition() {
    if (editedPoint && editedPointData?.data.latitude && editedPointData?.data.longitude) {
      setEditedPoint({
        ...editedPoint,
        latitude: editedPointData.data.latitude,
        longitude: editedPointData.data.longitude,
      });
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
      minLat = Math.min(minLat, latlng[0]);
      maxLat = Math.max(maxLat, latlng[0]);
      minLng = Math.min(minLng, latlng[1]);
      maxLng = Math.max(maxLng, latlng[1]);
    });

    return [
      [minLat, minLng],
      [maxLat, maxLng],
    ];
  };

  const handleSelectPoint = (point: InterestPoint) => {
    if (!newPointPosition && !editedPoint) {
      if (selectedPoint?.id === point.id) setSelectedPoint(null);
      else setSelectedPoint(point);
    }
  };

  // ---------------------------------------------------------
  // 8) Rendu (inchangé sauf zones alimentées par useQuery)
  // ---------------------------------------------------------
  return (
    <MapContainer
      maxBounds={maxDisplayBounds}
      className="h-full w-full rounded-xl"
      style={{ zIndex: 0 }}
      center={[48.583726, 7.759735]}
      zoom={14}
      maxZoom={22}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="http://localhost:8080/styles/basic-preview/{z}/{x}/{y}.png"
        minZoom={12}
        maxZoom={22}
        maxNativeZoom={19}
      />

      <MapScreenshotEvent getCourseAndAreaBounds={getCourseAndAreaBounds} />
      <MapFlyTo newPosition={searchPosition} />
      <MapClickEvent handleMapClick={handleMapClick} />

      {searchPosition && <Marker position={searchPosition} />}

      {drawingMode && (
        <DrawingBar
          warning={warning}
          drawingMode={drawingMode}
          redoStack={redoStack}
          undoStack={undoStack}
          handleUndo={handleUndo}
          handleRedo={handleRedo}
          handleCancel={handleCancel}
          handleValidate={handleValidate}
          handleFinish={handleFinish}
          deleteGeometry={deleteGeometry}
          handleResetEditedPointPosition={handleResetEditedPointPosition}
        />
      )}

      {drawingMode && (
        <Rectangle
          bounds={maxDrawBounds}
          pathOptions={{ color: "gray", fillOpacity: 0, weight: 2 }}
        />
      )}

      {/* COURSE */}
      {course.length > 0 && (
        <>
          <Marker position={course[0]} icon={getCrossIcon("blue")} />
          <Marker position={course[course.length - 1]} icon={getCrossIcon("red")} />
          <Polyline pathOptions={{ color: "black" }} positions={course} />
        </>
      )}

      {newPointPosition && (
        <Marker position={newPointPosition} icon={getNewPointIcon()} />
      )}

      {pointList.map((point) => (
        <InterestPointMarker
          key={point.id}
          point={point}
          selectedPoint={selectedPoint}
          handleSelectPoint={handleSelectPoint}
          drawingMode={drawingMode}
          editedPoint={editedPoint}
          setEditedPoint={setEditedPoint}
        />
      ))}

      {/* AREA */}
      {area.length > 0 && <Polygon pathOptions={{ color: "black" }} positions={area} />}
    </MapContainer>
  );
}
