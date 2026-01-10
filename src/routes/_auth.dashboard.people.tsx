import ListViewer from "@/components/ListViewer";
import { Button } from "@/components/ui/button";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authClient } from "@/lib/auth-client.ts";
import { api } from "@/lib/api.ts";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog.tsx";
import { useState } from "react";
import UserForm from "@/components/user/UserForm.tsx";
import type { User } from "better-auth";
import type { Team, CreateTeamDto, UpdateTeamDto, Project } from "@/api";
import TeamForm from "@/components/team/TeamForm.tsx";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/_auth/dashboard/people")({
  component: RouteComponent,
});

function RouteComponent() {
  const [mode, setMode] = useState<
    | "createMember"
    | "updateMember"
    | "createTeam"
    | "updateTeam"
    | "deleteMember"
    | "deleteTeam"
    | null
  >(null);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // ✅ nouveau : projectId requis pour TeamApi V2
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const queryClient = useQueryClient();

  /**
   * USERS
   */
  const getUsersQuery = useQuery({
    queryKey: ["getUsers"],
    queryFn: async () =>
      await authClient.admin.listUsers({
        query: {
          sortBy: "name",
          sortDirection: "desc",
          filterField: "role",
          filterValue: "user",
          filterOperator: "eq",
        },
      }),
  });

  const createUserMutation = useMutation({
    mutationFn: async ({
      name,
      email,
    }: {
      name: string;
      email: string;
    }) =>
      await authClient.admin.createUser({
        name,
        email,
        password: "",
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["getUsers"] }),
  });

  const updateUserMutation = useMutation({
    mutationFn: async ({
      name,
      email,
    }: {
      name: string;
      email: string;
    }) =>
      await authClient.admin.updateUser({
        userId: selectedUser!.id,
        data: {
          name,
          email,
        },
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["getUsers"] }),
  });

  const deleteUserMutation = useMutation({
    mutationFn: async () =>
      await authClient.admin.removeUser({
        userId: selectedUser!.id,
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["getUsers"] }),
  });

  /**
   * PROJECTS (pour sélectionner le contexte teams V2)
   */
  const getProjectsQuery = useQuery({
    queryKey: ["getProjectsV2"],
    queryFn: async () => {
      const res = await api.project.projectControllerFindAllV2();
      return res.data as Project[];
    },
  });

  /**
   * TEAMS (V2 = sous /projects/{projectId})
   */
  const getTeamsQuery = useQuery({
    queryKey: ["getTeamsV2", selectedProjectId],
    enabled: !!selectedProjectId,
    queryFn: async () => {
      const res = await api.team.teamControllerFindAllV2(selectedProjectId!);
      return res.data;
    },
  });

  const createTeamMutation = useMutation({
    mutationFn: async (dto: CreateTeamDto) =>
      await api.team.teamControllerCreateV2(selectedProjectId!, dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getTeamsV2", selectedProjectId] });
    },
  });

  const updateTeamMutation = useMutation({
    mutationFn: async (payload: { id: string; data: UpdateTeamDto }) =>
      await api.team.teamControllerUpdateV2(selectedProjectId!, payload.id, payload.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getTeamsV2", selectedProjectId] });
    },
  });

  const deleteTeamMutation = useMutation({
    mutationFn: async (id: string) =>
      await api.team.teamControllerRemoveV2(selectedProjectId!, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getTeamsV2", selectedProjectId] });
    },
  });

  /**
   * UI helpers
   */
  const openForm = (
    newMode:
      | "createMember"
      | "updateMember"
      | "createTeam"
      | "updateTeam"
      | "deleteMember"
      | "deleteTeam"
      | null,
    item?: User | Team
  ) => {
    setMode(newMode);

    if (!item) {
      setSelectedUser(null);
      setSelectedTeam(null);
      return;
    }

    if ("id" in item && (item as Team).name !== undefined) {
      setSelectedTeam(item as Team);
      setSelectedUser(null);
    } else {
      setSelectedUser(item as User);
      setSelectedTeam(null);
    }
  };

  const handleFormCancel = () => {
    setMode(null);
    setSelectedUser(null);
    setSelectedTeam(null);
  };

  const handleUserFormSubmit = (data: { name: string; email: string }) => {
    if (mode === "createMember") {
      createUserMutation.mutate(data, { onSuccess: handleFormCancel });
    } else if (mode === "updateMember" && selectedUser) {
      updateUserMutation.mutate(
        { name: data.name, email: data.email },
        { onSuccess: handleFormCancel }
      );
    }
  };

  const handleUserFormDelete = () => {
    deleteUserMutation.mutate(undefined, { onSuccess: handleFormCancel });
  };

  /**
   * Team form submit handler :
   * - createTeam => CreateTeamDto (name + members[])
   * - updateTeam => UpdateTeamDto (⚠️ par sécurité : name uniquement)
   */
  const handleTeamFormSubmit = (data: { name: string; memberIds: string[] }) => {
    if (!selectedProjectId) return;

    if (mode === "createTeam") {
      const dto: CreateTeamDto = {
        name: data.name,
        members: data.memberIds,
      };

      createTeamMutation.mutate(dto, { onSuccess: handleFormCancel });
    } else if (mode === "updateTeam" && selectedTeam) {
      // ⚠️ UpdateTeamDto non fourni -> on envoie le minimum garanti
      const dto: UpdateTeamDto = {
        name: data.name,
      } as UpdateTeamDto;

      updateTeamMutation.mutate(
        { id: selectedTeam.id, data: dto },
        { onSuccess: handleFormCancel }
      );
    }
  };

  const handleTeamDelete = () => {
    if (!selectedTeam) return;
    deleteTeamMutation.mutate(selectedTeam.id, { onSuccess: handleFormCancel });
  };

  /**
   * Loading / error states
   */
  if (getUsersQuery.isLoading || getProjectsQuery.isLoading || getTeamsQuery.isLoading) {
    return <div>Loading...</div>;
  }

  if (getUsersQuery.isError) {
    return <div>Error: {(getUsersQuery.error as Error).message}</div>;
  }

  return (
    <div className="w-full h-full p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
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
          {/* ✅ nouveau : select projet obligatoire pour TeamApi V2 */}
          <div className="mb-3">
            <Select
              value={selectedProjectId ?? undefined}
              onValueChange={(v) => setSelectedProjectId(v)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Sélectionner un projet" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {(getProjectsQuery.data || []).map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      {p.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <ListViewer
            title="Equipes"
            showAvatar={false}
            items={getTeamsQuery.data || []}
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
        onOpenChange={(v) => {
          if (!v) handleFormCancel();
        }}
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

          {(mode === "createMember" || mode === "updateMember") && (
            <UserForm
              mode={mode === "createMember" ? "create" : "edit"}
              initialState={
                mode === "createMember"
                  ? null
                  : {
                      name: selectedUser?.name || "",
                      email: selectedUser?.email || "",
                    }
              }
              onSubmit={handleUserFormSubmit}
            />
          )}

          {(mode === "createTeam" || mode === "updateTeam") && (
            <TeamForm team={selectedTeam} onSubmit={handleTeamFormSubmit} />
          )}

          {mode === "deleteMember" && (
            <div className="space-y-4">
              <p>
                Êtes-vous sûr de vouloir supprimer{" "}
                <strong>{selectedUser?.name}</strong> ?
              </p>
              <DialogFooter>
                <Button variant="outline" onClick={handleFormCancel}>
                  Annuler
                </Button>
                <Button
                  variant="destructive"
                  type="button"
                  onClick={handleUserFormDelete}
                >
                  Confirmer
                </Button>
              </DialogFooter>
            </div>
          )}

          {mode === "deleteTeam" && (
            <div className="space-y-4">
              <p>
                Êtes-vous sûr de vouloir supprimer l&apos;équipe{" "}
                <strong>{selectedTeam?.name}</strong> ?
              </p>
              <DialogFooter>
                <Button variant="outline" onClick={handleFormCancel}>
                  Annuler
                </Button>
                <Button
                  variant="destructive"
                  type="button"
                  onClick={handleTeamDelete}
                >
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
