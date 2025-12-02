import { ListViewer } from "@/components/ListViewer";
import { Button } from "@/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";
import {useQuery, useQueryClient} from "@tanstack/react-query";
import {authClient} from "@/lib/auth-client.ts";
import {api} from "@/lib/api.ts";
import {Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter} from "@/components/ui/dialog.tsx";
import {useState} from "react";
import UserCreationForm from "@/components/user/UserCreationForm.tsx";
import type { User } from "better-auth";
import type {Team} from "@/api";
import TeamForm from "@/components/team/TeamForm.tsx";
import UserUpdateForm from "@/components/user/UserUpdateForm.tsx";

export const Route = createFileRoute("/_auth/peopleList")({
  component: RouteComponent,
});

function RouteComponent() {
  const [mode, setMode] = useState<"createMember" | "updateMember" | "createTeam" | "updateTeam" | "deleteMember" | "deleteTeam" | null>(null);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const queryClient = useQueryClient();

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

  const getTeamsQuery = useQuery({
    queryKey: ['getTeams'],
    queryFn: async () => await api.team.teamControllerFindAllV1(),
  });

  const openForm = (newMode: "createMember" | "updateMember" | "createTeam" | "updateTeam" | "deleteMember" | "deleteTeam" | null, item?: User | Team) => {
    setMode(newMode);

    if (!item) {
      setSelectedUser(null);
      setSelectedTeam(null);
      return;
    }

    if ('members' in item) {
      setSelectedTeam(item as Team);
      setSelectedUser(null);
    } else {
      setSelectedUser(item as User);
      setSelectedTeam(null);
    }
  };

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
          <div className="w-full h-full">
            <ListViewer
                title="Personnes"
                items={getUsersQuery.data?.data?.users || []}
                getId={(p) => p.id}
                getLabel={(p) => p.name}
                onAdd={() => openForm("createMember")}
                onEdit={(p) => openForm("updateMember", p)}
                onDelete={(p) => openForm("deleteMember", p)}
            />
          </div>

          <div className="w-full h-full">
            <ListViewer
                title="Equipes"
                showAvatar={false}
                items={getTeamsQuery.data?.data || []}
                getId={(t) => t.id}
                getLabel={(t) => t.name}
                onAdd={() => openForm("createTeam")}
                onEdit={(p) => openForm("updateTeam", p)}
                onDelete={(p) => openForm("deleteTeam", p)}
            />
          </div>
        </div>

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
                {mode === "deleteMember" && "Supprimer une personne"}
                {mode === "deleteTeam" && "Supprimer une équipe"}
              </DialogTitle>
            </DialogHeader>

            {mode === "createMember" && <UserCreationForm/>}
            {mode === "updateMember" && <UserUpdateForm/>}
            {(mode === "createTeam" || mode === "updateTeam") && <TeamForm team={selectedTeam}/>}

            {mode === "deleteMember" && (
                <div className="space-y-4">
                  <p>Êtes-vous sûr de vouloir supprimer <strong>{selectedUser?.name}</strong> ?</p>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setMode(null)}>
                      Annuler
                    </Button>
                    <Button variant="destructive">
                      Confirmer
                    </Button>
                  </DialogFooter>
                </div>
            )}

            {mode === "deleteTeam" && (
                <div className="space-y-4">
                  <p>Êtes-vous sûr de vouloir supprimer l'équipe <strong>{selectedTeam?.name}</strong> ?</p>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setMode(null)}>
                      Annuler
                    </Button>
                    <Button variant="destructive">
                      Confirmer
                    </Button>
                  </DialogFooter>
                </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
  );
}
