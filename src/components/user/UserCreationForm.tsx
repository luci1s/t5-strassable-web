import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import {CardContent, CardFooter} from "@/components/ui/card.tsx";
import {Label} from "@/components/ui/label.tsx";

export default function UserCreationForm() {
    return (
        <form>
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
                        <Label htmlFor="username-signup">Nom d'utilisateur</Label>
                        <Input
                            id="username-signup"
                            type="text"
                            autoComplete="username"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="email-signup">Email</Label>
                        <Input
                            id="email-signup"
                            type="email"
                            required
                        />
                    </div>


                    <div className="space-y-2">
                        <Label htmlFor="password-signup">Mot de passe</Label>
                        <Input
                            id="password-signup"
                            type="password"
                            required
                        />
                    </div>
                </CardContent>

                <CardFooter>
                    <Button
                        type="submit"
                        className="w-full"
                    >
                        {"Créer un utilisateur"}
                    </Button>
                </CardFooter>
            </div>
        </form>
    )
}

