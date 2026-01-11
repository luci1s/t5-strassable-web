// timelineData.ts - Données mock pour développer la Timeline

export interface Equipment {
  id: string;
  type: string;
  nombre: number;
  mise_en_place: string; // ISO datetime
  retrait: string; // ISO datetime
  nom?: string;
}

export interface TimelineAction {
  id: string;
  datetime: string;
  type: "mise_en_place" | "retrait";
  equipment: Equipment;
}

export interface TimelineStep {
  datetime: string;
  actions: TimelineAction[];
}

// Données mock pour tester
export const mockEquipments: Equipment[] = [
  {
    id: "eq1",
    type: "Bloc béton",
    nombre: 12,
    nom: "Zone A",
    mise_en_place: "2025-10-10T08:00:00",
    retrait: "2025-10-10T18:00:00",
  },
  {
    id: "eq2",
    type: "Barrière Vauban",
    nombre: 8,
    nom: "Rue principale",
    mise_en_place: "2025-10-10T09:30:00",
    retrait: "2025-10-10T20:00:00",
  },
  {
    id: "eq3",
    type: "Véhicule sécurité",
    nombre: 1,
    nom: "Point 3",
    mise_en_place: "2025-10-10T09:30:00", // Même heure que eq2
    retrait: "2025-10-10T17:00:00",
  },
  {
    id: "eq4",
    type: "Bloc béton",
    nombre: 6,
    nom: "Zone C",
    mise_en_place: "2025-10-10T12:00:00",
    retrait: "2025-10-10T17:00:00", // Même heure de retrait que eq3
  },
  {
    id: "eq5",
    type: "Barrière Vauban",
    nombre: 4,
    nom: "Entrée Sud",
    mise_en_place: "2025-10-10T14:00:00",
    retrait: "2025-10-10T22:00:00",
  },
];
