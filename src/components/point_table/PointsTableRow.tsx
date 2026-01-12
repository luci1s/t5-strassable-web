"use client";

import { useEffect, useMemo, useState } from "react";
import { TableRow, TableCell } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";

import type { GetAllPointsToSecureResponse as PointToSecure } from "@/api";
import { PointsExpandedContent } from "./PointsExpandedContent";

type Props = {
  point: PointToSecure;

  // sélection (synchro table <-> map)
  isSelected: boolean;
  onSelect: () => void;

  // actions
  onEdit: () => void;
  onDelete: () => void;

  // toggle traité
  onToggleTreated?: (next: boolean) => void;
};

export function PointsTableRow({
  point,
  isSelected,
  onSelect,
  onEdit,
  onDelete,
  onToggleTreated,
}: Props) {
  const [open, setOpen] = useState(false);

  // Si la ligne devient sélectionnée => on l’ouvre automatiquement
  useEffect(() => {
    setOpen(isSelected);
  }, [isSelected]);

  const localisation = useMemo(() => {
    const lat = point.point?.latitude;
    const lng = point.point?.longitude;
    if (typeof lat !== "number" || typeof lng !== "number") return "—";
    return `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
  }, [point.point?.latitude, point.point?.longitude]);

  // Pour l’instant tu affiches l’id (pas top UX mais tu n’as pas encore le label type)
  const equip = point.safetyEquipmentTypeId ? point.safetyEquipmentTypeId : "—";

  const handleRowClick = () => {
    onSelect();
    setOpen((v) => !v);
  };

  const handleCellSelectOnly = () => {
    onSelect();
    setOpen(true);
  };

  return (
    <>
      {/* Row compacte */}
      <TableRow
        data-state={open ? "selected" : undefined}
        className={clsx(
          "cursor-default",
          isSelected && "bg-blue-50",
          open && "border-b-0"
        )}
      >
        <TableCell>
          <Checkbox
            checked={Boolean(point.isTreated)}
            onCheckedChange={(checked) => onToggleTreated?.(Boolean(checked))}
            onClick={(e) => e.stopPropagation()} // évite d’ouvrir/fermer en cliquant la checkbox
          />
        </TableCell>

        <TableCell
          className="cursor-pointer"
          onClick={handleCellSelectOnly}
          title={localisation}
        >
          {localisation}
        </TableCell>

        <TableCell className="cursor-pointer" onClick={handleCellSelectOnly}>
          {equip}
        </TableCell>

        <TableCell className="text-right cursor-pointer" onClick={handleRowClick}>
          <ChevronDown
            className={clsx(
              "inline h-4 w-4 transition-transform",
              open && "rotate-180"
            )}
          />
        </TableCell>
      </TableRow>

      {/* Row étendue */}
      {open && (
        <TableRow className={clsx(isSelected && "bg-blue-50")}>
          <TableCell colSpan={4} className="bg-muted/40 p-4">
            <PointsExpandedContent
              projectId={point.projectId}
              pointId={point.id}
              pointListItem={point}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          </TableCell>
        </TableRow>
      )}
    </>
  );
}
