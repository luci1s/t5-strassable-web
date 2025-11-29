import type { LatLngTuple } from "leaflet";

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

