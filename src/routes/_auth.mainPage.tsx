import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import NavigationMenu from "@/components/navigation-menu";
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
import Map from "@/components/map/Map";
import { useState } from "react";
import type { LatLngTuple } from "leaflet";
import type { Course, Geometry, Area } from "@/types/geometry";
import { FileDown } from "lucide-react";
import { useMapStore } from "@/stores/mapStore.ts";

export const Route = createFileRoute("/_auth/mainPage")({
  component: App,
});

function App() {
  const [newPosition, setNewPosition] = useState<LatLngTuple | null>(null);
  const [savedCourse, setSavedCourse] = useState<Course>([]);
  const [savedArea, setSavedArea] = useState<Area>([]);
  const [course, setCourse] = useState<Course>([]);
  const [area, setArea] = useState<Area>([]);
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

  function exportExcel() {
    console.log("FUNCTION : Exporting to Excel");
  }
  function saveProject() {
    console.log("FUNCTION : Saving Project");
  }

  return (
    <>
      <NavigationMenu />

      {/* Titre centré */}
      <h1 className="mt-4 mb-4 text-center text-5xl font-bold uppercase">
        Dessinez votre parcours
      </h1>

      {/* Conteneur principal qui prend tout l'espace restant */}
      <div className="flex h-[calc(100vh-160px)] w-full flex-row">
        {/* Colonne gauche (1/4) */}
        <div className="flex w-1/4 flex-col gap-2 p-4">
          <SearchBar setNewPosition={setNewPosition} />
          {/* ------------------Buttons Export---------------------------------------- */}

          {/* ------------------Draw Mode Select---------------------------------------- */}
          <div className="flex justify-between items-center gap-2">
            <Select onValueChange={setSelectedMode} disabled={isDrawing}>
              <SelectTrigger className="w-3/4">
                <SelectValue placeholder="Mode" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="parcours">Parcours</SelectItem>
                <SelectItem value="zone">Zone</SelectItem>
              </SelectContent>
            </Select>
            <Button
              disabled={!selectedMode || isDrawing}
              className="cursor-pointer w-1/4"
              onClick={() => {
                setIsDrawing(true);
              }}
            >
              {isDrawing ? "Dessin..." : "Dessiner"}
            </Button>
          </div>

          {/* -------------------- FIN Draw Mode Select-------------------------------------- */}

          {/* -------------------- Outlet -------------------------------------- */}
          <Outlet />

          {/* -------------------- Fin Outlet -------------------------------------- */}

          {/* --------------------  Boutons -------------------------------------- */}
          <Button
            className="bg-yellow-400 hover:bg-yellow-300 cursor-pointer"
            onClick={saveProject}
          >
            <FileDown /> Sauvegarder le projet{" "}
          </Button>

          <Button
            className="bg-blue-600 hover:bg-blue-500 cursor-pointer"
            onClick={triggerScreenshot}
          >
            {" "}
            <FileDown /> Exporter en PDF{" "}
          </Button>

          <Button
            className="bg-green-600 hover:bg-green-500 cursor-pointer"
            onClick={exportExcel}
          >
            <FileDown /> Exporter en Excel{" "}
          </Button>
          <div className="flex aspect-square max-h-full w-full max-w-full flex-col gap-2 rounded-lg  p-4">
            {/* 🔵 Faux item cliquable */}
            <Link
              to="/mainPage/$itemId"
              params={{ itemId: "1" }}
              className="cursor-pointer rounded bg-white p-3 font-medium shadow hover:bg-neutral-100"
            >
              Point d'interet #1
            </Link>

            <Link
              to="/mainPage/$itemId"
              params={{ itemId: "2" }}
              className="cursor-pointer rounded bg-white p-3 font-medium shadow hover:bg-neutral-100"
            >
              Point d'interet #2
            </Link>
          </div>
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
            undoStack={undoStack}
            setUndoStack={setUndoStack}
            redoStack={redoStack}
            setRedoStack={setRedoStack}
            handleCancel={handleCancel}
            handleValidate={handleValidate}
            deleteGeometry={deleteGeometry}
          />{" "}
        </div>
      </div>
    </>
  );
}
