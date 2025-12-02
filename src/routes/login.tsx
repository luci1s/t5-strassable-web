import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {createFileRoute, redirect, useRouter} from "@tanstack/react-router";
import React, { useState } from "react";
import {authClient} from "@/lib/auth-client.ts";
import {useQuery} from "@tanstack/react-query";
import {api} from "@/lib/api.ts";
import {z} from "zod";

const fallback = '/projectsList' as const

export const Route = createFileRoute('/login')({
  validateSearch: z.object({
    redirect: z.string().optional().catch(''),
  }),
  beforeLoad: ({ context, search }) => {
    if (context.auth.isAuthenticated) {
      throw redirect({ to: search.redirect || fallback })
    }
  },
  component: RouteComponent,
})

function RouteComponent() {
  /* TODO: 
  - Handle login
  - Handle signup
  - Redirect 
  - Test*/

  const router = useRouter();
  const isAnyAdminQuery = useQuery({
    queryKey: ['isAnyAdmin'],
    queryFn: async () => await api.user.userControllerFindOneAdminV1(),
  });

  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const search = Route.useSearch()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const { error } = await authClient.signIn.username({
      username,
      password,
    });

    if (error) {
      console.error("Login error:", error.message);
      setIsLoading(false);
      return;
    }

    router.navigate({ to: "/projectsList" });
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const { error } = await authClient.signUp.email({
      email,
      name: fullname,
      username,
      password,
    });

    if (error) {
      console.error("Login error:", error.message);
      setIsLoading(false);
      return;
    }

    router.navigate({ to: search.redirect || fallback });
  };

  if (isAnyAdminQuery.isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex justify-center items-center min-h-screen">
      <Tabs defaultValue="login" className="w-[380px]">
        <TabsList className="grid grid-cols-2">
          <TabsTrigger value="login">Se Connecter</TabsTrigger>
          {
            isAnyAdminQuery.data?.data.id ? null : <TabsTrigger value="signup">S'inscrire</TabsTrigger>
          }
        </TabsList>

        {/* LOGIN */}
        <TabsContent value="login">
          <Card>
            <CardHeader>
              <CardTitle>Connexion</CardTitle>
              <CardDescription>
                Entrez vos informations pour accéder à votre compte.
              </CardDescription>
            </CardHeader>

            <form onSubmit={handleLogin}>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username-login">Nom d'utilisateur</Label>
                  <Input
                      id="username-login"
                      type="text"
                      autoComplete="username"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password-login">Mot de passe</Label>
                  <Input
                      id="password-login"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </CardContent>

              <CardFooter>
                <Button
                    type="submit"
                    className="w-full"
                    disabled={isLoading}
                >
                  {isLoading ? "Connexion..." : "Se connecter"}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>

        {/* SIGNUP */
          isAnyAdminQuery.data?.data.id ? null : (
            <TabsContent value="signup">
              <Card className="space-y-2">
                <CardHeader>
                  <CardTitle>Inscription</CardTitle>
                  <CardDescription>
                    Créez un nouveau compte en quelques secondes.
                  </CardDescription>
                </CardHeader>

                <form onSubmit={handleSignup}>
                  <div className="space-y-4">
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name-signup">Nom</Label>
                        <Input
                            id="name-signup"
                            type="text"
                            required
                            value={fullname}
                            onChange={(e) => setFullname(e.target.value)}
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

                      <div className="space-y-2">
                        <Label htmlFor="password-signup">Mot de passe</Label>
                        <Input
                            id="password-signup"
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                      </div>
                    </CardContent>

                    <CardFooter>
                      <Button
                          type="submit"
                          className="w-full"
                          disabled={isLoading}
                      >
                        {isLoading ? "Création..." : "Créer un compte"}
                      </Button>
                    </CardFooter>
                  </div>
                </form>
              </Card>
            </TabsContent>
          )
        }
      </Tabs>
    </div>
  );
}
