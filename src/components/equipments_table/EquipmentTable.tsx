import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
} from "@/components/ui/table";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { type Equipment, mockEquipments_ONLY } from "./equipement";
import { EquipmentTableRow } from "./EquipmentTableRow";
import { EquipmentEditSheet } from "./EquipmentEditSheet";

// Les fonctions sont à modifier pour faire de vrais appels API etc.

async function fetchEquipmentMock(
  action?: "pose" | "retrait" | "all",
  type?: string | "all"
) {
  // (A CHANGER) fonction simulant un appel API filtrant les équipements par action et type
  await new Promise((r) => setTimeout(r, 200));
  let filtered = mockEquipments_ONLY;
  if (action && action !== "all") {
    filtered = filtered.filter((e) => e.action === action);
  }
  if (type && type !== "all") {
    filtered = filtered.filter((e) => e.type === type); // Assume que Equipment a une propriété 'type'
  }
  return filtered;
}

export function EquipmentTable() {
  const [actionFilter, setActionFilter] = useState<"all" | "pose" | "retrait">(
    "all"
  );
  const [typeFilter, setTypeFilter] = useState<
    | "gba"
    | "bloc_beton"
    | "vauban"
    | "heras"
    | "obstacle"
    | "engin_blocage"
    | "all"
  >("all");

  const [data, setData] = useState<Equipment[]>([]);

  const [sheetOpen, setSheetOpen] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(
    null
  );

  useEffect(() => {
    fetchEquipmentMock(actionFilter, typeFilter).then(setData);
  }, [actionFilter, typeFilter]);

  function handleEdit(id: string) {
    const eq = data.find((e) => e.id === id);
    if (!eq) return;
    setSelectedEquipment(eq);
    setSheetOpen(true);
  }

  function handleSave(updated: Equipment) {
    setData((prev) => prev.map((e) => (e.id === updated.id ? updated : e)));
  }
  function handleView(id: string) {
    alert(`Viewing on Map equipment ID: ${id}`);
  }

  return (
    <>
      <div className="space-y-4">
        <div className="flex justify-evenly gap-4">
          <Select
            value={typeFilter}
            onValueChange={(v) => setTypeFilter(v as any)}
          >
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les types</SelectItem>
              <SelectItem value="gba">GBA</SelectItem>
              <SelectItem value="bloc_beton">Bloc Béton</SelectItem>
              <SelectItem value="vauban">Vauban</SelectItem>
              <SelectItem value="heras">Heras</SelectItem>
              <SelectItem value="obstacle">Obstacle</SelectItem>
              <SelectItem value="engin_blocage">Engin Blocage</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={actionFilter}
            onValueChange={(v) => setActionFilter(v as any)}
          >
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Quelle action ?</SelectItem>
              <SelectItem value="pose">Pose</SelectItem>
              <SelectItem value="retrait">Retrait</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Table>
          <TableHeader>
            <TableHead>Type d’équipement</TableHead>
            <TableHead>Date de pose</TableHead>
          </TableHeader>
          <TableBody>
            {data.map((e) => (
              <EquipmentTableRow
                key={e.id}
                equipment={e}
                onEdit={handleEdit}
                onView={handleView}
              />
            ))}
          </TableBody>
        </Table>
      </div>

      <EquipmentEditSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        equipment={selectedEquipment}
        onSave={handleSave}
      />
    </>
  );
}
