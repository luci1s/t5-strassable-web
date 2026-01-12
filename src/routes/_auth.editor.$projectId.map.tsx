import {
  createFileRoute,
  Link,
  Outlet,
  useNavigate,
} from "@tanstack/react-router";
import SearchBar from "@/components/SearchBar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import Map from "@/components/map/Map";
import { useState, useEffect } from "react";
import type { LatLngTuple } from "leaflet";
import { FileDown } from "lucide-react";
import { useMapStore } from "@/stores/mapStore.ts";
import type {
  GetAllPointsToSecureResponse as InterestPoint,
  GetGeometryResponse,
  GetAllSafetyEquipmentsResponse,
} from "@/api";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api.ts";

import { type EquipmentType } from "@/data/equipment.ts";
import ModeSelector from "@/components/ModeSelector.tsx";
import EquipmentSelector from "@/components/EquipmentSelector.tsx";
import { TimelineController } from "@/components/TimelineSlider/TimelineController";
import { MapDataTables } from "@/components/map/MapDataTables";
import PointCreationForm from "@/components/interest-points/PointCreationForm";

export const Route = createFileRoute("/_auth/editor/$projectId/map")({
  component: RouteComponent,
});

function RouteComponent() {
  const { projectId } = Route.useParams();

  const [activeTab, setActiveTab] = useState<
    "equipments" | "parcours" | "zones" | "points"
  >("equipments");

  const navigate = useNavigate();

  const [searchPosition, setSearchPosition] = useState<LatLngTuple | null>(null);
  const [securityPointPosition, setSecurityPointPosition] =
    useState<LatLngTuple | null>(null);

  // on garde le state pour rester minimal, mais source = API
  const [polylines, setPolylines] = useState<LatLngTuple[][]>([]);

  const [newCourse, setNewCourse] = useState<LatLngTuple[]>([]);
  const [newArea, setNewArea] = useState<LatLngTuple[]>([]);
  const [newPointPosition, setNewPointPosition] = useState<LatLngTuple | null>(null);
  const [newPolyline, setNewPolyline] = useState<LatLngTuple[]>([]);

  const [selectedPoint, setSelectedPoint] = useState<InterestPoint | null>(null);
  const [editedPoint, setEditedPoint] = useState<InterestPoint | null>(null);

  const [selectedEquipment, setSelectedEquipment] = useState<EquipmentType | null>(null);

  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [drawingMode, setDrawingMode] = useState<string | null>(null);

  const [undoStack, setUndoStack] = useState<LatLngTuple[][]>([]);
  const [redoStack, setRedoStack] = useState<LatLngTuple[][]>([]);
  const triggerScreenshot = useMapStore((state) => state.triggerScreenshot);
  const mapScreenshot = useMapStore((state) => state.mapScreenshot);
  const screenshotTrigger = useMapStore((state) => state.screenshotTrigger);

  const { data: pointListData } = useQuery({
    queryKey: ["pointsToSecure", projectId],
    queryFn: () => api.pointToSecure.pointToSecureControllerFindAllV2(projectId),
  });
  const interestPoints: InterestPoint[] = pointListData?.data ?? [];

  const { data: geometriesResponse } = useQuery({
    queryKey: ["geometries", projectId],
    queryFn: () => api.geometry.geometryControllerFindAllV2(projectId),
  });

  const geometries: GetGeometryResponse[] = (geometriesResponse?.data ?? []) as GetGeometryResponse[];

  const courses = geometries
    .filter((g) => g.type === "ROUTE")
    .map((g) => ({
      geometryId: g.id,
      points: (g.geometryPoints ?? [])
        .slice()
        .sort((a, b) => a.rank - b.rank)
        .map((gp) => [gp.point.latitude, gp.point.longitude] as LatLngTuple),
    }));

  const areas = geometries
    .filter((g) => g.type === "AREA")
    .map((g) => ({
      geometryId: g.id,
      points: (g.geometryPoints ?? [])
        .slice()
        .sort((a, b) => a.rank - b.rank)
        .map((gp) => [gp.point.latitude, gp.point.longitude] as LatLngTuple),
    }));

  /** ----------- NEW: SAFETY EQUIPMENTS FROM API ----------- */
  const { data: safetyEquipmentsRes } = useQuery({
    queryKey: ["safetyEquipments", projectId],
    queryFn: () => api.safetyEquipment.safetyEquipmentControllerFindAllV2(projectId),
  });

  const safetyEquipments: GetAllSafetyEquipmentsResponse[] = (safetyEquipmentsRes?.data ?? []) as any[];

  const polylinesFromApi: LatLngTuple[][] = safetyEquipments.map((se) => {
    const pts = (se.safetyEquipmentPoints ?? [])
      .slice()
      .sort((a: any, b: any) => a.rank - b.rank)
      .map((p: any) => [p.point.latitude, p.point.longitude] as LatLngTuple);

    return pts;
  });

  useEffect(() => {
    setPolylines(polylinesFromApi);
  }, [safetyEquipmentsRes?.data]); // minimal / ok

  /** Resolve selected equipment type length id (à adapter à ton vrai modèle) */
  const resolveLengthId = (eq: EquipmentType | null): string | null => {
    if (!eq) return null;

    // TODO: adapte à la structure réelle de "@/data/equipment.ts"
    // exemples possibles:
    // - return eq.safetyEquipmentTypeLengthId
    // - return eq.lengthId
    // - return eq.id
    const anyEq = eq as any;
    return (
      anyEq.safetyEquipmentTypeLengthId ??
      anyEq.lengthId ??
      anyEq.id ??
      null
    );
  };

  const selectedSafetyEquipmentTypeLengthId = resolveLengthId(selectedEquipment);

  const deleteGeometry = () => {
    // à recompléter si on permet de modifier les parcours ou les zones par la suite
  };

  const handleValidate = () => {
    setRedoStack([]);
    setUndoStack([]);
    setNewCourse([]);
    setNewArea([]);
    setNewPolyline([]);
    setDrawingMode(null);
  };

  const handleCancel = () => {
    setRedoStack([]);
    setUndoStack([]);
    setNewCourse([]);
    setNewArea([]);
    setNewPolyline([]);
    setDrawingMode(null);
  };

  const handleFinish = () => {
    setDrawingMode(null);
    setNewPointPosition(null);
  };

  const selectSecurityPoint = (p: InterestPoint | null) => {
    setSelectedPoint(p);
    if (p) {
      setSelectedMode("point");
      setActiveTab("points");
    }
  };

  const handleButtonClick = () => {
    if (selectedMode === "point") {
      setDrawingMode("createPoint");
    } else if (selectedMode === "course") {
      setDrawingMode("course");
    } else if (selectedMode === "area") {
      setDrawingMode("area");
    } else if (selectedMode === "equipment") {
      setDrawingMode("polylineEquipment");
    }
  };

  const [waitingForScreenshot, setWaitingForScreenshot] = useState(false);

  const handlePdfClick = () => {
    setWaitingForScreenshot(true);
    triggerScreenshot();
  };

  useEffect(() => {
    if (waitingForScreenshot && screenshotTrigger === 0 && mapScreenshot) {
      setWaitingForScreenshot(false);
      navigate({ to: `/editor/${projectId}/planning` });
    }
  }, [waitingForScreenshot, screenshotTrigger, mapScreenshot, navigate, projectId]);

  const syncUrl = `/editor/${projectId}/app-connect`;

  const { data: projectRes } = useQuery({
    queryKey: ["project", projectId],
    queryFn: () => api.project.projectControllerFindOneV2(projectId),
  });
  const projectName = projectRes?.data?.name;

  return (
    <>
      <div className="flex h-[calc(100vh-4rem)] w-full flex-row">
        {/* Left side */}
        <div className="flex h-full w-1/4 flex-col gap-2 overflow-y-auto p-4">
          <h1 className="text-2xl font-bold truncate">
            Project : {projectName}
          </h1>

          <Separator className="m-1" />

          <SearchBar
            searchPosition={searchPosition}
            setSearchPosition={setSearchPosition}
          />

          <div className="flex justify-between items-center gap-2">
            <ModeSelector
              selectedMode={selectedMode}
              onModeChange={setSelectedMode}
              disabled={drawingMode !== null || editedPoint != null}
            />

            <Button
              disabled={
                !selectedMode ||
                drawingMode !== null ||
                editedPoint != null ||
                (selectedMode == "equipment" && !selectedEquipment)
              }
              onClick={handleButtonClick}
              className="cursor-pointer w-1/4"
            >
              {drawingMode !== null
                ? "Dessin..."
                : selectedMode === "point"
                  ? "Ajouter"
                  : "Dessiner"}
            </Button>
          </div>

          {selectedMode == "equipment" && (
            <div>
              <EquipmentSelector
                selectedEquipment={selectedEquipment}
                onEquipmentChange={setSelectedEquipment}
                disabled={drawingMode !== null || editedPoint != null}
              />
            </div>
          )}

          <Separator className="m-1" />

          <div className="flex-1 min-h-0 overflow-auto">
            {selectedMode === "point" && newPointPosition ? (
              <PointCreationForm
                latitude={newPointPosition[0]}
                longitude={newPointPosition[1]}
                setNewPointPosition={setNewPointPosition}
                setDrawingMode={setDrawingMode}
                projectId={projectId}
              />
            ) : (
              <MapDataTables
                projectId={projectId}
                selectedPoint={selectedPoint}
                setSelectedPoint={selectSecurityPoint}
                onViewPosition={(pos) => setSecurityPointPosition(pos)}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
              />
            )}
          </div>

          <Separator className="bg-black mt-auto" />

          <Outlet />

          <div className="flex items-center justify-center gap-1 mt-2">
            <Button
              className="bg-blue-600 hover:bg-blue-500 cursor-pointer w-1/2"
              onClick={handlePdfClick}
            >
              <FileDown /> Planning
            </Button>

            <Button variant={"outline"}>
              <Link to={syncUrl}>Synchroniser avec le Mobile</Link>
            </Button>
          </div>
        </div>

        {/* Map side */}
        <Separator orientation="vertical" className="bg-black" />
        <div className="flex h-full w-3/4 p-4 flex-col">
          <div className="border-4 border-blue-800 w-full h-3/4">
            <Map
              drawingMode={drawingMode}
              selectedMode={selectedMode}
              searchPosition={searchPosition}
              securityPointPosition={securityPointPosition}
              newCourse={newCourse}
              setNewCourse={setNewCourse}
              newArea={newArea}
              setNewArea={setNewArea}
              newPolyline={newPolyline}
              setNewPolyline={setNewPolyline}
              SecurityPoints={interestPoints}
              undoStack={undoStack}
              setUndoStack={setUndoStack}
              redoStack={redoStack}
              setRedoStack={setRedoStack}
              handleCancel={handleCancel}
              handleValidate={handleValidate}
              handleFinish={handleFinish}
              deleteGeometry={deleteGeometry}
              selectedPoint={selectedPoint}
              setSelectedPoint={setSelectedPoint}
              onSelectSecurityPoint={selectSecurityPoint}
              newPointPosition={newPointPosition}
              setNewPointPosition={setNewPointPosition}
              editedPoint={editedPoint}
              setEditedPoint={setEditedPoint}
              projectId={projectId}
              polylines={polylines}
              setPolylines={setPolylines}
              courses={courses}
              areas={areas}
              selectedSafetyEquipmentTypeLengthId={selectedSafetyEquipmentTypeLengthId}
            />
          </div>

          <div className="w-full h-1/4 bg-gray-200">
            <TimelineController
              onActiveEquipmentsChange={(activeEquipments) => {
                console.log("Équipements actifs:", activeEquipments);
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
