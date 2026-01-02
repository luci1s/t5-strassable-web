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

import { type Parcours, mockParcours } from "./parcours";
import { ParcoursTableRow } from "./ParcoursTableRow";
import { ParcoursEditSheet } from "./ParcoursEditSheet";

/**
 * (A CHANGER PLUS TARD)
 * Fonction simulant un appel API
 * Ici on ne filtre rien, mais la signature est prête
 */
async function fetchParcoursMock() {
  await new Promise((r) => setTimeout(r, 200));
  return mockParcours;
}

export function ParcoursTable() {
  const [data, setData] = useState<Parcours[]>([]);

  const [sheetOpen, setSheetOpen] = useState(false);
  const [selectedParcours, setSelectedParcours] = useState<Parcours | null>(
    null
  );

  useEffect(() => {
    fetchParcoursMock().then(setData);
  }, []);

  function handleEdit(id: string) {
    const p = data.find((p) => p.id === id);
    if (!p) return;
    setSelectedParcours(p);
    setSheetOpen(true);
  }

  function handleSave(updated: Parcours) {
    console.log("Parcours mis à jour:", updated);
    setData((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  }

  function handleView(id: string) {
    alert(`Voir le parcours sur la carte: ${id}`);
  }

  function handleDelete(id: string) {
    setData((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <>
      <div className="space-y-4">
        {/* Placeholder pour futurs filtres (date, couleur, etc.) */}
        <div className="flex justify-end gap-4">
          <Select disabled>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filtres à venir" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Table>
          <TableHeader>
            <TableHead>Nom</TableHead>
            <TableHead>Début</TableHead>
          </TableHeader>

          <TableBody>
            {data.map((p) => (
              <ParcoursTableRow
                key={p.id}
                parcours={p}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onViewMap={handleView}
              />
            ))}
          </TableBody>
        </Table>
      </div>

      <ParcoursEditSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        parcours={selectedParcours}
        onSave={handleSave}
      />
    </>
  );
}
