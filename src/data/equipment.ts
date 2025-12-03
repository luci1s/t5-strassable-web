// src/data/securityEquipment.ts

export enum EquipmentType {
    GBA = 'GBA',
    BLOC_BETON = 'BLOC_BETON',
    BARRIERE_VAUBAN = 'BARRIERE_VAUBAN',
    BARRIERE_HERAS = 'BARRIERE_HERAS',
    OBSTACLE = 'OBSTACLE',
    ENGIN_BLOCAGE = 'ENGIN_BLOCAGE'
}

export interface SecurityEquipment {
    id: string;
    type: EquipmentType;
    label: string;
    description: string;
    dimensions: {
        width?: number;
        length?: number;
        height?: number;
    };
    variants?: string[];
}

export const securityEquipments: SecurityEquipment[] = [
    {
        id: 'gba-2m',
        type: EquipmentType.GBA,
        label: 'GBA 2m',
        description: 'Glissière béton armé',
        dimensions: {
            width: 0.6,
            length: 2,
        }
    },
    {
        id: 'gba-1m',
        type: EquipmentType.GBA,
        label: 'GBA 1m',
        description: 'Glissière béton armé',
        dimensions: {
            width: 0.6,
            length: 1,
        }
    },
    {
        id: 'bloc-petit',
        type: EquipmentType.BLOC_BETON,
        label: 'Bloc béton 1m',
        description: 'Bloc de béton',
        dimensions: {
            width: 0.6,
            height: 0.6,
            length: 1
        }
    },
    {
        id: 'bloc-grand',
        type: EquipmentType.BLOC_BETON,
        label: 'Bloc béton 2,5m',
        description: 'Bloc de béton',
        dimensions: {
            width: 0.6,
            height: 0.6,
            length: 2.5
        }
    },
    {
        id: 'barriere-vauban',
        type: EquipmentType.BARRIERE_VAUBAN,
        label: 'Barrière Vauban',
        description: 'Barrière de délimitation',
        dimensions: {
            length: 2
        }
    },
    {
        id: 'barriere-heras',
        type: EquipmentType.BARRIERE_HERAS,
        label: 'Barrière Héras',
        description: 'Délimitation de surface d\'accueil de personnes',
        dimensions: {
            length: 3.5
        },
        variants: ['Standard', 'Avec voile d\'occultation']
    },
    {
        id: 'obstacle-standard',
        type: EquipmentType.OBSTACLE,
        label: 'Obstacle standard',
        description: 'Module d\'obstacle',
        dimensions: {
            width: 0.95
        }
    },
    {
        id: 'obstacle-extremite',
        type: EquipmentType.OBSTACLE,
        label: 'Obstacle extrémité',
        description: 'Module d\'obstacle extrémité',
        dimensions: {
            width: 1.05
        }
    },
    {
        id: 'engin-8m',
        type: EquipmentType.ENGIN_BLOCAGE,
        label: 'Engin de blocage 8m',
        description: 'Engins routiers pour bloquer les rues',
        dimensions: {
            length: 8
        }
    },
    {
        id: 'engin-935m',
        type: EquipmentType.ENGIN_BLOCAGE,
        label: 'Engin de blocage 9,35m',
        description: 'Engins routiers pour bloquer les rues',
        dimensions: {
            length: 9.35
        }
    },
    {
        id: 'engin-95m',
        type: EquipmentType.ENGIN_BLOCAGE,
        label: 'Engin de blocage 9,5m',
        description: 'Engins routiers pour bloquer les rues',
        dimensions: {
            length: 9.5
        }
    },
    {
        id: 'engin-11m',
        type: EquipmentType.ENGIN_BLOCAGE,
        label: 'Engin de blocage 11m',
        description: 'Engins routiers pour bloquer les rues',
        dimensions: {
            length: 11
        }
    },
    {
        id: 'engin-16m',
        type: EquipmentType.ENGIN_BLOCAGE,
        label: 'Engin de blocage 16m',
        description: 'Engins routiers pour bloquer les rues',
        dimensions: {
            length: 16
        }
    }
];

export const equipmentTypeLabels: Record<EquipmentType, string> = {
    [EquipmentType.GBA]: 'Glissières béton armé (GBA)',
    [EquipmentType.BLOC_BETON]: 'Blocs de béton',
    [EquipmentType.BARRIERE_VAUBAN]: 'Barrières Vauban',
    [EquipmentType.BARRIERE_HERAS]: 'Barrières Héras',
    [EquipmentType.OBSTACLE]: 'Obstacles',
    [EquipmentType.ENGIN_BLOCAGE]: 'Engins de blocage'
};

export const getEquipmentsByType = (type: EquipmentType): SecurityEquipment[] => {
    return securityEquipments.filter(eq => eq.type === type);
};

export const getEquipmentById = (id: string): SecurityEquipment | undefined => {
    return securityEquipments.find(eq => eq.id === id);
};
