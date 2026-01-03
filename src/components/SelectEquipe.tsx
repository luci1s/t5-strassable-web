import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockEquipes } from "../types/equipe";

interface Equipe {
  id: string;
  nom: string;
}

type SelectEquipeProps = {
  value?: string;
  onChange: (equipeId: string) => void;
  disabled?: boolean;
};

export function SelectEquipe({
  value,
  onChange,
  disabled = false,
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

        {!loading && !error && equipes.length === 0 && (
          <SelectItem value="empty" disabled>
            Aucune équipe
          </SelectItem>
        )}

        {!loading &&
          !error &&
          equipes.map((equipe) => (
            <SelectItem key={equipe.id} value={equipe.id}>
              {equipe.nom}
            </SelectItem>
          ))}
      </SelectContent>
    </Select>
  );
}
