import { MapContainer, Marker, Polyline, Rectangle, Polygon, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-geosearch/dist/geosearch.css";
import { useEffect, useState } from "react";
import type { LatLngBoundsExpression, LatLngTuple } from "leaflet";
import type {Course, Area, Geometry, MultiPointGeometry} from "@/types/geometry";
import MapClickEvent from "./events/MapclickEvent.tsx";
import MapFlyTo from "./events/MapFlyTo.tsx";
import { X } from "lucide-react";
import { renderToString } from "react-dom/server";
import L from "leaflet";
import DrawingBar from "@/components/map/drawing-bar/DrawingBar.tsx";
import type { InterestPoint } from "@/api";
import InterestPointMarker from "@/components/map/InterestPointMarker.tsx";
import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api.ts";
import MapScreenshotEvent from "@/components/map/events/MapScreenshotEvent.tsx";
import EquipmentPolyline from "@/components/map/EquipmentPolyline.tsx";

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
  projectId: string;
  polylines: [LatLngTuple, LatLngTuple][];
  setPolylines: (polylines: [LatLngTuple, LatLngTuple][]) => void;
}

interface ApiGeometrySummary {
  id: string;
  type: "AREA" | "ROUTE";
}

interface ApiPoint {
  latitude: number;
  longitude: number;
  rank: number;
}

interface CreateGeometryPayload {
  type: "AREA" | "ROUTE";
  geometry: Geometry;
}

