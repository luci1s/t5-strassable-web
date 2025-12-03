import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import {CardContent, CardFooter} from "@/components/ui/card.tsx";
import {Label} from "@/components/ui/label.tsx";
import {type FormEvent, useState} from "react";

type UserFormProps = {
    mode: "create" | "edit";
    initialState: { name: string, username: string, email: string } | null;
    onCancel: () => void;
    onSubmit: (data: { name: string, username: string, email: string, password: string }) => void;
};

export default function UserForm({
    mode,
    initialState,
    onCancel,
    onSubmit,
}: UserFormProps) {
    const [name, setName] = useState<string>(initialState?.name || "");
    const [username, setUsername] = useState<string>(initialState?.username || "");
    const [email, setEmail] = useState<string>(initialState?.email || "");
    const [password, setPassword] = useState("");

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        onSubmit({ name, username, email, password });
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
                        <Label htmlFor="username-signup">Nom d'utilisateur</Label>
                        <Input
                            id="username-signup"
                            type="text"
                            autoComplete="username"
                            required
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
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


                    {mode === "create" && <div className="space-y-2">
                        <Label htmlFor="password-signup">Mot de passe</Label>
                        <Input
                            id="password-signup"
                            type="password"
                            required
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>}
                </CardContent>

                <CardFooter>
                    <Button type="button" variant="outline" onClick={onCancel}>
                        Annuler
                    </Button>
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

