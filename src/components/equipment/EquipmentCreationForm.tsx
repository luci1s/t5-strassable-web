import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useRef, useState } from "react";
import { mockSafetyEquipmentTypeLengths, mockSafetyEquipmentTypes } from "../TimelineSlider/timelineData.ts";
import type {Equipment} from "@/types/geometry.ts";
import type { LatLngTuple } from "leaflet";
import type {SafetyEquipment, Action, SafetyEquipmentPoint, Point} from "@/types/temp.ts";

interface EquipmentCreationFormProps {
    points: Equipment;
    projectId: string;
    onCancel: () => void;
    onSuccess: (equipment: SafetyEquipment, newActions: Action[]) => void;
}

export default function EquipmentCreationForm({
    points,
    onCancel,
    onSuccess,
    projectId
}: EquipmentCreationFormProps) {
    const formRef = useRef<HTMLFormElement>(null);
    const [selectedTypeLengthId, setSelectedTypeLengthId] = useState<string>("");

    // Remplacer par les données de l'API
    const getTypeLengthLabel = (typeLength: typeof mockSafetyEquipmentTypeLengths[0]) => {
        const type = mockSafetyEquipmentTypes.find(t => t.id === typeLength.safetyEquipmentTypeId);
        return `${type?.name ?? "Inconnu"} - ${typeLength.length}m`;
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!selectedTypeLengthId || points.length === 0) return;

        const form = new FormData(e.currentTarget);

        const pointsArray: LatLngTuple[] = Array.isArray(points[0])
            ? (points as LatLngTuple[])
            : [points as LatLngTuple];

        // Données de création pour l'API
        const dto = {
            safetyEquipmentTypeLengthId: selectedTypeLengthId,
            setAt: new Date(`${form.get("setDate")}T${form.get("setTime")}`),
            unsetAt: new Date(`${form.get("unsetDate")}T${form.get("unsetTime")}`),
            points: pointsArray.map((p, index) => ({
                latitude: p[0],
                longitude: p[1],
                rank: index,
            })),
        };

        console.log("CreateSafetyEquipmentDto:", dto);
        // TODO: Appeler l'API avec le DTO
        // createEquipmentMutation.mutate(dto);

        /*************************************/
        /* CREATION 'MANUELLE' DE L'EQUIPEMENT :
        /**************************************/

        const setAt = new Date(`${form.get("setDate")}T${form.get("setTime")}`);
        const unsetAt = new Date(`${form.get("unsetDate")}T${form.get("unsetTime")}`);

        // Génération d'IDs uniques
        const equipmentId = `se_${Date.now()}`;
        const now = new Date();

        // Créer les Points
        const createdPoints: Point[] = pointsArray.map((p, index) => ({
            id: `p_${Date.now()}_${index}`,
            type: "SAFETY_EQUIPMENT" as const,
            latitude: p[0],
            longitude: p[1],
            createdAt: now,
            updatedAt: now,
        }));

        // Créer les SafetyEquipmentPoints
        const safetyEquipmentPoints: SafetyEquipmentPoint[] = createdPoints.map((point, index) => ({
            id: `sep_${Date.now()}_${index}`,
            safetyEquipmentId: equipmentId,
            pointId: point.id,
            rank: index,
            createdAt: now,
            updatedAt: now,
            point: point,
        }));

        // Récupérer le SafetyEquipmentTypeLength avec son type
        const typeLength = mockSafetyEquipmentTypeLengths.find(tl => tl.id === selectedTypeLengthId);
        const type = mockSafetyEquipmentTypes.find(t => t.id === typeLength?.safetyEquipmentTypeId);

        // Créer l'équipement
        const newEquipment: SafetyEquipment = {
            id: equipmentId,
            projectId: projectId,
            safetyEquipmentTypeLengthId: selectedTypeLengthId,
            safetyEquipmentTypeLengthCount: 1,
            createdAt: now,
            updatedAt: now,
            safetyEquipmentPoints: safetyEquipmentPoints,
            safetyEquipmentTypeLength: typeLength ? {
                ...typeLength,
                safetyEquipmentType: type,
            } : undefined,
        };

        // Créer les actions SET et UNSET
        const newActions: Action[] = [
            {
                id: `a_${Date.now()}_set`,
                safetyEquipmentId: equipmentId,
                teamId: null,
                type: "SET",
                realizedAt: setAt,
                createdAt: now,
                updatedAt: now,
            },
            {
                id: `a_${Date.now()}_unset`,
                safetyEquipmentId: equipmentId,
                teamId: null,
                type: "UNSET",
                realizedAt: unsetAt,
                createdAt: now,
                updatedAt: now,
            },
        ];

        // Mettre handleValidate() dans le onSuccess du composant à la place de handleEquipmentCreated()
        onSuccess(newEquipment, newActions);
    };

    const filteredTypeLengths = mockSafetyEquipmentTypeLengths.filter((typeLength) => {
        const type = mockSafetyEquipmentTypes.find(t => t.id === typeLength.safetyEquipmentTypeId);
        return type?.model === "OBSTACLE";
    });

    return (
        <Card className="flex flex-col gap-2 shadow-xl border-0 p-0">
            <CardTitle className="bg-black text-white text-center rounded-t-lg px-6 py-2">
                Création d&apos;un équipement de sécurité
            </CardTitle>

            <CardContent className="px-4 py-1">
                <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                        <Label>Type d&apos;équipement</Label>
                        <Select
                            value={selectedTypeLengthId}
                            onValueChange={setSelectedTypeLengthId}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Sélectionner un type" />
                            </SelectTrigger>
                            <SelectContent>
                                {filteredTypeLengths.length > 0 ? (
                                    filteredTypeLengths.map((typeLength) => (
                                        <SelectItem key={typeLength.id} value={typeLength.id}>
                                            {getTypeLengthLabel(typeLength)}
                                        </SelectItem>
                                    ))
                                ) : (
                                    <SelectItem value="none" disabled>
                                        Aucun type disponible
                                    </SelectItem>
                                )}
                            </SelectContent>

                        </Select>
                    </div>

                    <div className="flex flex-col gap-1">
                        <Label>Date de pose</Label>
                        <div className="flex gap-2">
                            <Input name="setDate" type="date" className="w-1/2" required />
                            <Input name="setTime" type="time" className="w-1/2" required />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1">
                        <Label>Date de dépose</Label>
                        <div className="flex gap-2">
                            <Input name="unsetDate" type="date" className="w-1/2" required />
                            <Input name="unsetTime" type="time" className="w-1/2" required />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1">
                        <Label>Points ({points.length})</Label>
                        <p className="text-sm text-muted-foreground">
                            {points.length === 0
                                ? "Aucun point sélectionné"
                                : `${points.length} point(s) sélectionné(s)`}
                        </p>
                    </div>

                    <div className="flex gap-2">
                        <Button variant="outline" className="w-1/2 cursor-pointer" type="button" onClick={onCancel}>
                            Annuler
                        </Button>
                        <Button
                            className="w-1/2 cursor-pointer"
                            type="submit"
                            disabled={!selectedTypeLengthId || points.length === 0}
                        >
                            Créer
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
