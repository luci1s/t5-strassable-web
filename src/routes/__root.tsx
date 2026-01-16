import {Link, Outlet, createRootRouteWithContext } from "@tanstack/react-router";
import type { AuthContext } from "@/providers/auth.tsx";
import type { NavbarMode } from "@/types/navbarmode";
import { Button } from "@/components/ui/button.tsx";
import { Home } from "lucide-react";

interface RouterContexts {
  auth: AuthContext;
  navbarMode?: NavbarMode;
}

function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center h-screen gap-4">
            <h1 className="text-6xl font-bold text-gray-800">404</h1>
            <p className="text-xl text-gray-600">Page non trouvée</p>
            <p className="text-gray-500">
                La page que vous recherchez n'existe pas ou a été déplacée.
            </p>
            <Button
                asChild
                className="mt-4 bg-blue-600 hover:bg-blue-500 cursor-pointer"
            >
                <Link to="/">
                    <Home /> Retour à l'accueil
                </Link>
            </Button>
        </div>
    );
}

export const Route = createRootRouteWithContext<RouterContexts>()({
  component: () => (
    <>
      <Outlet />
    </>
  ),
  notFoundComponent: NotFound,
});
