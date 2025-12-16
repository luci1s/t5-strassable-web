import type { LatLngTuple } from "leaflet";

// Géométrie
export type Geometry = MultiPointGeometry | PolylineEquipment;

// Géométrie à point multiple
export type MultiPointGeometry = Course | Area;

// Parcours
export type Course = LatLngTuple[];

// Zone
export type Area = LatLngTuple[];

// Equipement Polyligne
export type PolylineEquipment = [LatLngTuple, LatLngTuple];
