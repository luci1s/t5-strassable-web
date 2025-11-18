export type SafetyEquipment = {
    name: string;
    description: string;
    dimensions: {
        width?: number;
        length?: number;
        height?: number;
    };
    variants?: string[];
};

export const SafetyEquipmentMap: Record<string, SafetyEquipment> = {
    "GBA": {
        name: "Glissières béton armé (GBA)",
        description: "Glissières de sécurité en béton armé",
        dimensions: {
            width: 0.6,
            length: 2
        },
        variants: ["2 mètres", "1 mètre"]
    },
    "Blocs": {
        name: "Blocs de béton",
        description: "Blocs de béton pour sécurisation",
        dimensions: {
            width: 0.6,
            height: 0.6,
            length: 1
        },
        variants: ["0.6m x 0.6m x 1m", "0.6m x 0.6m x 2.5m"]
    },
    "Vauban": {
        name: "Barrières Vauban",
        description: "Barrières de sécurité standard",
        dimensions: {
            length: 2
        }
    },
    "Heras": {
        name: "Barrières Héras",
        description: "Barrières de délimitation de surface d'accueil de personnes",
        dimensions: {
            length: 3.5
        },
        variants: ["Standard", "Avec voile d'occultation"]
    },
    "Obstacles": {
        name: "Obstacles",
        description: "Obstacles modulaires de sécurité",
        dimensions: {
            width: 0.95
        },
        variants: ["Module 0.95m", "Extrémités 1.05m"]
    },
    "Blocage": {
        name: "Engins de blocage",
        description: "Engins routiers et matériels mobiles pour bloquer les rues tout en permettant le passage des secours",
        dimensions: {
            length: 8
        },
        variants: ["8m", "9.35m", "9.5m", "11m", "16m"]
    }
};

export const SafetyEquipmentList = Object.values(SafetyEquipmentMap);
