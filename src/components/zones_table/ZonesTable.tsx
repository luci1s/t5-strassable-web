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

import { api } from "@/lib/api";
import type { GetGeometryResponse } from "@/api";

import { ZonesTableRow } from "./ZonesTableRow";
import { ZonesEditSheet } from "./ZonesEditSheet";

export function ZonesTable({ 
  projectId,
  selectedAreaId,
  onSelectArea
}: { 
  projectId: string;
  selectedAreaId?: string | null;
  onSelectArea?: (id: string) => void;
}) {
  const [data, setData] = useState<GetGeometryResponse[]>([]);

  const [sheetOpen, setSheetOpen] = useState(false);
  const [selected, setSelected] = useState<GetGeometryResponse | null>(null);

  async function fetchZones() {
    try {
      const res = await api.geometry.geometryControllerFindAllV2(projectId);
      const geometries = res.data ?? [];

      const zones = geometries
        .filter((g) => g.type === "AREA")
        .sort((a, b) => {
          const da = new Date(a.createdAt).getTime();
          const db = new Date(b.createdAt).getTime();
          return db - da;
        });

      setData(zones);
    } catch (e) {
      console.error("Erreur chargement zones:", e);
      setData([]);
    }
  }

  useEffect(() => {
    fetchZones();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId]);

  function handleEdit(id: string) {
    const z = data.find((x) => x.id === id);
    if (!z) return;
    setSelected(z);
    setSheetOpen(true);
  }

  async function handleSave(updated: GetGeometryResponse) {
    setData((prev) => prev.map((z) => (z.id === updated.id ? updated : z)));
  }

  function handleView(id: string) {
    alert(`Voir la zone sur la carte: ${id}`);
  }

  async function handleDelete(id: string) {
    try {
      await api.geometry.geometryControllerRemoveV2(projectId, id);
      setData((prev) => prev.filter((z) => z.id !== id));
    } catch (e) {
      console.error("Erreur suppression zone:", e);
    }
  }

  return (
    <>
      <div className="space-y-4">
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
            <TableHead>Date de création</TableHead>
            <TableHead className="text-right"></TableHead>
          </TableHeader>

          <TableBody>
            {data.map((z) => (
              <ZonesTableRow
                key={z.id}
                zone={z}
                onEdit={handleEdit}
                onDelete={handleDelete}
                isSelected={selectedAreaId === z.id}
                onSelect={onSelectArea ? () => onSelectArea(z.id === selectedAreaId ? "" : z.id) : undefined}
              />
            ))}
          </TableBody>
        </Table>
      </div>

      <ZonesEditSheet
        projectId={projectId}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        zone={selected}
        onSave={handleSave}
      />
    </>
  );
}
