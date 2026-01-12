import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import SearchBar from "@/components/SearchBar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import Map from "@/components/map/Map";
import {useCallback, useState, useEffect } from "react";
import type { LatLngTuple } from "leaflet";
import type {
  Course,
  Geometry,
  Area,
  ApiGeometrySummary,
  ApiPoint,
  GeometryWithId,
  PolylineEquipment,
} from "@/types/geometry";
import { FileDown } from "lucide-react";
import { useMapStore } from "@/stores/mapStore.ts";
import type { InterestPoint } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api.ts";
import PointCreationForm from "@/components/interest-points/PointCreationForm";
import PointUpdateForm from "@/components/interest-points/PointUpdateForm.tsx";
import PointList from "@/components/interest-points/PointList.tsx";
import { type EquipmentType } from "@/data/equipment.ts";
import ModeSelector from "@/components/ModeSelector.tsx";
import EquipmentSelector from "@/components/EquipmentSelector.tsx";
import { TimelineController } from "@/components/TimelineSlider/TimelineController";
import type {Action, GetAttentionPointsResponse, SafetyEquipment} from "@/types/temp.ts";
import EquipmentCreationForm from "@/components/equipment/EquipmentCreationForm.tsx";
import {mockActions, mockSafetyEquipments} from "@/components/TimelineSlider/timelineData.ts";
import AttentionPointCreationForm from "@/components/attention-point/AttentionPointCreationForm.tsx";

export const Route = createFileRoute("/_auth/editor/$projectId/map")({
  component: RouteComponent,
});

