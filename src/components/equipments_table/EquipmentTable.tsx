// EquipmentTable.tsx
import { useMemo, useState } from "react";
import { Table, TableBody, TableHead, TableHeader } from "@/components/ui/table";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

import type {
  GetAllSafetyEquipmentsResponse,
  GetSafetyEquipmentTypeResponse,
} from "@/api";

import { EquipmentTableRow } from "./EquipmentTableRow";
import { EquipmentEditSheet } from "./EquipmentEditSheet";

type Props = {
  projectId: string;
  selectedPolylineIndex?: number | null;
  onSelectPolyline?: (index: number) => void;
};

export type UiEquipment = {
  id: string;
  safetyEquipmentTypeLengthId: string;
  label: string;
  count: number;

  // ✅ vraies dates métier
  setAt: Date;
  unsetAt: Date;

  // ✅ teams métier
  setTeamId: string | null;
  unsetTeamId: string | null;

  points: Array<{ latitude: number; longitude: number; rank: number }>;
};

type TypeOption = { id: string; label: string };

function buildTypeOptions(types: GetSafetyEquipmentTypeResponse[]): TypeOption[] {
  return (types ?? []).flatMap((t) =>
    (t.lengths ?? []).map((len) => ({
      id: len.id,
      label: `${t.name} — ${len.length}m`,
    }))
  );
}

function mapEquipment(e: GetAllSafetyEquipmentsResponse): UiEquipment {
  const label = `${e.safetyEquipmentTypeLength.safetyEquipmentType.name} — ${e.safetyEquipmentTypeLength.length}m`;

  const points = (e.safetyEquipmentPoints ?? [])
    .slice()
    .sort((a, b) => (a.rank ?? 0) - (b.rank ?? 0))
    .map((p) => ({
      latitude: p.point.latitude,
      longitude: p.point.longitude,
      rank: p.rank ?? 0,
    }));

  // ✅ source of truth : actions[]
  const setAction = (e.actions ?? []).find((a) => a.type === "SET");
  const unsetAction = (e.actions ?? []).find((a) => a.type === "UNSET");

  // fallback “safe” si jamais action manquante (devrait pas arriver si ton backend crée toujours SET+UNSET)
  const setAtIso = setAction?.realizedAt ?? e.createdAt;
  const unsetAtIso = unsetAction?.realizedAt ?? e.updatedAt;

  return {
    id: e.id,
    safetyEquipmentTypeLengthId: e.safetyEquipmentTypeLengthId,
    label,
    count: e.safetyEquipmentTypeLengthCount,

    setAt: new Date(setAtIso),
    unsetAt: new Date(unsetAtIso),

    setTeamId: setAction?.teamId ?? null,
    unsetTeamId: unsetAction?.teamId ?? null,

    points,
  };
}

export function EquipmentTable({ 
  projectId,
  selectedPolylineIndex,
  onSelectPolyline
}: Props) {
  const qc = useQueryClient();

  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState<UiEquipment | null>(
    null
  );

  // 1) Types via API
  const { data: typesRes } = useQuery({
    queryKey: ["safetyEquipmentTypes"],
    queryFn: () => api.safetyEquipmentType.safetyEquipmentTypeControllerFindAllV2(),
  });

  const typeOptions = useMemo(() => {
    const list = (typesRes?.data ?? []) as GetSafetyEquipmentTypeResponse[];
    return buildTypeOptions(list);
  }, [typesRes]);

  // 2) Equipements via API
  const { data: eqRes } = useQuery({
    queryKey: ["safetyEquipments", projectId],
    queryFn: () =>
      api.safetyEquipment.safetyEquipmentControllerFindAllV2(projectId),
  });

  const data: UiEquipment[] = useMemo(() => {
    const raw = (eqRes?.data ?? []) as GetAllSafetyEquipmentsResponse[];
    const mapped = raw.map(mapEquipment);

    if (typeFilter === "all") return mapped;
    return mapped.filter((e) => e.safetyEquipmentTypeLengthId === typeFilter);
  }, [eqRes, typeFilter]);

  const deleteMutation = useMutation({
    mutationFn: (id: string) =>
      api.safetyEquipment.safetyEquipmentControllerRemoveV2(projectId, id),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["safetyEquipments", projectId] }),
  });

  function handleEdit(id: string) {
    const eq = data.find((e) => e.id === id);
    if (!eq) return;
    setSelectedEquipment(eq);
    setSheetOpen(true);
  }

  function handleView(id: string) {
    alert(`Viewing on Map equipment ID: ${id}`);
  }

  function handleDelete(id: string) {
    deleteMutation.mutate(id);
  }

  return (
    <>
      <div className="space-y-4">
        <div className="flex justify-evenly gap-4">
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-72">
              <SelectValue placeholder="Tous les types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les types</SelectItem>
              {typeOptions.map((opt) => (
                <SelectItem key={opt.id} value={opt.id}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Table>
          <TableHeader>
            <TableHead>Type d’équipement</TableHead>
            <TableHead>Date</TableHead>
          </TableHeader>
          <TableBody>
            {data.map((e, index) => (
              <EquipmentTableRow
                key={e.id}
                equipment={e}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onView={handleView}
                isSelected={selectedPolylineIndex === index}
                onSelect={onSelectPolyline ? () => onSelectPolyline(selectedPolylineIndex === index ? -1 : index) : undefined}
              />
            ))}
          </TableBody>
        </Table>
      </div>

      <EquipmentEditSheet
        open={sheetOpen}
        onOpenChange={(v) => {
          setSheetOpen(v);
          if (!v) setSelectedEquipment(null);
        }}
        projectId={projectId}
        equipment={selectedEquipment}
        typeOptions={typeOptions}
        onSaved={() =>
          qc.invalidateQueries({ queryKey: ["safetyEquipments", projectId] })
        }
      />
    </>
  );
}
