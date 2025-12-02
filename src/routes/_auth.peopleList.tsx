import { ListViewer } from "@/components/ListViewer";
import { Button } from "@/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";
import {useQuery} from "@tanstack/react-query";
import {authClient} from "@/lib/auth-client.ts";
import {api} from "@/lib/api.ts";
import {Dialog, DialogContent, DialogHeader, DialogTitle} from "@/components/ui/dialog.tsx";
import {useState} from "react";
import UserCreationForm from "@/components/user/UserCreationForm.tsx";
import type { User } from "better-auth";
import type {Team} from "@/api";
import TeamForm from "@/components/team/TeamForm.tsx";
import UserUpdateForm from "@/components/user/UserUpdateForm.tsx";

export const Route = createFileRoute("/_auth/peopleList")({
  component: RouteComponent,
});

// Page qui affiche les Lists pour le mode PERSONNELS

function RouteComponent() {
  const [mode, setMode] = useState<"createMember" | "updateMember" | "createTeam" | "updateTeam" | null>(null);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);

  const getUsersQuery = useQuery({
    queryKey: ['getUsers'],
    queryFn: async () => await authClient.admin.listUsers({
      query: {
        sortBy: "name",
        sortDirection: "desc",
        filterField: "role",
        filterValue: "USER",
        filterOperator: "eq",
      },
    }),
  });

  const openForm = (newMode: "createMember" | "updateMember" | "createTeam" | "updateTeam" | null, p?: User | Team) => {
    setMode(newMode);
    if (p && 'members' in p) {
      setSelectedTeam(p as Team);
    } else {
      setSelectedTeam(null);
    }
  };


  const getTeamsQuery = useQuery({
    queryKey: ['getTeams'],
    queryFn: async () => await api.team.teamControllerFindAllV1(),
  });

  if (getUsersQuery.isLoading || getTeamsQuery.isLoading) {
    return <div>Loading...</div>;
  }

  if (getUsersQuery.isError) {
    return <div>Error: {(getUsersQuery.error as Error).message}</div>;
  }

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
            items={getUsersQuery.data?.data?.users || []}
            getId={(p) => p.id}
            getLabel={(p) => p.name}
            onAdd={() => openForm("createMember")}
            onEdit={(p) => openForm("updateMember", p)}
            onDelete={(p) => console.log("deleteMember", p)}
          />
        </div>

        {/* RIGHT ListViewer */}
        <div className="w-full h-full">
          <ListViewer
            title="Equipes"
            showAvatar={false}
            items={getTeamsQuery.data?.data || []}
            getId={(t) => t.id}
            getLabel={(t) => t.name}
            onAdd={() => openForm("createTeam")}
            onEdit={(p) => openForm("updateTeam", p)}
            onDelete={(p) => console.log("Delete", p)}
          />
        </div>
      </div>
      {/* ------- MODALE ------- */}
      <Dialog
          open={mode !== null}
          onOpenChange={(v) => !v && setMode(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {mode === "createMember" && "Ajouter une personne"}
              {mode === "updateMember" && "Modifier une personne"}
              {mode === "createTeam" && "Ajouter une équipe"}
              {mode === "updateTeam" && "Modifier une équipe"}
            </DialogTitle>
          </DialogHeader>
          {mode === "createMember" && <UserCreationForm/>}
          {mode === "updateMember" && <UserUpdateForm/>}
          {(mode === "createTeam" || mode === "updateTeam") && <TeamForm team={selectedTeam}/>}
        </DialogContent>
      </Dialog>
    </div>
  );
}
