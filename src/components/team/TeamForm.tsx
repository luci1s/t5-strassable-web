import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import {CardContent, CardFooter} from "@/components/ui/card.tsx";
import {Label} from "@/components/ui/label.tsx";
import {MemberMultiSelect} from "@/components/team/MemberMultiSelect.tsx";
import {useState} from "react";

export default function TeamForm() {
    const [selectedMembers, setSelectedMembers] = useState<string[]>([]);

    const handleSubmit = () => {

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
                    <Button
                        type="submit"
                        className="w-full"
                    >
                        {"Créer une équipe"}
                    </Button>
                </CardFooter>
            </div>
        </form>
    )
}
