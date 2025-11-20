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
import {Check, CircleX} from "lucide-react";

/*
 * Update this page to modify your home page.
 */

function HomePage() {
  const [newPosition, setNewPosition] = useState<LatLngTuple | null>(null);
  const [savedCourse, setSavedCourse] = useState<Course>([]);
  const [course, setCourse] = useState<Course>([]);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [selectedMode, setSelectedMode] = useState<string>("");

  const handleValidate = () => {
    setSavedCourse(course);
    setIsDrawing(false);
  };

  const handleCancel = () => {
    setCourse(savedCourse);
    setIsDrawing(false);
  };

  const handleDraw = () => {
    if (selectedMode == 'course') {
      setIsDrawing(true);
    }
  }

  function functionTransferToPhones() {
    console.log("FONCTION Transfer to Phones");
  }

  function functionExportExcel() {
    console.log("FONCTION Export Excel");
  }

  function functionExportPDF() {
    console.log("FONCTION Export PDF");
  }

  return (
    <>
      <NavigationMenu />

      {/* Titre centré */}
      <h1 className="mt-4 mb-4 text-center text-5xl font-bold uppercase">
        Accueil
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
          <Select onValueChange={setSelectedMode}>
            <SelectTrigger>
              <SelectValue placeholder="Mode" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="course">Parcours</SelectItem>
              {/* <SelectItem value="polygone">Polygone</SelectItem> */}
            </SelectContent>
          </Select>
          {
            isDrawing ?
                <div className='flex gap-2 w-full'>
                  <Button className='bg-black w-1/2' onClick={() => { handleCancel(); }}><CircleX/>Annuler</Button>
                  <Button className='bg-black w-1/2' onClick={() => { handleValidate(); }}><Check/>Valider</Button>
                </div> :
                <Button onClick={() => { handleDraw(); }}>Draw</Button>
          }
          {/* --------------------Draw Mode Select-------------------------------------- */}
          <Separator className="bg-red-300" />
        </div>

        {/* CARTE Colonne droite (3/4) */}
        <div className="flex w-3/4 items-center justify-center p-4">
          {/* Carré responsive qui reste un vrai carré */}
          <Map isDrawing={isDrawing} newPosition={newPosition} course={course} setCourse={setCourse}/>
          {" "}
        </div>
      </div>
    </>
  );
}

export const Route = createFileRoute("/")({
  component: HomePage,
});
