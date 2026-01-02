"use client";

import { useState } from "react";
import { TableRow, TableCell } from "@/components/ui/table";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";
import { type Equipment } from "./equipement";
import { EquipmentExpandedContent } from "./EquipmentExpandedContent";

type Props = {
  equipment: Equipment;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onView?: (id: string) => void;
};

export function EquipmentTableRow({
  equipment,
  onEdit,
  onDelete,
  onView,
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible open={open} onOpenChange={setOpen} asChild>
      <>
        {/* Row compact */}
        <CollapsibleTrigger asChild>
          <TableRow
            className={clsx(
              "cursor-pointer transition-colors",
              equipment.action === "pose"
                ? "bg-blue-50 hover:bg-blue-100 "
                : "bg-red-50 hover:bg-red-100"
            )}
            data-state={open && "selected"}
          >
            <TableCell>
              {equipment.type} (x{equipment.nombreEquipement})
            </TableCell>
            <TableCell>{equipment.datePose}</TableCell>
            <TableCell className="text-right">
              <ChevronDown
                className={clsx(
                  "inline h-4 w-4 transition-transform",
                  open && "rotate-180"
                )}
              />
            </TableCell>
          </TableRow>
        </CollapsibleTrigger>

        {/* Row étendue */}
        <CollapsibleContent asChild>
          <TableRow>
            <TableCell colSpan={3} className="bg-muted/40 p-4">
              <EquipmentExpandedContent
                equipment={equipment}
                onEdit={onEdit}
                onDelete={onDelete}
                onView={onView}
              />
            </TableCell>
          </TableRow>
        </CollapsibleContent>
      </>
    </Collapsible>
  );
}
