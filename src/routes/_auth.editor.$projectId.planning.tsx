import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { SelectEquipe } from "@/components/SelectEquipe";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, FileText } from "lucide-react";
import { generatePlanningPdf } from "@/lib/planningPdfGenerator";
import type { Planning } from "@/types/planning";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useMapStore } from "@/stores/mapStore";

// Mapper les types d'équipement vers leurs noms français
const EQUIPMENT_NAMES: Record<string, string> = {
  'REINFORCED_CONCRETE_GUARDRAILS': 'Glissières béton armé',
  'CONCRETE_BLOCKS': 'Blocs de béton',
  'VAUBAN_BARRIERS': 'Barrières Vauban',
  'HERAS_BARRIERS': 'Barrières Heras',
  'OBSTACLES': 'Obstacles',
  'BLOCKING_VEHICLE': 'Véhicule de blocage',
  'OTHER': 'Autre'
};

export const Route = createFileRoute("/_auth/editor/$projectId/planning")({
  component: PlanningPage,
});

function PlanningPage() {
  const { projectId } = Route.useParams();
  const navigate = useNavigate();
  const [selectedEquipeId, setSelectedEquipeId] = useState<string>("");

  // Récupérer le screenshot de la carte depuis le store
  const mapScreenshot = useMapStore((state) => state.mapScreenshot);

  // Récupérer les équipes depuis l'API
  const { data: teamsData } = useQuery({
    queryKey: ["teams"],
    queryFn: () => api.team.teamControllerFindAllV1(),
  });

  const teams = teamsData?.data ?? [];

  // Récupérer les points d'intérêt du projet
  const { data: pointsData } = useQuery({
    queryKey: ["interestPoints", projectId],
    queryFn: () => api.interestPoint.interestPointControllerFindAllV1(projectId),
  });

  const interestPoints = pointsData?.data ?? [];

  // Créer le planning à partir des points d'intérêt
  const selectedPlanning: Planning | undefined = useMemo(() => {
    if (!selectedEquipeId) return undefined;

    const selectedTeam = teams.find((t: any) => t.id === selectedEquipeId);
    if (!selectedTeam) return undefined;

    // Créer les actions à partir des points d'intérêt
    const actions: Planning['actions'] = [];
    const itinerary: Planning['itinerary'] = [];

    interestPoints.forEach((point: any) => {
      const equipmentName = EQUIPMENT_NAMES[point.securityElementType] || point.securityElementType;

      // Ajouter le point à l'itinéraire
      itinerary.push({
        latitude: point.latitude,
        longitude: point.longitude,
      });

      // Action de pose
      if (point.setAt) {
        const setDate = new Date(point.setAt);
        actions.push({
          id: `${point.id}-pose`,
          date: setDate.toLocaleDateString('fr-FR'),
          time: setDate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
          action: 'Pose',
          equipmentName: equipmentName,
          length: null,
          quantity: point.securityElementCount,
          latitude: point.latitude,
          longitude: point.longitude,
        });
      }

      // Action de retrait
      if (point.unsetAt) {
        const unsetDate = new Date(point.unsetAt);
        actions.push({
          id: `${point.id}-retrait`,
          date: unsetDate.toLocaleDateString('fr-FR'),
          time: unsetDate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
          action: 'Retrait',
          equipmentName: equipmentName,
          length: null,
          quantity: point.securityElementCount,
          latitude: point.latitude,
          longitude: point.longitude,
        });
      }
    });

    // Trier les actions par date/heure
    actions.sort((a, b) => {
      const dateA = new Date(`${a.date} ${a.time}`);
      const dateB = new Date(`${b.date} ${b.time}`);
      return dateA.getTime() - dateB.getTime();
    });

    return {
      id: `planning-${selectedEquipeId}`,
      equipe: {
        id: selectedTeam.id,
        name: selectedTeam.name,
        eventId: "",
        employes: [],
      },
      actions,
      itinerary,
    };
  }, [selectedEquipeId, teams, interestPoints]);

  const handleGeneratePlanning = () => {
    if (!selectedPlanning) return;
    generatePlanningPdf(selectedPlanning, mapScreenshot);
  };

  const mapUrl = `/editor/${projectId}/map`;

  return (
    <div className="flex h-[calc(100vh-4rem)] w-full flex-col p-8">
      {/* Header avec tabs Projet/Personnel */}
      <div className="flex items-center justify-start gap-4 mb-6">
        <Button variant="outline" asChild>
          <Link to="/dashboard/projects">Projet</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/dashboard/people">Personnel</Link>
        </Button>
      </div>

      <Separator className="mb-6" />

      {/* Contenu principal */}
      <div className="flex-1 overflow-y-auto">
        {/* Bouton retour */}
        <Button
          variant="outline"
          className="mb-6"
          onClick={() => navigate({ to: mapUrl })}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour à la Carte
        </Button>

        {/* Titre Planning */}
        <h1 className="text-4xl font-bold mb-6">Planning</h1>

        {/* Layout en grille */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Colonne gauche */}
          <div className="space-y-6">
            {/* Section Choix Équipe + Génération */}
            <Card>
              <CardHeader>
                <CardTitle>Génération de planning</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Choix Équipe
                  </label>
                  <SelectEquipe
                    value={selectedEquipeId}
                    onChange={setSelectedEquipeId}
                  />
                </div>

                <Button
                  onClick={handleGeneratePlanning}
                  disabled={!selectedEquipeId}
                  className="w-full"
                  size="lg"
                >
                  <FileText className="mr-2 h-5 w-5" />
                  Générer planning
                </Button>

                {!selectedEquipeId && (
                  <p className="text-sm text-muted-foreground text-center">
                    Veuillez choisir une équipe pour générer le planning
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Aperçu du planning sélectionné */}
            {selectedPlanning && (
              <Card>
                <CardHeader>
                  <CardTitle>
                    Aperçu - {selectedPlanning.equipe.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <h3 className="font-semibold mb-3">Actions planifiées:</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-2">Date</th>
                          <th className="text-left p-2">Heure</th>
                          <th className="text-left p-2">Action</th>
                          <th className="text-left p-2">Équipement</th>
                          <th className="text-left p-2">Longueur</th>
                          <th className="text-left p-2">Quantité</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedPlanning.actions.map((actionItem) => (
                          <tr key={actionItem.id} className="border-b hover:bg-muted/50">
                            <td className="p-2">{actionItem.date}</td>
                            <td className="p-2">{actionItem.time}</td>
                            <td className="p-2">{actionItem.action}</td>
                            <td className="p-2">{actionItem.equipmentName}</td>
                            <td className="p-2">{actionItem.length || "-"}</td>
                            <td className="p-2">{actionItem.quantity}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Colonne droite - Carte */}
          <div>
            {mapScreenshot && (
              <Card className="sticky top-6">
                <CardHeader>
                  <CardTitle>Zone d'intervention</CardTitle>
                </CardHeader>
                <CardContent>
                  <img
                    src={mapScreenshot}
                    alt="Carte de la zone d'intervention"
                    className="w-full h-auto rounded border"
                  />
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
