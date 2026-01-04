"use client";

import { useEffect, useState } from "react";
import type { Point } from "./point";
import type { EquipmentType } from "../equipments_table/equipement";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  point: Point | null;
  onSave: (updated: Point) => void;
};

export function PointsEditSheet({ open, onOpenChange, point, onSave }: Props) {
  const [form, setForm] = useState<Point | null>(null);

  useEffect(() => {
    setForm(point);
  }, [point]);

  if (!form) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle>Modifier le point</SheetTitle>
        </SheetHeader>

        <div className="grid gap-6 px-4 py-4 flex-1 overflow-y-auto">
          {/* Localisation */}
          <div className="grid gap-2">
            <Label>Localisation</Label>
            <Input
              value={form.localisation}
              onChange={(e) =>
                setForm({ ...form, localisation: e.target.value })
              }
            />
          </div>

          {/* Type équipement */}
          <div className="grid gap-2">
            <Label>Type d’équipement</Label>
            <Select
              value={form.typeEquipement ?? ""}
              onValueChange={(value) =>
                setForm({
                  ...form,
                  typeEquipement: value as EquipmentType,
                })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="— Aucun —" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="gba">GBA</SelectItem>
                <SelectItem value="bloc_beton">Bloc béton</SelectItem>
                <SelectItem value="vauban">Vauban</SelectItem>
                <SelectItem value="heras">Héras</SelectItem>
                <SelectItem value="obstacle">Obstacle</SelectItem>
                <SelectItem value="engin_blocage">Engin de blocage</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Commentaire */}
          <div className="grid gap-2">
            <Label>Commentaire</Label>
            <Textarea
              value={form.commentaire ?? ""}
              onChange={(e) =>
                setForm({ ...form, commentaire: e.target.value })
              }
              placeholder="Commentaire terrain..."
            />
          </div>

          {/* Photos */}
          <div className="grid gap-2">
            <Label>Photos</Label>

            {form.photos && form.photos.length > 0 ? (
              <div className="grid grid-cols-3 gap-3">
                {form.photos.map((src, index) => (
                  <div
                    key={index}
                    className="aspect-square overflow-hidden rounded-md border"
                  >
                    <img
                      src={src}
                      alt={`Photo ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Aucune photo associée à ce point
              </p>
            )}
          </div>
        </div>

        <SheetFooter>
          <Button
            onClick={() => {
              onSave(form);
              onOpenChange(false);
            }}
          >
            Sauvegarder
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
