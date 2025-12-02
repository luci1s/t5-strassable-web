import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import {CardContent, CardFooter} from "@/components/ui/card.tsx";
import {Label} from "@/components/ui/label.tsx";
import {useEffect, useState} from "react";
import type { Team } from "@/api";
interface TeamFormProps {
    team?: Team | null;
}

export default function TeamForm({ team }: TeamFormProps) {
    const [teamName, setTeamName] = useState("");

    useEffect(() => {
        if (team) {
            setTeamName(team.name);
        }
    }, [team]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log({
            name: teamName,
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="space-y-4">
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name-signup">Nom</Label>
                        <Input
                            id="name-signup"
                            type="text"
                            value={teamName}
                            onChange={(e) => setTeamName(e.target.value)}
                            required
                        />
                    </div>
                </CardContent>

                <CardFooter>
                    <Button
                        type="submit"
                        className="w-full"
                    >
                        {team ? "Valider" : "Créer une équipe"}
                    </Button>
                </CardFooter>
            </div>
        </form>
    )
}
