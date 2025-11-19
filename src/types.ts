import {SafetyEquipmentMap} from "./data/safety-equipment";
import {LatLngTuple} from "leaflet";

interface EquipmentInstance {
    id: string;
    type: keyof typeof SafetyEquipmentMap;
    position: LatLngTuple;
}