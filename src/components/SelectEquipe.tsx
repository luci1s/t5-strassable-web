import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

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
  const {
    data: teamsData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["teams"],
    queryFn: () => api.team.teamControllerFindAllV2(),
  });

  const teams = teamsData?.data ?? [];

  return (
    <Select
      value={value}
      onValueChange={onChange}
      disabled={disabled || isLoading || isError}
    >
      <SelectTrigger className="w-[180px]">
        <SelectValue
          placeholder={
            isLoading
              ? "Chargement..."
              : isError
                ? "Erreur"
                : "Choisir une équipe"
          }
        />
      </SelectTrigger>

      <SelectContent>
        {isLoading && (
          <SelectItem value="loading" disabled>
            Chargement...
          </SelectItem>
        )}

        {isError && (
          <SelectItem value="error" disabled>
            Erreur de chargement
          </SelectItem>
        )}

        {!isLoading && !isError && teams.length === 0 && (
          <SelectItem value="empty" disabled>
            Aucune équipe
          </SelectItem>
        )}

        {!isLoading &&
          !isError &&
          teams.map((team: any) => (
            <SelectItem key={team.id} value={team.id}>
              {team.name}
            </SelectItem>
          ))}
      </SelectContent>
    </Select>
  );
}