export default function Map({
  searchPosition,
  drawingMode,
  course,
  setCourse,
  area,
  setArea,
  pointList,
  selectedPoint,
  setSelectedPoint,
  undoStack,
  setUndoStack,
  redoStack,
  setRedoStack,
  handleCancel,
  handleValidate,
  handleFinish,
  deleteGeometry,
  newPointPosition,
  setNewPointPosition,
  editedPoint,
  setEditedPoint,
  projectId,
  polylines,
  setPolylines
}: MapProps) {
  const [warning, setWarning] = useState<string | null>(null);
  const [newPolylinePoint, setNewPolylinePoint] = useState<LatLngTuple | null>(null);

  const showWarning = (message: string) => {
    setWarning(message);
    setTimeout(() => setWarning(null), 2000);
  };

  /** =========================================
   *   GET 1 POINT POUR MODE "editPoint"
   * ========================================= */
  const { data: editedPointData } = useQuery({
    queryKey: ["editedPoint", editedPoint?.id],
    queryFn: () =>
      api.interestPoint.interestPointControllerFindOneV1(projectId, editedPoint!.id),
    enabled: editedPoint !== null,
  });

  /** =========================================
   *   GET GEOMETRY LIST
   * ========================================= */
  const { data: geometriesResponse } = useQuery({
    queryKey: ["geometries", projectId],
    queryFn: () => api.geometry.geometryControllerFindAllV1(projectId),
  });

  const geometries = (geometriesResponse?.data ?? []) as ApiGeometrySummary[];

  const areaGeometry = geometries.find((g) => g.type === "AREA") ?? null;
  const routeGeometry = geometries.find((g) => g.type === "ROUTE") ?? null;

  /** =========================================
   *   GET POINTS POUR AREA
   * ========================================= */
  const { data: areaPointsResponse } = useQuery({
    queryKey: ["geometryPoints", projectId, areaGeometry?.id],
    queryFn: () => api.point.pointControllerFindAllV1(projectId, areaGeometry!.id),
    enabled: !!areaGeometry,
  });

  useEffect(() => {
    if (!areaPointsResponse?.data) return;

    const pts = (areaPointsResponse.data as ApiPoint[])
      .sort((a, b) => a.rank - b.rank)
      .map((p) => [p.latitude, p.longitude] as LatLngTuple);

    setArea(pts);
  }, [areaPointsResponse, setArea]);

  /** =========================================
   *   GET POINTS POUR ROUTE
   * ========================================= */
  const { data: routePointsResponse } = useQuery({
    queryKey: ["geometryPoints", projectId, routeGeometry?.id],
    queryFn: () => api.point.pointControllerFindAllV1(projectId, routeGeometry!.id),
    enabled: !!routeGeometry,
  });

  useEffect(() => {
    if (!routePointsResponse?.data) return;

    const pts = (routePointsResponse.data as ApiPoint[])
      .sort((a, b) => a.rank - b.rank)
      .map((p) => [p.latitude, p.longitude] as LatLngTuple);

    setCourse(pts);
  }, [routePointsResponse, setCourse]);

  /** =========================================
   *  MUTATION → CREATE GEOMETRY
   * ========================================= */
  const createGeometryMutation = useMutation({
    mutationFn: async ({ type, geometry }: CreateGeometryPayload) => {
      const pointsDto = geometry.map(([lat, lng], index) => ({
        latitude: lat,
        longitude: lng,
        rank: index,
      }));

      return api.geometry.geometryControllerCreateV1(projectId, {
        type,
        points: pointsDto,
      });
    },
  });

  /** Bounds */
  const maxDisplayBounds: LatLngBoundsExpression = [
    [48.511071957473185, 7.66312274969549],
    [48.64329300751539, 7.837764715486158],
  ];

  const maxDrawBounds: LatLngBoundsExpression = [
    [48.52420807969109, 7.683563232421876],
    [48.61264887246965, 7.814369201660157],
  ];

  const isPositionInDrawBounds = ([lat, lng]: LatLngTuple): boolean => {
    const [[minLat, minLng], [maxLat, maxLng]] = maxDrawBounds;
    return lat >= minLat && lat <= maxLat && lng >= minLng && lng <= maxLng;
  };

  /** Icons */
  function getCrossIcon(color: string) {
    return L.divIcon({
      html: renderToString(<X size={24} color={color} />),
      className: '',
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
          </div>
      ),
      className: "",
      iconSize: [32, 32],
      iconAnchor: [16, 24],
    });
  };


  /** =====================================================
   *  CLICK SUR LA MAP
   * ===================================================== */
  const handleMapClick = (pos: LatLngTuple) => {
    if (!drawingMode) return;

    if (!isPositionInDrawBounds(pos)) {
      showWarning("Hors zone");
      return;
    }

    if (drawingMode === "course") addPointToMultiPointGeometry(course, setCourse, pos);
    if (drawingMode === "area") addPointToMultiPointGeometry(area, setArea, pos);
    if (drawingMode === "createPoint") addInterestPoint(pos);
    if (drawingMode === "equipment") addPolylineEquipmentPoint(pos);
  };

  function addPointToMultiPointGeometry(geom: MultiPointGeometry, setGeom: (geometry: MultiPointGeometry) => void, pos: LatLngTuple) {
    setUndoStack([...undoStack, geom]);
    setRedoStack([]);
    setGeom([...geom, pos]);
  }

  function addInterestPoint(pos: LatLngTuple) {
    setSelectedPoint(null);
    setNewPointPosition(pos);
  }

  function addPolylineEquipmentPoint(pos: LatLngTuple) {
    if (newPolylinePoint) {
      setPolylines([...polylines, [newPolylinePoint, pos]])
      setNewPolylinePoint(null);
    } else {
      setNewPolylinePoint(pos);
    }
  }

  /** Undo */
  const handleUndo = () => {
    if (drawingMode === "course") undoAction(course, setCourse);
    if (drawingMode === "area") undoAction(area, setArea);
  };

  function undoAction(geom: Geometry, setGeom: (geometry: Geometry) => void) {
    setRedoStack([...redoStack, geom]);
    const prev = undoStack.pop();
    if (prev) setGeom(prev);
  }

  /** Redo */
  const handleRedo = () => {
    if (drawingMode === "course") redoAction(course, setCourse);
    if (drawingMode === "area") redoAction(area, setArea);
  };

  function redoAction(geom: Geometry, setGeom: (geometry: Geometry) => void) {
    setUndoStack([...undoStack, geom]);
    const next = redoStack.pop();
    if (next) setGeom(next);
  }

  /** Reset edited point position */
  const handleResetEditedPointPosition = () => {
    if (!editedPointData?.data) return;

    setEditedPoint({
      ...editedPoint!,
      latitude: editedPointData.data.latitude,
      longitude: editedPointData.data.longitude,
    });
  };

  /** Calcul bounding box screenshot */
  const getCourseAndAreaBounds = (): LatLngBoundsExpression | null => {
    const pts = [...course, ...area];
    if (pts.length === 0) return null;

    let minLat = pts[0][0];
    let maxLat = pts[0][0];
    let minLng = pts[0][1];
    let maxLng = pts[0][1];

    pts.forEach(([lat, lng]) => {
      if (lat < minLat) minLat = lat;
      if (lat > maxLat) maxLat = lat;
      if (lng < minLng) minLng = lng;
      if (lng > maxLng) maxLng = lng;
    });

    return [
      [minLat, minLng],
      [maxLat, maxLng],
    ];
  };

  /** Select point */
  const handleSelectPoint = (p: InterestPoint) => {
    if (editedPoint || newPointPosition) return;

    if (selectedPoint?.id === p.id) setSelectedPoint(null);
    else setSelectedPoint(p);
  };

  /** Création geometry */
  const handleValidateInternal = async () => {
    if (!drawingMode) {
      handleValidate();
      return;
    }

    try {
      if (drawingMode === "course") {
        if (routeGeometry) {
          showWarning("Une géométrie de parcours existe déjà.");
          return;
        }
        if (course.length > 0)
          await createGeometryMutation.mutateAsync({
            type: "ROUTE",
            geometry: course,
          });
      }

      if (drawingMode === "area") {
        if (areaGeometry) {
          showWarning("Une zone de sécurité existe déjà.");
          return;
        }
        if (area.length > 0)
          await createGeometryMutation.mutateAsync({
            type: "AREA",
            geometry: area,
          });
      }

      handleValidate();
    } catch {
      showWarning("Erreur lors de l’enregistrement.");
    }
  };

  return (
    <MapContainer
      maxBounds={maxDisplayBounds}
      className="h-full w-full rounded-xl"
      center={[48.583726, 7.759735]}
      zoom={14}
      maxZoom={20}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap"
        url="http://localhost:8080/styles/basic-preview/{z}/{x}/{y}.png"
        maxZoom={20}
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
          handleValidate={handleValidateInternal}
          handleFinish={handleFinish}
          deleteGeometry={deleteGeometry}
          handleResetEditedPointPosition={handleResetEditedPointPosition}
        />
      )}

      {drawingMode && (
        <Rectangle bounds={maxDrawBounds} pathOptions={{ color: "gray", weight: 2 }} />
      )}

      {course.length > 0 && (
        <>
          <Marker position={course[0]} icon={getCrossIcon("blue")} />
          <Marker position={course[course.length - 1]} icon={getCrossIcon("red")} />
          <Polyline positions={course} pathOptions={{ color: "black" }} />
        </>
      )}

      {newPointPosition && <Marker position={newPointPosition} icon={getNewPointIcon()} />}

      {pointList.map((p) => (
        <InterestPointMarker
          key={p.id}
          point={p}
          selectedPoint={selectedPoint}
          handleSelectPoint={handleSelectPoint}
          drawingMode={drawingMode}
          editedPoint={editedPoint}
          setEditedPoint={setEditedPoint}
        />
      ))}

      {
        polylines && polylines.map((polyline, index) => (
            <EquipmentPolyline key={index} positions={polyline} barLength={3}/>
        ))
      }
      { newPolylinePoint && <Marker position={newPolylinePoint} icon={getCrossIcon('#1767d0')} />}

      {area.length > 0 && <Polygon positions={area} pathOptions={{ color: "black" }} />}
    </MapContainer>
  );
}
