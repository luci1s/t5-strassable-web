import type { SafetyEquipment, SafetyEquipmentType, SafetyEquipmentTypeLength, Action } from "@/types/equipment";

// FICHIER TEMPORAIRE

export const mockSafetyEquipmentTypes: SafetyEquipmentType[] = [
  {
    id: "set1",
    name: "Bloc béton",
    model: "POINT",
    createdAt: new Date("2025-01-01"),
  },
  {
    id: "set2",
    name: "Barrière Vauban",
    model: "POLYLINE",
    createdAt: new Date("2025-01-01"),
  },
  {
    id: "set3",
    name: "Véhicule sécurité",
    model: "POINT",
    createdAt: new Date("2025-01-01"),
  },
];

export const mockSafetyEquipmentTypeLengths: SafetyEquipmentTypeLength[] = [
  { id: "setl1", safetyEquipmentTypeId: "set1", length: 2.0, createdAt: new Date("2025-01-01") },
  { id: "setl2", safetyEquipmentTypeId: "set2", length: 3.5, createdAt: new Date("2025-01-01") },
  { id: "setl3", safetyEquipmentTypeId: "set3", length: 5.0, createdAt: new Date("2025-01-01") },
];

export const mockSafetyEquipments: SafetyEquipment[] = [
  {
    id: "se1",
    projectId: "proj1",
    safetyEquipmentTypeLengthId: "setl1",
    safetyEquipmentTypeLengthCount: 12,
    createdAt: new Date("2025-10-01"),
    updatedAt: new Date("2025-10-01"),
  },
  {
    id: "se2",
    projectId: "proj1",
    safetyEquipmentTypeLengthId: "setl2",
    safetyEquipmentTypeLengthCount: 8,
    createdAt: new Date("2025-10-01"),
    updatedAt: new Date("2025-10-01"),
  },
  {
    id: "se3",
    projectId: "proj1",
    safetyEquipmentTypeLengthId: "setl3",
    safetyEquipmentTypeLengthCount: 1,
    createdAt: new Date("2025-10-01"),
    updatedAt: new Date("2025-10-01"),
  },
  {
    id: "se4",
    projectId: "proj1",
    safetyEquipmentTypeLengthId: "setl1",
    safetyEquipmentTypeLengthCount: 6,
    createdAt: new Date("2025-10-01"),
    updatedAt: new Date("2025-10-01"),
  },
  {
    id: "se5",
    projectId: "proj1",
    safetyEquipmentTypeLengthId: "setl2",
    safetyEquipmentTypeLengthCount: 4,
    createdAt: new Date("2025-10-01"),
    updatedAt: new Date("2025-10-01"),
  },
  {
    id: "se6",
    projectId: "proj1",
    safetyEquipmentTypeLengthId: "setl2",
    safetyEquipmentTypeLengthCount: 6,
    createdAt: new Date("2025-10-01"),
    updatedAt: new Date("2025-10-01"),
  },
];

export const mockActions: Action[] = [
  { id: "a1", safetyEquipmentId: "se1", teamId: "team1", type: "SET", realizedAt: new Date("2025-10-10T08:00:00"), createdAt: new Date(), updatedAt: new Date() },
  { id: "a2", safetyEquipmentId: "se1", teamId: "team1", type: "UNSET", realizedAt: new Date("2025-10-10T18:00:00"), createdAt: new Date(), updatedAt: new Date() },
  { id: "a3", safetyEquipmentId: "se2", teamId: "team2", type: "SET", realizedAt: new Date("2025-10-10T09:30:00"), createdAt: new Date(), updatedAt: new Date() },
  { id: "a4", safetyEquipmentId: "se2", teamId: "team2", type: "UNSET", realizedAt: new Date("2025-10-10T20:00:00"), createdAt: new Date(), updatedAt: new Date() },
  { id: "a5", safetyEquipmentId: "se3", teamId: null, type: "SET", realizedAt: new Date("2025-10-10T09:30:00"), createdAt: new Date(), updatedAt: new Date() },
  { id: "a6", safetyEquipmentId: "se3", teamId: null, type: "UNSET", realizedAt: new Date("2025-10-10T17:00:00"), createdAt: new Date(), updatedAt: new Date() },
  { id: "a7", safetyEquipmentId: "se4", teamId: "team1", type: "SET", realizedAt: new Date("2025-10-10T12:00:00"), createdAt: new Date(), updatedAt: new Date() },
  { id: "a8", safetyEquipmentId: "se4", teamId: "team1", type: "UNSET", realizedAt: new Date("2025-10-10T17:00:00"), createdAt: new Date(), updatedAt: new Date() },
  { id: "a9", safetyEquipmentId: "se5", teamId: "team2", type: "SET", realizedAt: new Date("2025-10-10T14:00:00"), createdAt: new Date(), updatedAt: new Date() },
  { id: "a10", safetyEquipmentId: "se5", teamId: "team2", type: "UNSET", realizedAt: new Date("2025-10-10T22:00:00"), createdAt: new Date(), updatedAt: new Date() },
  { id: "a11", safetyEquipmentId: "se6", teamId: "team2", type: "SET", realizedAt: new Date("2025-10-10T16:21:00"), createdAt: new Date(), updatedAt: new Date() },
  { id: "a12", safetyEquipmentId: "se6", teamId: "team2", type: "UNSET", realizedAt: new Date("2025-10-10T17:02:00"), createdAt: new Date(), updatedAt: new Date() },
];
