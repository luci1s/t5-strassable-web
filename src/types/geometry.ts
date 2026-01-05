import type { LatLngTuple } from "leaflet";

export interface ApiGeometrySummary {
    id: string;
    type: "AREA" | "ROUTE";
}

export interface ApiPoint {
    latitude: number;
    longitude: number;
    rank: number;
}

export type GeometryWithId = {
    geometryId: string,
    points: Geometry
}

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
