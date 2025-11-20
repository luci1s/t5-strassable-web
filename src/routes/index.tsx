import { createFileRoute } from "@tanstack/react-router";
import NavigationMenu from "@/components/navigation-menu";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import Map from "@/components/map/Map";
import { Course } from "@/types/course";
import { LatLngTuple } from "leaflet";
import SearchBar from "@/components/SearchBar";

/*
 * Update this page to modify your home page.
 */

function HomePage() {
  const [addingMode, setAddingMode] = useState<boolean>(false);
  const [newPosition, setNewPosition] = useState<LatLngTuple>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [newCourse, setNewCourse] = useState<Course>([]);

  const [selectedMode, setselectedMode] = useState<string>("");

  const handleValidate = () => {
    setCourses((prev) => [...prev, newCourse]);
    setNewCourse([]);
    setAddingMode(false);
  };

  const handleCancel = () => {
    setNewCourse([]);
    setAddingMode(false);
  };

  function functionTransferToPhones() {
    console.log("FONCTION Transfer to Phones");
  }

  function functionExportExcel() {
    console.log("FONCTION Export Excel");
  }

  function functionExportPDF() {
    console.log("FONCTION Export PDF");
  }
  function functionDraw() {
    console.log("FONCTION Draw : mode " + selectedMode);
  }

  return (
    <>
      <NavigationMenu />

      {/* Titre centré */}
      <h1 className="mt-4 mb-4 text-center text-5xl font-bold uppercase">
        Acceuil
      </h1>

      {/* Conteneur principal qui prend tout l'espace restant */}
      <div className="flex h-[calc(100vh-160px)] w-full flex-row">
        {/* Colonne gauche (1/4) */}
        <div className="flex w-1/4 flex-col gap-2 p-4">
          <SearchBar setNewPosition={setNewPosition} />

          <Separator className="bg-red-300" />

          {/* ------------------Buttons Export---------------------------------------- */}
          <Button className="bg-green-500" onClick={functionExportExcel}>
            Export Excel
          </Button>
          <Button className="bg-blue-500" onClick={functionExportPDF}>
            Export PDF
          </Button>
          <Button className="bg-red-500" onClick={functionTransferToPhones}>
            Transfer To phones
          </Button>
          {/* ------------------Draw Mode Select---------------------------------------- */}
          <Separator className="bg-red-300" />
          <Select onValueChange={setselectedMode}>
            <SelectTrigger>
              <SelectValue placeholder="Mode" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="parcours">Parcours</SelectItem>
              {/* <SelectItem value="polygone">Polygone</SelectItem> */}
            </SelectContent>
          </Select>
          <Button onClick={functionDraw}>Draw</Button>
          {/* --------------------Draw Mode Select-------------------------------------- */}
          <Separator className="bg-red-300" />
        </div>

        {/* CARTE Colonne droite (3/4) */}
        <div className="flex w-3/4 items-center justify-center p-4">
          {/* Carré responsive qui reste un vrai carré */}
          <Map
            addingMode={addingMode}
            newPosition={newPosition}
            courses={courses}
            newCourse={newCourse}
            setNewCourse={setNewCourse}
          />{" "}
        </div>
      </div>
    </>
  );
}

export const Route = createFileRoute("/")({
  component: HomePage,
});
