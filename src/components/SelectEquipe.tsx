import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockEquipes } from "../types/equipe";
import type { Team } from "./teamSelect/mockmembers";

interface Equipe {
  id: string;
  nom: string;
}

type SelectEquipeProps = {
  value?: string;
  onChange: (equipeId: string) => void;
  disabled?: boolean;
  teams?: Team[]; // Nouvelles équipes créées dynamiquement
};

export function SelectEquipe({
  value,
  onChange,
  disabled = false,
  teams = [], // Équipes créées dans le Sheet
}: SelectEquipeProps) {
  const [equipes, setEquipes] = useState<Equipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setLoading(true);
      // Use mock data from equipe.ts
      const mappedEquipes = mockEquipes.map((equipe) => ({
        id: equipe.id,
        nom: equipe.name,
      }));
      setEquipes(mappedEquipes);
      setError(null);
    } catch (err) {
      setError("Impossible de charger les équipes");
    } finally {
      setLoading(false);
    }
  }, []);

  // Combine les équipes du mock et les nouvelles équipes créées
  const allEquipes = [
    ...equipes,
    ...teams.map((team) => ({
      id: team.id,
      nom: team.name,
    })),
  ];

  return (
    <Select
      value={value}
      onValueChange={onChange}
      disabled={disabled || loading || !!error}
    >
      <SelectTrigger className="w-[180px]">
        <SelectValue
          placeholder={
            loading ? "Chargement..." : error ? "Erreur" : "Choisir une équipe"
          }
        />
      </SelectTrigger>
      <SelectContent>
        {loading && (
          <SelectItem value="loading" disabled>
            Chargement...
          </SelectItem>
        )}
        {error && (
          <SelectItem value="error" disabled>
            Erreur de chargement
          </SelectItem>
        )}
        {!loading && !error && allEquipes.length === 0 && (
          <SelectItem value="empty" disabled>
            Aucune équipe
          </SelectItem>
        )}
        {!loading &&
          !error &&
          allEquipes.map((equipe) => (
            <SelectItem key={equipe.id} value={equipe.id}>
              {equipe.nom}
            </SelectItem>
          ))}
      </SelectContent>
    </Select>
  );
}
