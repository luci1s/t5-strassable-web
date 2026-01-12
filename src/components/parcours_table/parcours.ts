import type { Course } from "@/types/geometry";

export type Parcours = {
  id: string;
  nom: string;
  couleur: string; // hex ou tailwind (ex: "#22c55e")
  debut: Date; // "25/12 - 09:00" (plus tard Date)
  vitesseRapide: number; // km/h
  vitesseLente: number; // km/h
  course: Course;
};

export const mockParcours: Parcours[] = [
  {
    id: "P-001",
    nom: "Course 5km",
    couleur: "#3b82f6",
    debut: new Date("2024-12-25T09:00:00"),
    vitesseRapide: 15,
    vitesseLente: 8,
    course: [
      [48.8566, 2.3522],
      [48.8571, 2.3535],
    ],
  },
  {
    id: "P-002",
    nom: "Course 10km",
    couleur: "#ef4444",
    debut: new Date("2024-12-25T10:30:00"),
    vitesseRapide: 18,
    vitesseLente: 10,
    course: [
      [48.858, 2.35],
      [48.86, 2.36],
    ],
  },
];
