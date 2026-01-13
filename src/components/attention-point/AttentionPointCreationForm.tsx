import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import type {
    CreateAttentionPointDto,
    CreatePointDto,
    GetAttentionPointsResponse,
    PointType,
} from "@/types/temp.ts";
import type {LatLngTuple} from "leaflet";

export default function AttentionPointCreationForm({
    pointDto,
    setNewAttentionPointPosition,
    attentionPoints,
    setAttentionPoints,
    setDrawingMode,
    projectId,
  }: {
    pointDto: CreatePointDto
    setNewAttentionPointPosition: (p: LatLngTuple | null) => void;
    setDrawingMode: (mode: string | null) => void;
    attentionPoints: GetAttentionPointsResponse[];
    setAttentionPoints: (attentionPoints: GetAttentionPointsResponse[]) => void;
    projectId: string;
}) {

    const formRef = useRef<HTMLFormElement>(null);

    const handleFinish = () => {
        setNewAttentionPointPosition(null);
        setDrawingMode(null);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const form = new FormData(e.currentTarget);

        const dto: CreateAttentionPointDto = {
            description: form.get("description") as string,
            point: pointDto
        };
        console.log("utiliser Dto pour créé avec l'api", dto);

        /**********************
          EN DESSOUS : TEMPORAIRE EN ATTENDANT L'API
         **********************/
        const point = {
            id: `p_${Date.now()}`,
            type: "ATTENTION_POINT" as PointType,
            latitude: pointDto.latitude,
            longitude: pointDto.longitude,
            createdAt: new Date(),
            updatedAt: new Date(),
        }

        const newAttentionPoint = {
            id: `ap_${Date.now()}`,
            description: form.get("description") as string,
            projectId: projectId,
            pointId: '',
            createdAt: Date.now().toString(),
            point: point
        }

        setAttentionPoints([...attentionPoints, newAttentionPoint]);

        handleFinish();
    };

    return (
        <Card className="flex flex-col gap-2 shadow-xl border-0 p-0">
            <CardTitle className="bg-black text-white text-center rounded-t-lg px-6 py-2">
                Création d&apos;un point d&apos;attention
            </CardTitle>

            <CardContent className="px-4 py-1">
                <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className='flex flex-col gap-1'>
                        <Label>Description</Label>
                        <Input name="description" />
                    </div>

                    <div className="flex gap-2">
                        <Button variant={"outline"} className="w-1/2 cursor-pointer" onClick={handleFinish}>
                            Annuler
                        </Button>
                        <Button className="w-1/2 cursor-pointer" type="submit">
                            Créer
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
