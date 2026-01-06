// timelineUtils.ts - Fonctions utilitaires pour la Timeline

import type { Equipment, TimelineAction, TimelineStep } from "./timelineData";

/**
 * Génère les steps de la timeline à partir de la liste des équipements
 * Chaque step regroupe toutes les actions qui se passent au même instant
 */
export function generateTimelineSteps(equipments: Equipment[]): TimelineStep[] {
  const actions: TimelineAction[] = [];

  // Extraire toutes les actions (mise en place + retrait) de tous les équipements
  equipments.forEach((equipment) => {
    // Action de mise en place
    if (equipment.mise_en_place) {
      actions.push({
        id: `${equipment.id}_mise_en_place`,
        datetime: equipment.mise_en_place,
        type: "mise_en_place",
        equipment: equipment,
      });
    }

    // Action de retrait
    if (equipment.retrait) {
      actions.push({
        id: `${equipment.id}_retrait`,
        datetime: equipment.retrait,
        type: "retrait",
        equipment: equipment,
      });
    }
  });

  // Trier toutes les actions par date chronologique
  actions.sort((a, b) => {
    return new Date(a.datetime).getTime() - new Date(b.datetime).getTime();
  });

  // Grouper les actions par instant (même datetime)
  const groupedByDatetime: Record<string, TimelineAction[]> = {};

  actions.forEach((action) => {
    const key = action.datetime;
    if (!groupedByDatetime[key]) {
      groupedByDatetime[key] = [];
    }
    groupedByDatetime[key].push(action);
  });

  // Transformer en array de TimelineStep, triés chronologiquement
  const steps: TimelineStep[] = Object.entries(groupedByDatetime)
    .map(([datetime, actions]) => ({
      datetime,
      actions,
    }))
    .sort((a, b) => {
      return new Date(a.datetime).getTime() - new Date(b.datetime).getTime();
    });

  return steps;
}

/**
 * Calcule quels équipements sont actifs à un instant T donné
 * Un équipement est actif si : mise_en_place <= T <= retrait
 */
export function getActiveEquipments(
  currentDatetime: string,
  allEquipments: Equipment[]
): Equipment[] {
  const currentTime = new Date(currentDatetime).getTime();

  return allEquipments.filter((equipment) => {
    const miseEnPlaceTime = new Date(equipment.mise_en_place).getTime();
    const retraitTime = new Date(equipment.retrait).getTime();

    return currentTime >= miseEnPlaceTime && currentTime <= retraitTime;
  });
}

/**
 * Détermine la couleur du point sur la timeline selon les types d'actions
 * - Vert : que des mises en place
 * - Rouge : que des retraits
 * - Orange : mix des deux
 */
export function getStepColor(
  actions: TimelineAction[]
): "green" | "red" | "orange" {
  const hasMiseEnPlace = actions.some((a) => a.type === "mise_en_place");
  const hasRetrait = actions.some((a) => a.type === "retrait");

  if (hasMiseEnPlace && hasRetrait) {
    return "orange";
  }

  return hasMiseEnPlace ? "green" : "red";
}

/**
 * Formate une date ISO en format lisible : "10/10/2025 - 08:00"
 */
export function formatDateTime(isoString: string): string {
  const date = new Date(isoString);

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${day}/${month}/${year} - ${hours}:${minutes}`;
}

/**
 * Formate une date ISO en format court pour les extrémités : "10/10 08:00"
 */
export function formatDateTimeShort(isoString: string): string {
  const date = new Date(isoString);

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");

  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${day}/${month} ${hours}:${minutes}`;
}
