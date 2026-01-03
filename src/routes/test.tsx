import { createFileRoute } from "@tanstack/react-router";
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
import { AppWindowIcon, CodeIcon } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { mockEquipments } from "@/components/equipments_table/equipement";
import ListViewer from "@/components/ListViewer";
import { EquipmentTable } from "@/components/equipments_table/EquipmentTable";
import { ParcoursTable } from "@/components/parcours_table/ParcoursTable";
import { PointsTable } from "@/components/point_table/PointsTable";
import NavBar from "@/components/NavBar";
import { DateAndTimePicker } from "@/components/DateAndTimePicker";

export const Route = createFileRoute("/test")({
  component: RouteComponent,
});

function RouteComponent() {
  const projectId = "projectName";

  const [searchPosition, setSearchPosition] = useState<LatLngTuple | null>(
    null
  );

  const [editedPoint, setEditedPoint] = useState<InterestPoint | null>(null);

  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [drawingMode, setDrawingMode] = useState<string | null>(null);

  const handleButtonClick = () => {
    if (selectedMode === "point") {
      setDrawingMode("createPoint");
    } else if (selectedMode === "course") {
      setDrawingMode("course");
    } else if (selectedMode === "area") {
      setDrawingMode("area");
    }
  };

  const projectName = useQuery({
    queryKey: ["project", projectId],
    queryFn: () => api.project.projectControllerFindOneV1(projectId),
  }).data?.data.name;

  const handleEdit = (id: string) => {
    alert("Edit equipment with ID: " + id);
  };

  const handleDelete = (id: string) => {
    alert("Delete equipment with ID: " + id);
  };

  const handleView = (id: string) => {
    alert("View equipment with ID: " + id);
  };

  const [colis, setColis] = useState({
    id: "123",
    nom: "Colis fragile",
    dateLivraison: new Date(), // Date actuelle par défaut
    adresse: "123 Rue de Paris",
  });

  const handleDateChange = (date: Date | undefined) => {
    if (date) {
      setColis((prev) => ({
        ...prev,
        dateLivraison: date,
      }));
    }
  };
  return (
    <>
      <NavBar />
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
                <SelectItem value="point">Points d&apos;intérêt</SelectItem>
              </SelectContent>
            </Select>

            <Button
              disabled={
                !selectedMode || drawingMode !== null || editedPoint != null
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
          <Separator className="m-1" />

          <>
            {/* DataTables */}
            <div className="flex-1 min-h-0 overflow-auto">
              <div className="flex w-full max-w-sm flex-col gap-6">
                <Tabs defaultValue="equipments">
                  <TabsList>
                    <TabsTrigger value="equipments">Equipements</TabsTrigger>
                    <TabsTrigger value="parcours">Parcours</TabsTrigger>
                    <TabsTrigger value="zones">Zones</TabsTrigger>
                    <TabsTrigger value="points">Points</TabsTrigger>
                  </TabsList>
                  <TabsContent value="equipments">
                    <EquipmentTable />
                  </TabsContent>
                  <TabsContent value="parcours">
                    <ParcoursTable />
                  </TabsContent>
                  <TabsContent value="zones">
                    <Card className="p-4">Zones table</Card>
                  </TabsContent>
                  <TabsContent value="points">
                    <PointsTable />
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          </>
          <Separator className="bg-black mt-auto" />

          {/* Les bouttons */}
          <>
            <div className="flex items-center justify-center gap-1 mt-2">
              <Button
                className="bg-blue-600 hover:bg-blue-500 cursor-pointer w-1/2"
                onClick={() => console.log("Export PDF")}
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

            <Button variant={"outline"}>test</Button>
          </>
        </div>

        {/* Map side */}
        <Separator orientation="vertical" className="bg-black" />
        <div className="flex h-full w-3/4 p-4">
          <div className="container mx-auto p-6">
            <h1 className="text-2xl font-bold mb-6">Gestion de livraison</h1>

            <div className="max-w-2xl space-y-6">
              <div className="p-6 border rounded-lg">
                <h2 className="text-xl font-semibold mb-4">
                  Modifier la livraison
                </h2>

                <DateAndTimePicker
                  value={colis.dateLivraison}
                  onChange={handleDateChange}
                  dateLabel="Date de livraison"
                  timeLabel="Heure de livraison"
                  placeholder="Choisir la date"
                  showSeconds={false}
                />

                <div className="mt-6">
                  <h3 className="font-medium mb-2">Détails du colis :</h3>
                  <pre className="bg-muted p-4 rounded-md text-sm">
                    {JSON.stringify(colis, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
