"use client";

import { Button } from "@/components/ui/button";
import { Edit, Trash2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Team } from "@/api";

type UiEquipment = {
  id: string;
  name: string;

  setAt: Date;
  unsetAt: Date;

  setTeamId: string | null;
  unsetTeamId: string | null;
};

type Props = {
  equipment: UiEquipment;
  projectId: string;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
};

function fmt(d: Date) {
  return d.toLocaleString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function EquipmentExpandedContent({
  equipment,
  projectId,
  onEdit,
  onDelete,
}: Props) {
  const teamsQuery = useQuery({
    queryKey: ["teams", projectId],
    queryFn: async () => {
      const res = await api.team.teamControllerFindAllV2(projectId);
      return res.data as Team[];
    },
    retry: 0,
  });

  const teams: Team[] = Array.isArray(teamsQuery.data) ? teamsQuery.data : [];

  const getTeamName = (teamId: string | null) => {
    if (!teamId) return "Non assignée";
    const team = teams.find((t) => t.id === teamId);
    return team?.name || `ID: ${teamId}`;
  };

  return (
    <div className="w-full max-w-sm sm:max-w-md mx-auto shadow-lg">
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* SET */}
          <div>
            <p className="font-medium text-muted-foreground">Date de pose</p>
            <p>{fmt(equipment.setAt)}</p>
          </div>

          {/* UNSET */}
          <div>
            <p className="font-medium text-muted-foreground">Date de retrait</p>
            <p>{fmt(equipment.unsetAt)}</p>
          </div>

          {/* SET TEAM */}
          <div>
            <p className="font-medium text-muted-foreground">Équipe de pose</p>
            <p>{getTeamName(equipment.setTeamId)}</p>
          </div>

          {/* UNSET TEAM */}
          <div>
            <p className="font-medium text-muted-foreground">Équipe de retrait</p>
            <p>{getTeamName(equipment.unsetTeamId)}</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t">
          <Button
            variant="outline"
            onClick={() => onEdit?.(equipment.id)}
            className="flex items-center gap-2 hover:cursor-pointer"
          >
            <Edit className="w-4 h-4" />
            Modifier
          </Button>

          <Button
            variant="destructive"
            onClick={() => onDelete?.(equipment.id)}
            className="flex items-center gap-2 hover:cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            Supprimer
          </Button>
        </div>
      </div>
    </div>
  );
}
