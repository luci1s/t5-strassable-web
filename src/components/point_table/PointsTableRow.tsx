"use client";

import { useState } from "react";
import { TableRow, TableCell } from "@/components/ui/table";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import { Checkbox } from "@/components/ui/checkbox";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";

import type { Point } from "./point";
import { PointsExpandedContent } from "./PointsExpandedContent";

type Props = {
  point: Point;
  onToggleStatus?: (id: string) => void;
  onEdit?: (id: string) => void;
  onView?: (id: string) => void;
};

export function PointsTableRow({
  point,
  onToggleStatus,
  onEdit,
  onView,
}: Props) {
  const [open, setOpen] = useState(false);

  const handleItemCheckedChange = (checked: boolean) => {
    point.traite = checked;
    console.log(`Status of point ${point.id} is now: ${point.traite}`);
  };

  return (
    <Collapsible open={open} onOpenChange={setOpen} asChild>
      <>
        {/* ───────────── Row compacte ───────────── */}
        <TableRow data-state={open && "selected"}>
          {/* ✅ Checkbox indépendante */}
          <TableCell>
            <Checkbox
              defaultChecked={point.traite}
              onCheckedChange={handleItemCheckedChange}
            />
          </TableCell>

          {/* ✅ Ces cellules ouvrent le collapsible */}
          <CollapsibleTrigger asChild>
            <TableCell className="cursor-pointer">
              {point.localisation}
            </TableCell>
          </CollapsibleTrigger>

          <CollapsibleTrigger asChild>
            <TableCell className="cursor-pointer">
              {point.typeEquipement ?? "—"}
            </TableCell>
          </CollapsibleTrigger>

          <CollapsibleTrigger asChild>
            <TableCell className="text-right cursor-pointer">
              <ChevronDown
                className={clsx(
                  "inline h-4 w-4 transition-transform",
                  open && "rotate-180"
                )}
              />
            </TableCell>
          </CollapsibleTrigger>
        </TableRow>

        {/* ───────────── Row étendue ───────────── */}
        <CollapsibleContent asChild>
          <TableRow>
            <TableCell colSpan={4} className="bg-muted/40 p-4">
              <PointsExpandedContent
                point={point}
                onToggleStatus={onToggleStatus}
                onEdit={onEdit}
                onView={onView}
              />
            </TableCell>
          </TableRow>
        </CollapsibleContent>
      </>
    </Collapsible>
  );
}
