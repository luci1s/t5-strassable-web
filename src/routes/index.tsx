import { createFileRoute } from "@tanstack/react-router";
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
import type { Course, Geometry } from "@/types/layers";
import { Check, CircleX, FileDown, Camera } from "lucide-react";
import { useMapStore } from "@/stores/mapStore.ts";

export const Route = createFileRoute("/")({
  component: App,
});


function App() {
  const [newPosition, setNewPosition] = useState<LatLngTuple | null>(null);
  const [savedCourse, setSavedCourse] = useState<Course>([]);
  const [course, setCourse] = useState<Course>([]);
  const [polygon, setPolygon] = useState<Geometry>([]);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [selectedMode, setSelectedMode] = useState<string>("");
  const triggerScreenshot = useMapStore((state) => state.triggerScreenshot);

  const handleValidate = () => {
    setSavedCourse(course);
    setIsDrawing(false);
  };

  const handleCancel = () => {
    setCourse(savedCourse);
    setIsDrawing(false);
  };

  const handleDraw = () => {
    switch (selectedMode) {
      case "parcours":
        setIsDrawing(true);
        break;
      case "zone":
        setIsDrawing(true);
        break;
      default:
        console.warn("Mode non reconnu");
    }
  };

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
          <Separator />
          {/* ------------------Buttons Export---------------------------------------- */}

          {/* ------------------Draw Mode Select---------------------------------------- */}
          <Separator className="bg-red-300 " />
          <Select onValueChange={setSelectedMode}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Mode" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="parcours">Parcours</SelectItem>
              <SelectItem value="zone">Zone</SelectItem>
            </SelectContent>
          </Select>
          {isDrawing ? (
            <div className="flex gap-2 w-full">
              <Button
                className="bg-black w-1/2 cursor-pointer"
                onClick={() => {
                  handleCancel();
                }}
              >
                <CircleX />
                Annuler
              </Button>
              <Button
                className="bg-black w-1/2 cursor-pointer"
                onClick={() => {
                  handleValidate();
                }}
              >
                <Check />
                Valider
              </Button>
            </div>
          ) : (
            <Button
              className="cursor-pointer"
              onClick={() => {
                handleDraw();
              }}
            >
              Draw
            </Button>
          )}
          {/* --------------------Draw Mode Select-------------------------------------- */}
          <Separator className="bg-red-300" />
          <Button
            className="bg-blue-600 hover:bg-blue-500 cursor-pointer"
            onClick={triggerScreenshot}
          >
            {" "}
            <FileDown /> Exporter en PDF{" "}
          </Button>
        </div>

        {/* CARTE Colonne droite (3/4) */}
        <div className="flex w-3/4 items-center justify-center p-4">
          {/* Carré responsive qui reste un vrai carré */}
          <Map
            isDrawing={isDrawing}
            newPosition={newPosition}
            course={course}
            setCourse={setCourse}
            selectedMode={selectedMode}
            polygon={polygon}
            setPolygon={setPolygon}
          />{" "}
        </div>
      </div>
    </>
  );
}
