import { ListViewer } from "@/components/ListViewer";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/projectsList")({
  component: RouteComponent,
});

/* type Project = { id: number; name: string };

const projects: Project[] = [
  {
    id: 1,
    name: "VeryLongLastnameThatShousssssssssssssssssssssssssssssssssssssssssssssssssssscllpzcpalzcpalzpclazpclapclapzclapzclpaclpaclpazlcpalzcpalcpalzcpazlcpalcplazcplapclazpclapclazpclapczlapckzogjejfaeojggoeagkgangacoeczenazcoevjnaecvnezvaoezcaefkaefkjaajime,ce,naciecneafoc,;e ,dldTruncate",
  },
  { id: 2, name: "Shiltigheim" },
]; */

type Person = {
  id: number;
  firstname: string;
  lastname: string;
  team?: string;
};

const people: Person[] = [
  { id: 1, firstname: "Anna", lastname: "Smith", team: "Team A" },
  { id: 2, firstname: "Bob", lastname: "Johnson", team: "Team B" },
];

// Page qui affiche les Lists pour le mode PROJETS
function RouteComponent() {
  return (
    <div className="flex flex-col gap-4 w-full p-4  h-screen">
      <ListViewer
        items={people}
        getId={(p) => p.id}
        getLabel={(p) => `${p.firstname} ${p.lastname}`}
        getAvatarLetters={(p) => p.firstname[0] + p.lastname[0]}
        filters={["All", "Team A", "Team B"]}
        title="Projets"
        onAdd={() => console.log("Add")}
        onEdit={(p) => console.log("Edit", p)}
        onDelete={(p) => console.log("Delete", p)}
      />
    </div>
  );
}
