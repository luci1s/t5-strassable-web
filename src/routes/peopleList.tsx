import { ListViewer } from "@/components/ListViewer";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PencilIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/peopleList")({
  component: RouteComponent,
});

// Page qui affiche les Lists pour le mode PERSONNELS
type Person = { id: number; firstname: string; lastname: string };

const people: Person[] = [
  {
    id: 1,
    firstname: "John",
    lastname: "Doe",
  },
  { id: 2, firstname: "Anna", lastname: "Smith" },
  { id: 3, firstname: "Bob", lastname: "Johnson" },
  { id: 4, firstname: "Julie", lastname: "Williams" },
  { id: 5, firstname: "David", lastname: "Brown" },
  { id: 6, firstname: "Richard", lastname: "Miller" },
  { id: 7, firstname: "Charles", lastname: "Davis" },
  { id: 8, firstname: "Kevin", lastname: "White" },
  { id: 9, firstname: "Jessica", lastname: "Lee" },
  { id: 10, firstname: "Sarah", lastname: "Hall" },
];

type Team = { id: number; name: string };

const teams: Team[] = [
  /* {
    id: 1,
    name: "VeryLongLastnameThatShousssssssssssssssssssssssssssssssssssssssssssssssssssssssscllpzcpalzcpalzpclazpclapclapzclapzclpaclpaclpazlcpalzcpalcpalzcpazlcpalcplazcplapclazpclapclazpclapczlapckzogiejfaeojggoeagkgangacoeczenazcoevjnaecvenezvaoezcaefkaefkjaajime,ce,naciecneafoc,;e ,dldTruncate",
  }, */
  { id: 2, name: "Shiltigheim" },
  { id: 3, name: "Cronenbourg" },
  { id: 4, name: "Tours" },
  { id: 5, name: "Lyon" },
  { id: 6, name: "Nimes" },
  { id: 7, name: "Bordeaux" },
  { id: 8, name: "Rouen" },
  { id: 9, name: "Strasbourg" },
  { id: 10, name: "Marseille" },
];

function RouteComponent() {
  return (
    <div className="w-full h-full p-4">
      <Link to="/projectsList">
        <Button>Retour</Button>
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-2 p-3 gap-4 h-full">
        {/* LEFT ListViewer */}
        <div className="w-full h-full">
          <ListViewer
            title="Personnes"
            items={people}
            getId={(p) => p.id}
            getLabel={(p) => `${p.firstname} ${p.lastname}`}
            onAdd={() => console.log("Add")}
            onEdit={(p) => console.log("Edit", p)}
            onDelete={(p) => console.log("Delete", p)}
          />
        </div>

        {/* RIGHT ListViewer */}
        <div className="w-full h-full">
          <ListViewer
            title="Equipes"
            showAvatar={false}
            items={teams}
            getId={(t) => t.id}
            getLabel={(t) => t.name}
            onAdd={() => console.log("Add")}
            onEdit={(p) => console.log("Edit", p)}
            onDelete={(p) => console.log("Delete", p)}
          />
        </div>
      </div>
    </div>
  );
}
