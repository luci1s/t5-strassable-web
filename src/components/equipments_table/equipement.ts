export type EquipmentBase = {
  id: string;
  datePose: Date;
  dateRetrait?: Date;
  action: "pose" | "retrait";
  nombreEquipement: number;
  equipePose?: string;
  equipeRetrait?: string;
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

export const mockEquipments_ONLY: Equipment[] = [
  {
    id: "EQ-001",
    datePose: new Date("2024-12-24T14:00:00"),
    dateRetrait: new Date("2024-12-27T16:00:00"),
    action: "pose",
    nombreEquipement: 2,
    type: "gba",
    largeurCm: 60,
    longueurM: 2,
    equipePose: "Équipe 1",
    equipeRetrait: "Équipe 1",
  },
  {
    id: "EQ-002",
    datePose: new Date("2024-12-25T09:00:00"),
    action: "pose",
    nombreEquipement: 6,
    type: "heras",
    longueurM: 3.5,
    voileOccultant: false,
    equipePose: "Équipe 2",
    equipeRetrait: "Équipe 1",
  },
  {
    id: "EQ-003",
    datePose: new Date("2024-12-26T07:30:00"),
    dateRetrait: new Date("2024-12-26T20:00:00"),
    action: "retrait",
    nombreEquipement: 1,
    type: "engin_blocage",
    longueurM: 11,
    equipePose: "Équipe 1",
    equipeRetrait: "Équipe 3",
  },
];
