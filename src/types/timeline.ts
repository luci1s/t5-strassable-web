import type {Action, SafetyEquipment, SafetyEquipmentType} from "@/types/equipment.ts";

export interface TimelineStep {
    datetime: Date;
    actions: {
        action: Action;
        safetyEquipment: SafetyEquipment;
        safetyEquipmentType: SafetyEquipmentType;
    }[];
}