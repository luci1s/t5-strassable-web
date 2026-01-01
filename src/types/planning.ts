import type { Equipe } from "./equipe";
import { mockEquipes } from "./equipe";

export type PlanningActionType = "installation" | "retrait";

export type PlanningAction = {
  id: string;
  type: PlanningActionType;
  equipmentName: string;
  date: string;
  latitude: number;
  longitude: number;
};

export type ItineraryPoint = {
  latitude: number;
  longitude: number;
};

export type Planning = {
  id: string;
  equipe: Equipe;
  actions: PlanningAction[];
  itinerary: ItineraryPoint[];
};

/* ───────────── Mock data ───────────── */

export const mockPlannings: Planning[] = [
  {
    id: "planning-1",
    equipe: mockEquipes[0],
    actions: [
      {
        id: "action-1",
        type: "installation",
        equipmentName: "Barrière Vauban",
        date: "2026-01-05T08:00:00Z",
        latitude: 48.8566,
        longitude: 2.3522,
      },
      {
        id: "action-2",
        type: "retrait",
        equipmentName: "Portique de sécurité",
        date: "2026-01-05T14:00:00Z",
        latitude: 48.8606,
        longitude: 2.3376,
      },
    ],
    itinerary: [
      { latitude: 48.8566, longitude: 2.3522 },
      { latitude: 48.8606, longitude: 2.3376 },
    ],
  },
];
