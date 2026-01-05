import { useState } from "react";
import { TableRow, TableCell } from "@/components/ui/table";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";

import { type Parcours } from "./parcours";
import { ParcoursExpandedContent } from "./ParcoursExpandedContent";

type Props = {
  parcours: Parcours;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onViewMap?: (id: string) => void;
};

export function ParcoursTableRow({
  parcours,
  onEdit,
  onDelete,
  onViewMap,
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible open={open} onOpenChange={setOpen} asChild>
      <>
        {/* Row compacte */}
        <CollapsibleTrigger asChild>
          <TableRow
            className="cursor-pointer transition-colors hover:bg-muted"
            data-state={open && "selected"}
          >
            <TableCell className="font-medium">
              <div className="flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded"
                  style={{ backgroundColor: parcours.couleur }}
                ></div>
                {parcours.nom}
              </div>
            </TableCell>
            <TableCell>{parcours.debut.toLocaleDateString("fr-FR")}</TableCell>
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
              <ParcoursExpandedContent
                parcours={parcours}
                onEdit={onEdit}
                onDelete={onDelete}
                onViewMap={onViewMap}
              />
            </TableCell>
          </TableRow>
        </CollapsibleContent>
      </>
    </Collapsible>
  );
}
