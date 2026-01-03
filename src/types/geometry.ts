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
export type Geometry = Course | Area;

// Parcours
export type Course = LatLngTuple[];

// Zone
export type Area = LatLngTuple[];

// Point d'intérét
export type Point = {
    title: string;
    block_type: string;
    comment?: string | null;
    latitude: number;
    longitude: number;
};

