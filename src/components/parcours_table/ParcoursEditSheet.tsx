import { useEffect, useState } from "react";
import type { Parcours } from "./parcours";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DateAndTimePicker } from "../DateAndTimePicker";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  parcours: Parcours | null;
  onSave: (updated: Parcours) => void;
};

export function ParcoursEditSheet({
  open,
  onOpenChange,
  parcours,
  onSave,
}: Props) {
  const [form, setForm] = useState<Parcours | null>(null);

  useEffect(() => {
    setForm(parcours);
  }, [parcours]);

  if (!form) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Modifier le parcours</SheetTitle>
        </SheetHeader>

        <div className="grid flex-1 auto-rows-min gap-6 px-4">
          {/* Nom */}
          <div className="grid gap-3">
            <Label>Nom</Label>
            <Input
              value={form.nom}
              onChange={(e) => setForm({ ...form, nom: e.target.value })}
            />
          </div>

          {/* Date / heure */}
          <div className="grid gap-3">
            <Label>Date et heure de début</Label>
            <DateAndTimePicker
              value={form.debut}
              onChange={(date) => date && setForm({ ...form, debut: date })}
              dateLabel="Date"
              timeLabel="Heure"
              placeholder="Choisir la date"
              showSeconds={false}
            />
          </div>

          {/* Couleur */}
          <div className="grid gap-3">
            <Label>Couleur</Label>
            <Input
              type="color"
              value={form.couleur}
              onChange={(e) => setForm({ ...form, couleur: e.target.value })}
            />
          </div>

          {/* Vitesses */}
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-3">
              <Label>Vitesse rapide (km/h)</Label>
              <Input
                type="number"
                value={form.vitesseRapide}
                onChange={(e) =>
                  setForm({
                    ...form,
                    vitesseRapide: Number(e.target.value),
                  })
                }
              />
            </div>

            <div className="grid gap-3">
              <Label>Vitesse lente (km/h)</Label>
              <Input
                type="number"
                value={form.vitesseLente}
                onChange={(e) =>
                  setForm({
                    ...form,
                    vitesseLente: Number(e.target.value),
                  })
                }
              />
            </div>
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
