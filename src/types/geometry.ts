import type { LatLngTuple } from "leaflet";

// Géométrie
export type Geometry = Course | Area;

// Parcours
export type Course = LatLngTuple[];

// Zone
export type Area = LatLngTuple[];

