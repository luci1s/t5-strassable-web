import { ListViewer } from "@/components/ListViewer";
import { Button } from "@/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";
import {useQuery} from "@tanstack/react-query";
import {authClient} from "@/lib/auth-client.ts";
import {api} from "@/lib/api.ts";

export const Route = createFileRoute("/_auth/peopleList")({
  component: RouteComponent,
});

// Page qui affiche les Lists pour le mode PERSONNELS

function RouteComponent() {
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
            items={getTeamsQuery.data?.data || []}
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
