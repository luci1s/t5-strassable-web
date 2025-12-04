import { createFileRoute, Outlet } from "@tanstack/react-router";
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
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import Map from "@/components/map/Map";
import { useState } from "react";
import type { LatLngTuple } from "leaflet";
import type { Course, Geometry, Area } from "@/types/geometry";
import { FileDown, MapIcon, WifiSyncIcon } from "lucide-react";
import { useMapStore } from "@/stores/mapStore.ts";
import type { InterestPoint } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api.ts";
import PointCreationForm from "@/components/interest-points/PointCreationForm";
import PointUpdateForm from "@/components/interest-points/PointUpdateForm.tsx";
import PointList from "@/components/interest-points/PointList.tsx";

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
  const [course, setCourse] = useState<Course>([]);
  const [area, setArea] = useState<Area>([]);

  const { data: pointListData } = useQuery({
    queryKey: ["projects"],
    queryFn: () =>
      api.interestPoint.interestPointControllerFindAllV1(
        projectId
      ),
  });
  const pointList: InterestPoint[] = pointListData?.data ?? [];

  const [selectedPoint, setSelectedPoint] = useState<InterestPoint | null>(
    null
  );
  const [newPointPosition, setNewPointPosition] = useState<LatLngTuple | null>(
    null
  );
  const [editedPoint, setEditedPoint] = useState<InterestPoint | null>(null);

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
    setDrawingMode(null);
  };

  const handleCancel = () => {
    setRedoStack([]);
    setUndoStack([]);
    setCourse(savedCourse);
    setArea(savedArea);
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
    }
  };

  function exportExcel() {
    console.log("FUNCTION : Exporting to Excel");
  }

  console.log("Current projectId : " + projectId);

  const mapUrl = `/editor/${projectId}/map`;
  const syncUrl = `/editor/${projectId}/app-connect`;

  return (
    <>
      {/* InnerNAvBar */}
      <header className="border-b px-4 md:px-6">
        <div className="flex h-16 items-center justify-center">
          {/* Menu centré */}
          <NavigationMenu>
            <NavigationMenuList className="gap-6">
              {/* Lien Map */}
              <NavigationMenuItem>
                <NavigationMenuLink
                  className="flex-row items-center gap-2 py-1.5 font-medium text-foreground hover:text-primary"
                  href={mapUrl}
                >
                  <MapIcon
                    aria-hidden="true"
                    className="text-muted-foreground/80"
                    size={16}
                  />
                  <span>Map</span>
                </NavigationMenuLink>
              </NavigationMenuItem>

              {/* Lien Sync */}
              <NavigationMenuItem>
                <NavigationMenuLink
                  className="flex-row items-center gap-2 py-1.5 font-medium text-foreground hover:text-primary"
                  href={syncUrl}
                >
                  <WifiSyncIcon
                    aria-hidden="true"
                    className="text-muted-foreground/80"
                    size={16}
                  />
                  <span>Sync avec le mobile</span>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </header>
      {/* Conteneur principal qui prend tout l'espace restant */}
      <div className="flex h-[calc(100vh-4rem)] w-full flex-row">
        {/* Colonne gauche (1/4) */}
        <div className="flex h-full w-1/4 flex-col gap-2 overflow-y-auto p-4">
          <SearchBar
            searchPosition={searchPosition}
            setSearchPosition={setSearchPosition}
          />
          <Separator className="bg-black" />
          <div className="flex justify-between items-center gap-2">
            <Select
              onValueChange={setSelectedMode}
              disabled={drawingMode !== null || editedPoint != null}
            >
              <SelectTrigger className="w-3/4">
                <SelectValue placeholder="Mode" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="course">Parcours</SelectItem>
                <SelectItem value="area">Zone</SelectItem>
                <SelectItem value="point">Points d'intérêts</SelectItem>
              </SelectContent>
            </Select>
            <Button
              disabled={
                !selectedMode || drawingMode !== null || editedPoint != null
              }
              className="cursor-pointer w-1/4"
              onClick={handleButtonClick}
            >
              {drawingMode !== null
                ? "Dessin..."
                : selectedMode == "point"
                  ? "Ajouter"
                  : "Dessiner"}
            </Button>
          </div>

          {selectedMode == "point" && (
            <>
              <Separator className="bg-black" />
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
          )}

          <Separator className="bg-black mt-auto" />
          <Outlet />

          <div className="flex items-center justify-center gap-1">
            <Button
              className="bg-blue-600 hover:bg-blue-500 cursor-pointer w-1/2"
              onClick={triggerScreenshot}
            >
              <FileDown /> Exporter en PDF
            </Button>

            <Button
              className="bg-green-600 hover:bg-green-500 cursor-pointer w-1/2"
              onClick={exportExcel}
            >
              <FileDown /> Exporter en Excel
            </Button>
          </div>
        </div>

        {/* Colonne droite (3/4) - Carte */}
        <div className="flex h-full w-3/4 p-4">
          <div className="h-full w-full">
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
            />
          </div>
        </div>
      </div>
    </>
  );
}
