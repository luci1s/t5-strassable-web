// src/features/points/points.ts

import type { LatLngTuple } from "leaflet";
import type { EquipmentType } from "../equipments_table/equipement";

/**
 * Point à sécuriser (remonté terrain / mobile)
 */
export type Point = {
  id: string;

  /** Libellé lisible dans la table */
  localisation: string;

  /** Coordonnées GPS */
  position: LatLngTuple;

  /** Commentaire libre */
  commentaire?: string;

  /** Photos associées (URLs ou base64 plus tard) */
  photos?: string[];

  /** Type d’équipement suggéré (intention) */
  typeEquipement?: EquipmentType;

  /** Statut de traitement (todo-like) */
  traite: boolean;

  /** Métadonnées */
  createdAt: string;
};

/* ------------------------------------------------------------------ */
/* Mock data (TEMPORAIRE – remplacé plus tard par API)                 */
/* ------------------------------------------------------------------ */

export const mockPoints: Point[] = [
  {
    id: "PT-001",
    localisation: "Croisement Rue A / Rue B",
    position: [48.8566, 2.3522],
    commentaire: "Passage étroit, prévoir renfort",
    photos: ["/mock/photos/point-1-1.jpg", "/mock/photos/point-1-2.jpg"],
    typeEquipement: "vauban",
    traite: false,
    createdAt: "2024-12-25T08:30:00Z",
  },
  {
    id: "PT-002",
    localisation: "Entrée du parc municipal",
    position: [48.858, 2.35],
    typeEquipement: "bloc_beton",
    traite: true,
    createdAt: "2024-12-25T09:10:00Z",
  },
];
