import {SafetyEquipmentMap} from "./data/safety-equipment";
import {LatLngExpression, LatLngTuple} from "leaflet";

export type Course = LatLngTuple[];

interface EquipmentInstance {
    id: string;
    type: keyof typeof SafetyEquipmentMap;
    position: LatLngTuple;
}