import { Input } from "@/components/ui/input.tsx";
import { Button } from "@/components/ui/button.tsx";
import { CardContent, CardFooter } from "@/components/ui/card.tsx";
import { Label } from "@/components/ui/label.tsx";
import { useEffect, useState } from "react";
import type { Team } from "@/api";
import { MemberMultiSelect } from "./MemberMultiSelect";

interface TeamFormProps {
  team?: Team | null;
  onSubmit: (data: { name: string; memberIds: string[] }) => void;
}

export default function TeamForm({ team, onSubmit }: TeamFormProps) {
  const [teamName, setTeamName] = useState("");
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);

  useEffect(() => {
    if (team) {
      setTeamName(team.name);
      setSelectedMembers([]);
    } else {
      setTeamName("");
      setSelectedMembers([]);
    }
  }, [team]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onSubmit({
      name: teamName,
      memberIds: selectedMembers,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="space-y-4">
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="team-name">Nom</Label>
            <Input
              id="team-name"
              type="text"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Membres</Label>
            <MemberMultiSelect
              value={selectedMembers}
              onChange={setSelectedMembers}
            />
          </div>
        </CardContent>

        <CardFooter>
          <Button type="submit" className="w-full">
            {team ? "Enregistrer" : "Créer une équipe"}
          </Button>
        </CardFooter>
      </div>
    </form>
  );
}
