import type { LatLngTuple } from "leaflet";

// Géométrie
export type Geometry = Course | Area | Point[];

// Parcours
export type Course = LatLngTuple[];

// Zone
export type Area = LatLngTuple[];

// Point d'intérêt
export type Point = LatLngTuple;