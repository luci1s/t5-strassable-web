import { MapContainer, Marker, Rectangle, Polygon, TileLayer, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-geosearch/dist/geosearch.css";
import {useState } from "react";
import type { LatLngBoundsExpression, LatLngTuple } from "leaflet";
import type {Course, Area, Geometry, GeometryWithId, PolylineEquipment} from "@/types/geometry";
import MapClickEvent from "./events/MapclickEvent.tsx";
import MapFlyTo from "./events/MapFlyTo.tsx";
import { renderToString } from "react-dom/server";
import L from "leaflet";
import DrawingBar from "@/components/map/drawing-bar/DrawingBar.tsx";
import type { InterestPoint } from "@/api";
import InterestPointMarker from "@/components/map/InterestPointMarker.tsx";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import { api } from "@/lib/api.ts";
import MapScreenshotEvent from "@/components/map/events/MapScreenshotEvent.tsx";
import CoursePolyline, {getCrossIcon} from "@/components/map/CoursePolyline.tsx";
import EquipmentPolyline from "@/components/map/EquipmentPolyline.tsx";
import type { GetAttentionPointsResponse} from "@/types/temp.ts";
import { CircleAlert } from "lucide-react";

interface MapProps {
  searchPosition: LatLngTuple | null;
  drawingMode: string | null;
  selectedMode: string | null;
  newCourse: Course;
  setNewCourse: (course: Course) => void;
  courses: GeometryWithId[];
  areas: GeometryWithId[];
  interestPoints: InterestPoint[];
  newArea: Area;
  setNewArea: (area: Area) => void;
  newPolyline: PolylineEquipment;
  setNewPolyline: (newPolyline: PolylineEquipment) => void;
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
  polylines: PolylineEquipment[];
  setPolylines: (polylines: PolylineEquipment[]) => void;
  attentionPoints: GetAttentionPointsResponse[];
  setAttentionPoints: (attentionPoints: GetAttentionPointsResponse[]) => void;
  newAttentionPointPosition: LatLngTuple | null;
  setNewAttentionPointPosition: (attentionPoint: LatLngTuple | null) => void;
}

interface CreateGeometryPayload {
  type: "AREA" | "ROUTE";
  geometry: Geometry;
}

export default function Map({
  searchPosition,
  drawingMode,
  newCourse,
  setNewCourse,
  newArea,
  setNewArea,
  newPolyline,
  setNewPolyline,
  interestPoints,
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
  courses,
  areas,
  polylines,
  setPolylines,
  attentionPoints,
  newAttentionPointPosition,
  setNewAttentionPointPosition
}: MapProps) {
  const queryClient = useQueryClient();
  const [warning, setWarning] = useState<string | null>(null);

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

    if (drawingMode === "course") addPointToGeometry(newCourse, setNewCourse, pos);
    if (drawingMode === "area") addPointToGeometry(newArea, setNewArea, pos);
    if (drawingMode === "createPoint") addInterestPoint(pos);
    if (drawingMode === "polylineEquipment") addPointToGeometry(newPolyline, setNewPolyline, pos);
    if (drawingMode === "attentionPoint") addAttentionPoint(pos);
  };

  function addPointToGeometry(geom: Geometry, setGeom: any, pos: LatLngTuple) {
    setUndoStack([...undoStack, geom]);
    setRedoStack([]);
    setGeom([...geom, pos]);
  }

  function addInterestPoint(pos: LatLngTuple) {
    setSelectedPoint(null);
    setNewPointPosition(pos);
  }

  function addAttentionPoint(pos: LatLngTuple) {
    setSelectedPoint(null);
    setNewAttentionPointPosition(pos);
  }

  /** Undo */
  const handleUndo = () => {
    if (drawingMode === "course") undoAction(newCourse, setNewCourse);
    if (drawingMode === "area") undoAction(newArea, setNewArea);
    if (drawingMode === "polylineEquipment") undoAction(newPolyline, setNewPolyline);
  };

  function undoAction(geom: Geometry, setGeom: (geometry: Geometry) => void) {
    setRedoStack([...redoStack, geom]);
    const prev = undoStack.pop();
    if (prev) setGeom(prev);
  }

  /** Redo */
  const handleRedo = () => {
    if (drawingMode === "course") redoAction(newCourse, setNewCourse);
    if (drawingMode === "area") redoAction(newArea, setNewArea);
    if (drawingMode === "polylineEquipment") redoAction(newPolyline, setNewPolyline);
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
  const getScreenshotBounds = (): LatLngBoundsExpression | null => {
    const allCoursePoints = courses.flatMap(g => g.points);
    const allAreaPoints = areas.flatMap(g => g.points);
    const allInterestPoints = interestPoints.map(p => [p.latitude, p.longitude] as LatLngTuple);

    const pts = [
      ...allCoursePoints,
      ...allAreaPoints,
      ...allInterestPoints,
    ];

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
        if (newCourse.length > 0)
          await createGeometryMutation.mutateAsync({
            type: "ROUTE",
            geometry: newCourse,
          });
      }

      if (drawingMode === "area") {
        if (newArea.length > 0)
          await createGeometryMutation.mutateAsync({
            type: "AREA",
            geometry: newArea,
          });
      }

      if (drawingMode === "polylineEquipment") {
        if (newPolyline.length > 0) {
          setPolylines([...polylines, newPolyline]);
        }
      }

      await queryClient.invalidateQueries({
        queryKey: ["geometries", projectId]
      });
      await queryClient.invalidateQueries({
        queryKey: ["allCoursePoints", projectId]
      });

      handleValidate();
    } catch {
      showWarning("Erreur lors de l’enregistrement.");
    }
  };

  const getAttentionPointIcon = () => {
    return L.divIcon({
      html: renderToString(
          <div className="relative flex items-center justify-center">
            <span className="absolute h-4 w-4 rounded-full bg-amber-400 opacity-30 animate-ping" />
            <div className="relative bg-amber-500 rounded-full p-1 shadow-lg border border-white">
              <CircleAlert color="white" size={14} strokeWidth={2.5} />
            </div>
          </div>
      ),
      className: "",
      iconSize: [24, 24],
      iconAnchor: [12, 12],
    });
  };



  return (
    <MapContainer
      maxBounds={maxDisplayBounds}
      className="h-full w-full rounded-xl"
      center={[48.583726, 7.759735]}
      zoom={14}
      minZoom={10}
      maxZoom={18}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap"
        url={import.meta.env.VITE_HTTP_TILES_API_URL as string}
      />

      <MapScreenshotEvent getBounds={getScreenshotBounds} />
      <MapFlyTo newPosition={searchPosition} />
      <MapClickEvent handleMapClick={handleMapClick} />

      {searchPosition && <Marker position={searchPosition} />}

      { // Barre de dessin
        drawingMode && (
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

      { // Zone limite de dessin
        drawingMode && (
          <Rectangle bounds={maxDrawBounds} pathOptions={{ color: "gray", weight: 2 }} />
        )
      }

      { // Parcours
        courses.map((course) => (
            <CoursePolyline key={course.geometryId} coursePoints={course.points}/>
        ))
      }
      { newCourse.length > 0 && <CoursePolyline coursePoints={newCourse}/> }

      { // Zones
        areas.map((area) => (
            <Polygon key={area.geometryId} positions={area.points} pathOptions={{ color: "black" }}/>
        ))
      }
      {newArea.length > 0 && <Polygon positions={newArea} pathOptions={{ color: "black" }} />}

      { // Points d'intérêts
        interestPoints.map((p) => (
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
        { newPointPosition && <Marker position={newPointPosition} icon={getNewPointIcon()} /> }

      {
        polylines && polylines.map((polyline, index) => (
              <EquipmentPolyline key={index} positions={polyline} barLength={3}/>
          )
        )
      }
      { newPolyline && <EquipmentPolyline positions={newPolyline} barLength={3}/>}

      { newPolyline.length > 0 && (
          newPolyline.length > 1 ?
          <EquipmentPolyline positions={newPolyline} barLength={3}/>
          : <Marker position={newPolyline[0]} icon={getCrossIcon('#1767d0')} />
      )}

      {
        attentionPoints.map((attentionPoint) => (
            <Marker
                key={attentionPoint.id}
                position={[attentionPoint.point.latitude, attentionPoint.point.longitude]}
                icon={getAttentionPointIcon()}
            >
              <Popup>
                <div className="text-sm">
                  <p className="font-semibold text-amber-600">Point d'attention</p>
                  <p className="text-gray-600">{attentionPoint.description || "Aucune description"}</p>
                </div>
              </Popup>
            </Marker>
        ))
      }
      { newAttentionPointPosition &&  <Marker position={newAttentionPointPosition} icon={getAttentionPointIcon()}/> }
    </MapContainer>
  );
}
