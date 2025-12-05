import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import {CardContent, CardFooter} from "@/components/ui/card.tsx";
import {Label} from "@/components/ui/label.tsx";
import {type FormEvent, useState} from "react";

type UserFormProps = {
    mode: "create" | "edit";
    initialState: { name: string, email: string } | null;
    onSubmit: (data: { name: string, email: string }) => void;
};

export default function UserForm({
    mode,
    initialState,
    onSubmit,
}: UserFormProps) {
    const [name, setName] = useState<string>(initialState?.name || "");
    const [email, setEmail] = useState<string>(initialState?.email || "");

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        onSubmit({ name, email });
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
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="email-signup">Email</Label>
                        <Input
                            id="email-signup"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                </CardContent>

                <CardFooter>
                    <Button
                        type="submit"
                        className="w-full"
                    >
                        {mode === "create" ? "Créer" : "Enregistrer"}
                    </Button>
                </CardFooter>
            </div>
        </form>
    )
}

