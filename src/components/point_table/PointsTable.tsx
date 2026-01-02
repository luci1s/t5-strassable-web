import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

import { type Point, mockPoints } from "./point";
import { PointsTableRow } from "./PointsTableRow";

// ------------------------------------------------------------------
// Mock fetch (à remplacer par API)
// ------------------------------------------------------------------

async function fetchPointsMock(status?: "all" | "traite" | "non_traite") {
  await new Promise((r) => setTimeout(r, 200));

  if (!status || status === "all") return mockPoints;

  if (status === "traite") {
    return mockPoints.filter((p) => p.traite);
  }

  return mockPoints.filter((p) => !p.traite);
}

// ------------------------------------------------------------------
// Table
// ------------------------------------------------------------------

export function PointsTable() {
  const [statusFilter, setStatusFilter] = useState<
    "all" | "traite" | "non_traite"
  >("all");

  const [data, setData] = useState<Point[]>([]);

  useEffect(() => {
    fetchPointsMock(statusFilter).then(setData);
  }, [statusFilter]);

  function handleToggleTraite(id: string) {
    setData((prev) =>
      prev.map((p) => (p.id === id ? { ...p, traite: !p.traite } : p))
    );
  }

  function handleView(id: string) {
    alert(`Voir sur la carte – point ${id}`);
  }

  function handleEdit(id: string) {
    alert(`Modifier le point ${id}`);
  }

  return (
    <div className="space-y-4">
      {/* Filtres */}
      <div className="flex justify-end gap-4">
        <Select
          value={statusFilter}
          onValueChange={(v) =>
            setStatusFilter(v as "all" | "traite" | "non_traite")
          }
        >
          <SelectTrigger className="w-44">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les points</SelectItem>
            <SelectItem value="non_traite">Non traités</SelectItem>
            <SelectItem value="traite">Traités</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12"></TableHead>
            <TableHead>Localisation</TableHead>
            <TableHead>Type équipement</TableHead>
            <TableHead className="w-12"></TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.map((point) => (
            <PointsTableRow
              key={point.id}
              point={point}
              onToggleTraite={handleToggleTraite}
              onView={handleView}
              onEdit={handleEdit}
            />
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
