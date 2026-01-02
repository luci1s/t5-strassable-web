import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import SearchBar from "@/components/SearchBar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Map from "@/components/map/Map";
import { useState } from "react";
import type { LatLngTuple } from "leaflet";
import type { Course, Geometry, Area } from "@/types/geometry";
import { FileDown, InfoIcon, MapIcon, WifiSyncIcon } from "lucide-react";
import { useMapStore } from "@/stores/mapStore.ts";
import type { InterestPoint } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api.ts";
import PointCreationForm from "@/components/interest-points/PointCreationForm";
import PointUpdateForm from "@/components/interest-points/PointUpdateForm.tsx";
import PointList from "@/components/interest-points/PointList.tsx";
import {type EquipmentType} from "@/data/equipment.ts";
import ModeSelector from "@/components/ModeSelector.tsx";
import EquipmentSelector from "@/components/EquipmentSelector.tsx";

export const Route = createFileRoute("/_auth/editor/$projectId/map")({
  component: RouteComponent,
});

function RouteComponent() {
  const { projectId } = Route.useParams();

  const [searchPosition, setSearchPosition] = useState<LatLngTuple | null>(
    null
  );
  const [savedCourse, setSavedCourse] = useState<Course>([]);
  const [savedArea, setSavedArea] = useState<Area>([]);
  const [savedPolylines, setSavedPolylines] = useState<[LatLngTuple, LatLngTuple][]>([]);
  const [course, setCourse] = useState<Course>([]);
  const [area, setArea] = useState<Area>([]);
  const [polylines, setPolylines] = useState<[LatLngTuple, LatLngTuple][]>([]);

  const { data: pointListData } = useQuery({
    queryKey: ["interestPoints", projectId],
    queryFn: () =>
      api.interestPoint.interestPointControllerFindAllV1(projectId),
  });
  const pointList: InterestPoint[] = pointListData?.data ?? [];

  const [selectedPoint, setSelectedPoint] = useState<InterestPoint | null>(
    null
  );
  const [newPointPosition, setNewPointPosition] = useState<LatLngTuple | null>(
    null
  );
  const [editedPoint, setEditedPoint] = useState<InterestPoint | null>(null);
  const [selectedEquipment, setSelectedEquipment] = useState<EquipmentType | null>(null);

  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [drawingMode, setDrawingMode] = useState<string | null>(null);

  const [undoStack, setUndoStack] = useState<Geometry[]>([]);
  const [redoStack, setRedoStack] = useState<Geometry[]>([]);
  const triggerScreenshot = useMapStore((state) => state.triggerScreenshot);

  const deleteGeometry = () => {
    if (selectedMode == "course") {
      setCourse([]);
      setSavedCourse([]);
    }
    if (selectedMode == "area") {
      setArea([]);
      setSavedArea([]);
    }
  };

  const handleValidate = () => {
    setRedoStack([]);
    setUndoStack([]);
    setSavedCourse(course);
    setSavedArea(area);
    setSavedPolylines(polylines);
    setDrawingMode(null);
  };

  const handleCancel = () => {
    setRedoStack([]);
    setUndoStack([]);
    setCourse(savedCourse);
    setArea(savedArea);
    setPolylines(savedPolylines);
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
      setDrawingMode("equipment");
    }
  };

  const mapUrl = `/editor/${projectId}/map`;
  const syncUrl = `/editor/${projectId}/app-connect`;

  const projectName = useQuery({
    queryKey: ["project", projectId],
    queryFn: () => api.project.projectControllerFindOneV1(projectId),
  }).data?.data.name;

  const openProjectInfos = () => {
    console.log("Open project infos DIALOG  ");
  };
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
          <SearchBar searchPosition={searchPosition} setSearchPosition={setSearchPosition}/>
          <div className="flex justify-between items-center gap-2">
            <ModeSelector
                selectedMode={selectedMode}
                onModeChange={setSelectedMode}
                disabled={drawingMode !== null || editedPoint != null}
            />
            <Button
                disabled={ !selectedMode || drawingMode !== null || editedPoint != null || (selectedMode == 'equipment' && !selectedEquipment) }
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
            {
              selectedMode == 'equipment' &&
              <div>
                <EquipmentSelector
                    selectedEquipment={selectedEquipment}
                    onEquipmentChange={setSelectedEquipment}
                    disabled={drawingMode !== null || editedPoint != null}
                />
              </div>
            }
          <Separator className="m-1" />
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
                        pointList={pointList}
                        selectedPoint={selectedPoint}
                        setSelectedPoint={setSelectedPoint}
                        setEditedPoint={setEditedPoint}
                        setDrawingMode={setDrawingMode}
                        projectId={projectId}
                    />
                )}
              </div>
            </>
          <Separator className="bg-black mt-auto" />
          {/* Outlet */}
          <Outlet />
          {/* Les bouttons */}
          <>
            <div className="flex items-center justify-center gap-1 mt-2">
              <Button
                className="bg-blue-600 hover:bg-blue-500 cursor-pointer w-1/2"
                onClick={triggerScreenshot}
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
        <div className="flex h-full w-3/4 p-4">
          <Map
            drawingMode={drawingMode}
            selectedMode={selectedMode}
            searchPosition={searchPosition}
            course={course}
            setCourse={setCourse}
            area={area}
            setArea={setArea}
            pointList={pointList}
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
          />
        </div>
      </div>
    </>
  );
}
