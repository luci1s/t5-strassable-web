import { createFileRoute } from "@tanstack/react-router";

function DetailPanel({ itemId }: { itemId: string }) {
  return (
    <div className="rounded-lg border bg-blue-500 p-4 shadow dark:bg-neutral-900">
      <h2 className="mb-2 text-xl font-bold">Détails de l’item {itemId}</h2>
      <p className="text-sm opacity-80">Plus d'informations arriveront ici…</p>
    </div>
  );
}

export const Route = createFileRoute("/second/$itemId")({
  component: () => {
    const { itemId } = Route.useParams();
    return <DetailPanel itemId={itemId} />;
  },
});