function RouteComponent() {
  const { projectId } = Route.useParams();
  const navigate = useNavigate();

  const [searchPosition, setSearchPosition] = useState<LatLngTuple | null>(
    null
  );

  const [attentionPoints, setAttentionPoints] = useState<GetAttentionPointsResponse[]>([]);

  const [polylines, setPolylines] = useState<PolylineEquipment[]>([]);
  const [safetyEquipments, setSafetyEquipments] = useState<SafetyEquipment[]>(mockSafetyEquipments);
  const [actions, setActions] = useState<Action[]>(mockActions);

  const [newCourse, setNewCourse] = useState<Course>([]);
  const [newArea, setNewArea] = useState<Area>([]);
  const [newPointPosition, setNewPointPosition] = useState<LatLngTuple | null>(null);
  const [newPolyline, setNewPolyline] = useState<PolylineEquipment>([]);
  const [newAttentionPointPosition, setNewAttentionPointPosition] = useState<LatLngTuple | null>(null);

  const [selectedPoint, setSelectedPoint] = useState<InterestPoint | null>(
    null
  );
  const [editedPoint, setEditedPoint] = useState<InterestPoint | null>(null);
  const [selectedEquipment, setSelectedEquipment] = useState<EquipmentType | null>(null);

  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [drawingMode, setDrawingMode] = useState<string | null>(null);

  const [undoStack, setUndoStack] = useState<Geometry[]>([]);
  const [redoStack, setRedoStack] = useState<Geometry[]>([]);
  const triggerScreenshot = useMapStore((state) => state.triggerScreenshot);
  const mapScreenshot = useMapStore((state) => state.mapScreenshot);
  const screenshotTrigger = useMapStore((state) => state.screenshotTrigger);

    const [waitingForScreenshot, setWaitingForScreenshot] = useState(false);

    const { data: pointListData } = useQuery({
        queryKey: ["interestPoints", projectId],
        queryFn: () =>
          api.interestPoint.interestPointControllerFindAllV1(projectId),
    });
  const interestPoints: InterestPoint[] = pointListData?.data ?? [];

  const { data: geometriesResponse } = useQuery({
    queryKey: ["geometries", projectId],
    queryFn: () => api.geometry.geometryControllerFindAllV1(projectId),
  });

  const geometrySummaries = (geometriesResponse?.data ??
    []) as ApiGeometrySummary[];
  const courseSummaries = geometrySummaries.filter((g) => g.type === "ROUTE");
  const areaSummaries = geometrySummaries.filter((g) => g.type === "AREA");

  // Récupérations des parcours avec les points
  const coursePointsQueries = useQuery({
    queryKey: ["allCoursePoints", projectId, courseSummaries.map((g) => g.id)],
    queryFn: async () => {
      if (courseSummaries.length === 0) return [];

      const results = await Promise.all(
        courseSummaries.map((geom) =>
          api.point.pointControllerFindAllV1(projectId, geom.id)
        )
      );

      return results.map((res, idx) => ({
        geometryId: courseSummaries[idx].id,
        points: (res.data as ApiPoint[])
          .sort((a, b) => a.rank - b.rank)
          .map((p) => [p.latitude, p.longitude] as LatLngTuple),
      }));
    },
    enabled: courseSummaries.length > 0,
  });

  const courses: GeometryWithId[] = coursePointsQueries.data ?? [];

  // Récupérations des zones avec les points
  const areaPointsQueries = useQuery({
    queryKey: ["allAreaPoints", projectId, areaSummaries.map((g) => g.id)],
    queryFn: async () => {
      if (areaSummaries.length === 0) return [];

      const results = await Promise.all(
        areaSummaries.map((geom) =>
          api.point.pointControllerFindAllV1(projectId, geom.id)
        )
      );

      return results.map((res, idx) => ({
        geometryId: areaSummaries[idx].id,
        points: (res.data as ApiPoint[])
          .sort((a, b) => a.rank - b.rank)
          .map((p) => [p.latitude, p.longitude] as LatLngTuple),
      }));
    },
    enabled: areaSummaries.length > 0,
  });

  const areas: GeometryWithId[] = areaPointsQueries.data ?? [];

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

  const handleButtonClick = () => {
    if (selectedMode === "point") {
      setDrawingMode("createPoint");
    } else if (selectedMode === "course") {
      setDrawingMode("course");
    } else if (selectedMode === "area") {
      setDrawingMode("area");
    } else if (selectedMode === "equipment") {
      setDrawingMode("polylineEquipment");
    } else if (selectedMode === "attentionPoint") {
      setDrawingMode("attentionPoint");
    }
  };

  // TEMPORAIRE AVANT LA CONNECTION AVEC L'API
  const handleEquipmentCreated = (equipment: SafetyEquipment, newActions: Action[]) => {
    setSafetyEquipments(prev => [...prev, equipment]);
    setActions(prev => [...prev, ...newActions]);
    handleValidate();
  };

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

  const mapUrl = `/editor/${projectId}/map`;
  const syncUrl = `/editor/${projectId}/app-connect`;

  const projectName = useQuery({
    queryKey: ["project", projectId],
    queryFn: () => api.project.projectControllerFindOneV1(projectId),
  }).data?.data.name;

  const openProjectInfos = () => {
    console.log("Open project infos DIALOG  ");
  };

  function safetyEquipmentsToPolylines(safetyEquipments: SafetyEquipment[]): PolylineEquipment[] {
    return safetyEquipments.map((equipment) => {
      const points = equipment.safetyEquipmentPoints;
      if (!points || points.length === 0) return null;

      const coordinates: LatLngTuple[] = points
      .filter(
          (p) =>
              p.point?.latitude !== undefined &&
              p.point?.longitude !== undefined
      )
      .sort((a, b) => a.rank - b.rank)
      .map((p) => [p.point!.latitude, p.point!.longitude] as LatLngTuple);

      return coordinates.length > 0 ? coordinates : null;
    })
    .filter((polyline): polyline is PolylineEquipment => polyline !== null);
  }

  const handleActiveSafetyEquipmentsChange = useCallback(
      (activeSafetyEquipments: SafetyEquipment[]) => {
        const activeSafetyObstacles = activeSafetyEquipments.filter(
            (activeSafetyEquipment) =>
                activeSafetyEquipment.safetyEquipmentTypeLength?.safetyEquipmentType?.model === "OBSTACLE"
        );

        const safetyObstaclesPositions = safetyEquipmentsToPolylines(activeSafetyObstacles);

        setPolylines(safetyObstaclesPositions);
      },
      []
  );

  return (
    <>
      <div className="flex h-[calc(100vh-4rem)] w-full flex-row">
        {/* Left side */}
        <div className="flex h-full w-1/4 flex-col gap-2 overflow-y-auto p-4">
          {/* ------- MODALE ------- */}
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
                : selectedMode === "point" || selectedMode === "equipment"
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
          {
            selectedMode == 'equipment' && drawingMode &&
              <EquipmentCreationForm points={newPolyline} projectId={projectId} onCancel={handleCancel} onSuccess={handleEquipmentCreated} />
          }
          {
            selectedMode == 'attentionPoint' && drawingMode && newAttentionPointPosition &&
            <AttentionPointCreationForm
                setDrawingMode={setDrawingMode}
                projectId={projectId}
                setNewAttentionPointPosition={setNewAttentionPointPosition}
                pointDto={{ latitude: newAttentionPointPosition[0], longitude: newAttentionPointPosition[1] }}
                attentionPoints={attentionPoints}
                setAttentionPoints={setAttentionPoints}
            />
          }
          {selectedMode === "point" && (
            <>
              <div className="flex-1 min-h-0 overflow-auto">
                {newPointPosition ? (
                  <PointCreationForm
                    latitude={newPointPosition[0]}
                    longitude={newPointPosition[1]}
                    setNewPointPosition={setNewPointPosition}
                    setDrawingMode={setDrawingMode}
                    projectId={projectId}
                  />
                ) : editedPoint ? (
                  <PointUpdateForm
                    editedPoint={editedPoint}
                    setEditedPoint={setEditedPoint}
                    setDrawingMode={setDrawingMode}
                    projectId={projectId}
                  />
                ) : (
                  <PointList
                    pointList={interestPoints}
                    selectedPoint={selectedPoint}
                    setSelectedPoint={setSelectedPoint}
                    setEditedPoint={setEditedPoint}
                    setDrawingMode={setDrawingMode}
                    projectId={projectId}
                  />
                )}
              </div>
            </>
          )}
          <Separator className="bg-black mt-auto" />
          {/* Outlet */}
          <Outlet />
          {/* Les bouttons */}
          <>
            <div className="flex items-center justify-center gap-1 mt-2">
              <Button
                className="bg-blue-600 hover:bg-blue-500 cursor-pointer w-1/2"
                onClick={handlePdfClick}
              >
                <FileDown /> PDF
              </Button>

              <Button
                className="bg-green-600 hover:bg-green-500 cursor-pointer w-1/2"
                onClick={() => console.log("Export Excel")}
              >
                <FileDown /> Excel
              </Button>
            </div>

            <Button variant={"outline"}>
              <Link to={syncUrl}>Synchroniser avec le Mobile</Link>
            </Button>
          </>
        </div>

        {/* Map side */}
        <Separator orientation="vertical" className="bg-black" />
        <div className="flex h-full w-3/4 p-4 flex-col">
          <div className="border-4 border-blue-800 w-full h-3/4">
            <Map
              drawingMode={drawingMode}
              selectedMode={selectedMode}
              searchPosition={searchPosition}
              newCourse={newCourse}
              setNewCourse={setNewCourse}
              newArea={newArea}
              setNewArea={setNewArea}
              newPolyline={newPolyline}
              setNewPolyline={setNewPolyline}
              interestPoints={interestPoints}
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
              newPointPosition={newPointPosition}
              setNewPointPosition={setNewPointPosition}
              editedPoint={editedPoint}
              setEditedPoint={setEditedPoint}
              projectId={projectId}
              polylines={polylines}
              setPolylines={setPolylines}
              courses={courses}
              areas={areas}
              attentionPoints={attentionPoints}
              setAttentionPoints={setAttentionPoints}
              newAttentionPointPosition={newAttentionPointPosition}
              setNewAttentionPointPosition={setNewAttentionPointPosition}
            />
          </div>
          <div className="w-full h-1/4 bg-gray-200">
            <TimelineController
                onActiveSafetyEquipmentsChange={handleActiveSafetyEquipmentsChange} actions={actions} safetyEquipments={safetyEquipments}/>
          </div>
        </div>
      </div>
    </>
  );
}
