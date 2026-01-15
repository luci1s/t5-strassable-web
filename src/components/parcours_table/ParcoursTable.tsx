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

import { ParcoursTableRow } from "./ParcoursTableRow";
import { ParcoursEditSheet } from "./ParcoursEditSheet";

export function ParcoursTable({ 
  projectId,
  selectedCourseId,
  onSelectCourse
}: { 
  projectId: string;
  selectedCourseId?: string | null;
  onSelectCourse?: (id: string) => void;
}) {
  const [data, setData] = useState<GetGeometryResponse[]>([]);

  const [sheetOpen, setSheetOpen] = useState(false);
  const [selected, setSelected] = useState<GetGeometryResponse | null>(null);

  async function fetchParcours() {
    try {
      const res = await api.geometry.geometryControllerFindAllV2(projectId);
      const geometries = res.data ?? [];

      const routes = geometries
        .filter((g) => g.type === "ROUTE" && !!g.route)
        .sort((a, b) => {
          const da = new Date(a.route!.startAt).getTime();
          const db = new Date(b.route!.startAt).getTime();
          return db - da;
        });

      setData(routes);
    } catch (e) {
      console.error("Erreur chargement parcours:", e);
      setData([]);
    }
  }

  useEffect(() => {
    fetchParcours();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId]);

  function handleEdit(id: string) {
    const p = data.find((x) => x.id === id);
    if (!p) return;
    setSelected(p);
    setSheetOpen(true);
  }

  async function handleSave(updated: GetGeometryResponse) {
    setData((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  }

  function handleView(id: string) {
    alert(`Voir le parcours sur la carte: ${id}`);
  }

  async function handleDelete(id: string) {
    try {
      await api.geometry.geometryControllerRemoveV2(projectId, id);
      setData((prev) => prev.filter((p) => p.id !== id));
    } catch (e) {
      console.error("Erreur suppression parcours:", e);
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
            <TableHead>Début</TableHead>
            <TableHead className="text-right"></TableHead>
          </TableHeader>

          <TableBody>
            {data.map((p) => (
              <ParcoursTableRow
                key={p.id}
                parcours={p}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onViewMap={handleView}
                isSelected={selectedCourseId === p.id}
                onSelect={onSelectCourse ? () => onSelectCourse(p.id === selectedCourseId ? "" : p.id) : undefined}
              />
            ))}
          </TableBody>
        </Table>
      </div>

      <ParcoursEditSheet
        projectId={projectId}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        parcours={selected}
        onSave={handleSave}
      />
    </>
  );
}
