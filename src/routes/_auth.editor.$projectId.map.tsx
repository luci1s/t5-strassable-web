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
import NavBar from "@/components/NavBar";
import InnerNavBar from "@/components/InnerNavBar";

export const Route = createFileRoute("/_auth/editor/$projectId/map")({
  component: RouteComponent,
});

function RouteComponent() {
  const { projectId } = Route.useParams();
  const [newPosition, setNewPosition] = useState<LatLngTuple | null>(null);

  const [savedCourse, setSavedCourse] = useState<Course>([]);
  const [savedArea, setSavedArea] = useState<Area>([]);
  const [course, setCourse] = useState<Course>([]);
  const [area, setArea] = useState<Area>([]);

  const { data: pointListData } = useQuery({
    queryKey: ["projects"],
    queryFn: () =>
      api.interestPoint.interestPointControllerFindAllV1(
        "a1pmpw5yqxppvn5xoab6riu4"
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

  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [undoStack, setUndoStack] = useState<Geometry[]>([]);
  const [redoStack, setRedoStack] = useState<Geometry[]>([]);
  const triggerScreenshot = useMapStore((state) => state.triggerScreenshot);

  const deleteGeometry = () => {
    if (selectedMode == "parcours") {
      setCourse([]);
      setSavedCourse([]);
    }
    if (selectedMode == "zone") {
      setArea([]);
      setSavedArea([]);
    }
  };

  const handleValidate = () => {
    setRedoStack([]);
    setUndoStack([]);
    setSavedCourse(course);
    setSavedArea(area);
    setIsDrawing(false);
  };

  const handleCancel = () => {
    setRedoStack([]);
    setUndoStack([]);
    setCourse(savedCourse);
    setArea(savedArea);
    setIsDrawing(false);
  };

  const handleFinish = () => {
    setIsDrawing(false);
    setNewPointPosition(null);
  };

  function exportExcel() {
    console.log("FUNCTION : Exporting to Excel");
  }
  function saveProject() {
    console.log("FUNCTION : Saving Project");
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
                <NavigationMenuLink href={mapUrl}>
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
                <NavigationMenuLink href={syncUrl}>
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
      <div className="flex h-[calc(100vh-160px)] w-full flex-row">
        {/* Colonne gauche (1/4) */}
        <div className="flex w-1/4 flex-col gap-2 p-4">
          <SearchBar setNewPosition={setNewPosition} />
          {/* ------------------Buttons Export---------------------------------------- */}

          {/* ------------------Draw Mode Select---------------------------------------- */}
          <Separator className="bg-black" />
          <div className="flex justify-between items-center gap-2">
            <Select
              onValueChange={setSelectedMode}
              disabled={isDrawing || editedPoint != null}
            >
              <SelectTrigger className="w-3/4">
                <SelectValue placeholder="Mode" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="parcours">Parcours</SelectItem>
                <SelectItem value="zone">Zone</SelectItem>
                <SelectItem value="point">Points d'intérêts</SelectItem>
              </SelectContent>
            </Select>
            <Button
              disabled={!selectedMode || isDrawing || editedPoint != null}
              className="cursor-pointer w-1/4"
              onClick={() => {
                setIsDrawing(true);
              }}
            >
              {isDrawing
                ? "Dessin..."
                : selectedMode == "point"
                  ? "Ajouter"
                  : "Dessiner"}
            </Button>
          </div>

          {/* -------------------- FIN Draw Mode Select-------------------------------------- */}

          {/* ------------------Interest-Point List---------------------------------------- */}

          {selectedMode == "point" && (
            <>
              <Separator className="bg-black" />
              <div className="flex-1 min-h-0 overflow-auto">
                {newPointPosition ? (
                  <PointCreationForm
                    latitude={newPointPosition[0]}
                    longitude={newPointPosition[1]}
                    setNewPointPosition={setNewPointPosition}
                  />
                ) : editedPoint ? (
                  <PointUpdateForm
                    editedPoint={editedPoint}
                    setEditedPoint={setEditedPoint}
                  />
                ) : (
                  <PointList
                    pointList={pointList}
                    selectedPoint={selectedPoint}
                    setSelectedPoint={setSelectedPoint}
                    setEditedPoint={setEditedPoint}
                  />
                )}
              </div>
            </>
          )}

          {/* -------------------- Outlet -------------------------------------- */}
          <Separator className="bg-black mt-auto" />
          <Outlet />

          {/* -------------------- Fin Outlet -------------------------------------- */}

          {/* --------------------  Boutons -------------------------------------- */}
          <Button
            className="bg-yellow-400 hover:bg-yellow-300 cursor-pointer"
            onClick={saveProject}
          >
            <FileDown /> Sauvegarder le projet
          </Button>

          <Button
            className="bg-blue-600 hover:bg-blue-500 cursor-pointer"
            onClick={triggerScreenshot}
          >
            <FileDown /> Exporter en PDF
          </Button>

          <Button
            className="bg-green-600 hover:bg-green-500 cursor-pointer"
            onClick={exportExcel}
          >
            <FileDown /> Exporter en Excel
          </Button>
          {/* -------------------- FIN Boutons -------------------------------------- */}
        </div>

        {/* CARTE Colonne droite (3/4) */}
        <div className="flex w-3/4 items-center justify-center p-4">
          {/* Carré responsive qui reste un vrai carré */}
          <Map
            isDrawing={isDrawing}
            selectedMode={selectedMode}
            newPosition={newPosition}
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
          />{" "}
        </div>
      </div>
    </>
  );
}
