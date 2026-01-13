import {
  MapContainer,
  Marker,
  Rectangle,
  Polygon,
  TileLayer,
  Popup,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-geosearch/dist/geosearch.css";
import { useState } from "react";
import type { LatLngBoundsExpression, LatLngTuple } from "leaflet";
import type {
  Course,
  Area,
  Geometry,
  GeometryWithId,
  PolylineEquipment,
} from "@/types/geometry";
import MapClickEvent from "./events/MapclickEvent.tsx";
import MapFlyTo from "./events/MapFlyTo.tsx";
import { renderToString } from "react-dom/server";
import L from "leaflet";
import DrawingBar from "@/components/map/drawing-bar/DrawingBar.tsx";

import SecurityPointMarker from "@/components/map/SecurityPointMarker.tsx";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import MapScreenshotEvent from "@/components/map/events/MapScreenshotEvent.tsx";
import CoursePolyline, {
  getCrossIcon,
} from "@/components/map/CoursePolyline.tsx";
import EquipmentPolyline from "@/components/map/EquipmentPolyline.tsx";
import type { GetAttentionPointsResponse } from "@/types/temp.ts";
import { CircleAlert } from "lucide-react";

import { api } from "@/lib/api.ts";
import type {
  GetAllPointsToSecureResponse as PointToSecure,
  PointType,
  CreateGeometryDto,
  CreateSafetyEquipmentDto,
} from "@/api";

interface MapProps {
  searchPosition: LatLngTuple | null;
  securityPointPosition: LatLngTuple | null;
  drawingMode: string | null;
  selectedMode: string | null;
  newCourse: Course;
  setNewCourse: (course: Course) => void;
  courses: GeometryWithId[];
  areas: GeometryWithId[];
  SecurityPoints: PointToSecure[];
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
  selectedPoint: PointToSecure | null;
  setSelectedPoint: (point: PointToSecure | null) => void;
  newPointPosition: LatLngTuple | null;
  setNewPointPosition: (point: LatLngTuple) => void;
  editedPoint: PointToSecure | null;
  setEditedPoint: (point: PointToSecure | null) => void;
  projectId: string;
  polylines: PolylineEquipment[];
  setPolylines: (polylines: PolylineEquipment[]) => void;
  selectedSafetyEquipmentTypeLengthId: string | null;
  attentionPoints: GetAttentionPointsResponse[];
  setAttentionPoints: (attentionPoints: GetAttentionPointsResponse[]) => void;
  newAttentionPointPosition: LatLngTuple | null;
  setNewAttentionPointPosition: (attentionPoint: LatLngTuple | null) => void;
  onSelectSecurityPoint?: (p: PointToSecure | null) => void;
}

interface CreateGeometryPayload {
  type: "AREA" | "ROUTE";
  geometry: Geometry;
}

export default function Map({
  searchPosition,
  securityPointPosition,
  drawingMode,
  newCourse,
  setNewCourse,
  newArea,
  setNewArea,
  newPolyline,
  setNewPolyline,
  SecurityPoints: securityPoints,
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
  selectedSafetyEquipmentTypeLengthId,
  onSelectSecurityPoint,
  setPolylines,
  attentionPoints,
  newAttentionPointPosition,
  setNewAttentionPointPosition,
}: MapProps) {
  const queryClient = useQueryClient();
  const [warning, setWarning] = useState<string | null>(null);

  const showWarning = (message: string) => {
    setWarning(message);
    setTimeout(() => setWarning(null), 2000);
  };

  /** GET 1 POINT (edit) */
  const { data: editedPointData } = useQuery({
    queryKey: ["editedPoint", editedPoint?.id],
    queryFn: () =>
      api.pointToSecure.pointToSecureControllerFindOneV2(
        projectId,
        editedPoint!.id
      ),
    enabled: editedPoint !== null,
  });

  /** MUTATION → CREATE GEOMETRY (V2) */
  const createGeometryMutation = useMutation({
    mutationFn: async ({ type, geometry }: CreateGeometryPayload) => {
      const pointsDto = geometry.map(([lat, lng], index) => ({
        latitude: lat,
        longitude: lng,
        rank: index,
      }));

      const nowLabel = new Date().toISOString().slice(0, 16).replace("T", " ");

      const payload: CreateGeometryDto = {
        type,
        name: type === "ROUTE" ? `Parcours ${nowLabel}` : `Zone ${nowLabel}`,
        points: pointsDto,
        ...(type === "ROUTE"
          ? {
              route: {
                startAt: new Date().toISOString(),
                slowerParticipantSpeedEstimate: 4,
                fasterParticipantSpeedEstimate: 8,
              },
            }
          : {}),
      };

      return api.geometry.geometryControllerCreateV2(projectId, payload);
    },
  });

  /** MUTATION → CREATE SAFETY EQUIPMENT (V2) */
  const createSafetyEquipmentMutation = useMutation({
    mutationFn: async (payload: CreateSafetyEquipmentDto) => {
      return api.safetyEquipment.safetyEquipmentControllerCreateV2(
        projectId,
        payload
      );
    },
  });

  /** Bounds */
  const maxDisplayBounds: LatLngBoundsExpression = [
    [48.6890802, 7.548794611111111],
    [48.4584682, 7.846059027777778],
  ];

  const maxDrawBounds: LatLngBoundsExpression = [
    [48.6890802, 7.548794611111111],
    [48.4584682, 7.846059027777778],
  ];

  const isPositionInDrawBounds = ([lat, lng]: LatLngTuple): boolean => {
    const [[maxLat, minLng], [minLat, maxLng]] = maxDrawBounds;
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

  /** CLICK MAP */
  const handleMapClick = (pos: LatLngTuple) => {
    if (!drawingMode) return;

    if (!isPositionInDrawBounds(pos)) {
      showWarning("Hors zone");
      return;
    }

    if (drawingMode === "course")
      addPointToGeometry(newCourse, setNewCourse, pos);
    if (drawingMode === "area") addPointToGeometry(newArea, setNewArea, pos);
    if (drawingMode === "createPoint") addPointToSecure(pos);
    if (drawingMode === "polylineEquipment")
      addPointToGeometry(newPolyline, setNewPolyline, pos);
    if (drawingMode === "attentionPoint") addAttentionPoint(pos);
  };

  function addPointToGeometry(geom: Geometry, setGeom: any, pos: LatLngTuple) {
    setUndoStack([...undoStack, geom]);
    setRedoStack([]);
    setGeom([...geom, pos]);
  }

  function addPointToSecure(pos: LatLngTuple) {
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
    if (drawingMode === "polylineEquipment")
      undoAction(newPolyline, setNewPolyline);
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
    if (drawingMode === "polylineEquipment")
      redoAction(newPolyline, setNewPolyline);
  };

  function redoAction(geom: Geometry, setGeom: (geometry: Geometry) => void) {
    setUndoStack([...undoStack, geom]);
    const next = redoStack.pop();
    if (next) setGeom(next);
  }

  /** Reset edited point position */
  const handleResetEditedPointPosition = () => {
    const data = editedPointData?.data;
    if (!data || !editedPoint) return;

    setEditedPoint({
      ...editedPoint,
      point: {
        ...editedPoint.point,
        latitude: data.point.latitude,
        longitude: data.point.longitude,
      },
    });
  };

  /** Screenshot bounds */
  const getScreenshotBounds = (): LatLngBoundsExpression | null => {
    const allCoursePoints = courses.flatMap((g) => g.points);
    const allAreaPoints = areas.flatMap((g) => g.points);
    const allPts = securityPoints.map(
      (p) => [p.point.latitude, p.point.longitude] as LatLngTuple
    );

    const pts = [...allCoursePoints, ...allAreaPoints, ...allPts];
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
  const handleSelectPoint = (p: PointToSecure) => {
    if (editedPoint || newPointPosition) return;

    if (selectedPoint?.id === p.id) onSelectSecurityPoint?.(null);
    else {
      onSelectSecurityPoint?.(p);
    }
  };

  /** Validate (create geometry / equipment) */
  const handleValidateInternal = async () => {
    if (!drawingMode) {
      handleValidate();
      return;
    }

    try {
      if (drawingMode === "course" && newCourse.length > 0) {
        await createGeometryMutation.mutateAsync({
          type: "ROUTE",
          geometry: newCourse,
        });
      }

      if (drawingMode === "area" && newArea.length > 0) {
        await createGeometryMutation.mutateAsync({
          type: "AREA",
          geometry: newArea,
        });
      }

      if (drawingMode === "polylineEquipment" && newPolyline.length > 0) {
        if (!selectedSafetyEquipmentTypeLengthId) {
          showWarning("Choisis un type d’équipement.");
          return;
        }

        const points = newPolyline.map(([lat, lng], rank) => ({
          latitude: lat,
          longitude: lng,
          rank,
        }));

        const now = new Date();
        const payload: CreateSafetyEquipmentDto = {
          points,
          safetyEquipmentTypeLengthId: selectedSafetyEquipmentTypeLengthId,
          // minimal: 1h (à remplacer par la timeline plus tard)
          setAt: now.toISOString(),
          unsetAt: new Date(now.getTime() + 60 * 60 * 1000).toISOString(),
        };

        await createSafetyEquipmentMutation.mutateAsync(payload);

        await queryClient.invalidateQueries({
          queryKey: ["safetyEquipments", projectId],
        });
      }

      await queryClient.invalidateQueries({
        queryKey: ["geometries", projectId],
      });
      handleValidate();
    } catch {
      showWarning("Erreur lors de l’enregistrement.");
    }
  };

  /** Default point type for creation (adjust if needed) */
  const defaultPointType: PointType = "POINT_TO_SECURE" as PointType;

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
      minZoom={12}
      maxZoom={18}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap"
        url={`${import.meta.env.VITE_HTTP_API_URL}/v2/maps/tiles/{z}/{x}/{y}`}
      />

      <MapScreenshotEvent getBounds={getScreenshotBounds} />
      {searchPosition ? (
        <MapFlyTo newPosition={searchPosition} />
      ) : (
        <MapFlyTo newPosition={securityPointPosition} />
      )}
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
        <Rectangle
          bounds={maxDrawBounds}
          pathOptions={{ color: "gray", weight: 2 }}
        />
      )}

      {/* Parcours */}
      {courses.map((course) => (
        <CoursePolyline key={course.geometryId} coursePoints={course.points} />
      ))}
      {newCourse.length > 0 && <CoursePolyline coursePoints={newCourse} />}

      {/* Zones */}
      {areas.map((area) => (
        <Polygon
          key={area.geometryId}
          positions={area.points}
          pathOptions={{ color: "black" }}
        />
      ))}
      {newArea.length > 0 && (
        <Polygon positions={newArea} pathOptions={{ color: "black" }} />
      )}

      {/* Points à sécuriser */}
      {securityPoints.map((p) => (
        <SecurityPointMarker
          key={p.id}
          point={p}
          selectedPoint={selectedPoint}
          handleSelectPoint={handleSelectPoint}
          drawingMode={drawingMode}
          editedPoint={editedPoint}
          setEditedPoint={setEditedPoint}
        />
      ))}

      {newPointPosition && (
        <Marker position={newPointPosition} icon={getNewPointIcon()} />
      )}

      {/* Equipments polylines (API source) */}
      {polylines?.map((polyline, index) => (
        <EquipmentPolyline key={index} positions={polyline} barLength={3} />
      ))}

      {/* Preview current drawing */}
      {newPolyline && (
        <EquipmentPolyline positions={newPolyline} barLength={3} />
      )}

      {newPolyline.length > 0 &&
        (newPolyline.length > 1 ? (
          <EquipmentPolyline positions={newPolyline} barLength={3} />
        ) : (
          <Marker position={newPolyline[0]} icon={getCrossIcon("#1767d0")} />
        ))}

      {attentionPoints.map((attentionPoint) => (
        <Marker
          key={attentionPoint.id}
          position={[
            attentionPoint.point.latitude,
            attentionPoint.point.longitude,
          ]}
          icon={getAttentionPointIcon()}
        >
          <Popup>
            <div className="text-sm">
              <p className="font-semibold text-amber-600">Point d'attention</p>
              <p className="text-gray-600">
                {attentionPoint.description || "Aucune description"}
              </p>
            </div>
          </Popup>
        </Marker>
      ))}
      {newAttentionPointPosition && (
        <Marker
          position={newAttentionPointPosition}
          icon={getAttentionPointIcon()}
        />
      )}
    </MapContainer>
  );
}
