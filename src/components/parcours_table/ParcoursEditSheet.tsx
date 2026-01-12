import { useEffect, useMemo, useState } from "react";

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

import { api } from "@/lib/api";
import type { CreateRankedPointDto, UpdateGeometryDto, GetGeometryResponse } from "@/api";

type Props = {
  projectId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  parcours: GetGeometryResponse | null;
  onSave: (updated: GetGeometryResponse) => void;
};

function toRankedPoints(points: GetGeometryResponse["geometryPoints"]): CreateRankedPointDto[] {
  const sorted = [...(points ?? [])].sort((a, b) => (a.rank ?? 0) - (b.rank ?? 0));
  return sorted.map((gp) => ({
    latitude: gp.point.latitude,
    longitude: gp.point.longitude,
    rank: gp.rank,
  }));
}

export function ParcoursEditSheet({
  projectId,
  open,
  onOpenChange,
  parcours,
  onSave,
}: Props) {
  const [name, setName] = useState("");
  const [startAt, setStartAt] = useState<Date | null>(null);
  const [faster, setFaster] = useState<number>(1);
  const [slower, setSlower] = useState<number>(1);

  const existingPoints = useMemo(
    () => (parcours ? toRankedPoints(parcours.geometryPoints) : []),
    [parcours]
  );

  useEffect(() => {
    if (!parcours) return;

    setName(parcours.name ?? "");

    const s = parcours.route?.startAt ? new Date(parcours.route.startAt) : null;
    setStartAt(s);

    // garde-fous si undefined
    setFaster(parcours.route?.fasterParticipantSpeedEstimate ?? 1);
    setSlower(parcours.route?.slowerParticipantSpeedEstimate ?? 1);
  }, [parcours]);

  if (!parcours) return null;

  async function submit() {
    try {
      // route est optionnelle dans UpdateGeometryDto, mais pour ROUTE on la met.
      const payload: UpdateGeometryDto = {
        name,
        points: existingPoints,
        route: startAt
          ? {
              startAt: startAt.toISOString(),
              fasterParticipantSpeedEstimate: faster,
              slowerParticipantSpeedEstimate: slower,
            }
          : undefined,
      };

      await api.geometry.geometryControllerUpdateV2(projectId, parcours.id, payload);

      const updated: GetGeometryResponse = {
        ...parcours,
        name: payload.name ?? parcours.name,
        // route peut être undefined dans payload si startAt null
        route: payload.route
          ? {
              ...(parcours.route as NonNullable<GetGeometryResponse["route"]>),
              startAt: payload.route.startAt,
              fasterParticipantSpeedEstimate: payload.route.fasterParticipantSpeedEstimate,
              slowerParticipantSpeedEstimate: payload.route.slowerParticipantSpeedEstimate,
            }
          : parcours.route,
      };

      onSave(updated);
      onOpenChange(false);
    } catch (e) {
      console.error("Erreur update parcours:", e);
    }
  }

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
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          {/* Date / heure */}
          <div className="grid gap-3">
            <Label>Date et heure de début</Label>
            <DateAndTimePicker
              value={startAt ?? undefined}
              onChange={(date) => setStartAt(date ?? null)}
              dateLabel="Date"
              timeLabel="Heure"
              placeholder="Choisir la date"
              showSeconds={false}
            />
          </div>

          {/* Vitesses */}
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-3">
              <Label>Vitesse rapide (km/h)</Label>
              <Input
                type="number"
                value={faster}
                onChange={(e) => setFaster(Number(e.target.value))}
              />
            </div>

            <div className="grid gap-3">
              <Label>Vitesse lente (km/h)</Label>
              <Input
                type="number"
                value={slower}
                onChange={(e) => setSlower(Number(e.target.value))}
              />
            </div>
          </div>
        </div>

        <SheetFooter>
          <Button onClick={submit}>Sauvegarder</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
