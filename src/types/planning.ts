import type { Equipe } from "./equipe";
import { mockEquipes } from "./equipe";

export type PlanningActionType = "installation" | "retrait";

export type PlanningAction = {
  id: string;
  date: string;
  time: string;
  action: string;
  equipmentName: string;
  length: number | null;
  quantity: number;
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
        date: "05/01/2026",
        time: "08:00",
        action: "Pose",
        equipmentName: "Barrière Vauban",
        length: null,
        quantity: 10,
        latitude: 48.8566,
        longitude: 2.3522,
      },
      {
        id: "action-2",
        date: "05/01/2026",
        time: "14:00",
        action: "Retrait",
        equipmentName: "Portique de sécurité",
        length: null,
        quantity: 5,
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
