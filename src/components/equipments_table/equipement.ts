export type EquipmentBase = {
  id: string;
  datePose: string;
  dateRetrait?: string;
  action: "pose" | "retrait";
  nombreEquipement: number;
  equipe?: string;
};

export type Equipment = EquipmentBase & EquipmentSpecs;

export type EquipmentType =
  | "gba"
  | "bloc_beton"
  | "vauban"
  | "heras"
  | "obstacle"
  | "engin_blocage";

export type EquipmentSpecs =
  | {
      type: "gba";
      largeurCm: 60;
      longueurM: 1 | 2;
    }
  | {
      type: "bloc_beton";
      dimensions: "0.6x0.6x1" | "0.6x0.6x2.5";
    }
  | {
      type: "vauban";
      longueurM: 2;
    }
  | {
      type: "heras";
      longueurM: 3.5;
      voileOccultant: boolean;
    }
  | {
      type: "obstacle";
      largeurM: 0.95 | 1.05;
    }
  | {
      type: "engin_blocage";
      longueurM: 8 | 9.35 | 9.5 | 11 | 16;
    };

export const mockEquipments: Equipment[] = [
  {
    id: "EQ-001",
    datePose: "24/12 - 14h00",
    dateRetrait: "27/12 - 16h00",
    action: "pose",
    nombreEquipement: 2,
    type: "gba",
    largeurCm: 60,
    longueurM: 2,
    equipe: "Équipe 1",
  },
  {
    id: "EQ-002",
    datePose: "25/12 - 09h00",
    action: "pose",
    nombreEquipement: 6,
    type: "heras",
    longueurM: 3.5,
    voileOccultant: false,
    equipe: "Équipe 2",
  },
  {
    id: "EQ-003",
    datePose: "26/12 - 07h30",
    dateRetrait: "26/12 - 20h00",
    action: "retrait",
    nombreEquipement: 1,
    type: "engin_blocage",
    longueurM: 11,
    equipe: "Équipe 1",
  },
];
